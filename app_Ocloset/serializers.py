from datetime import timedelta
from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from django.utils import timezone
from .mercadopago_utils import sdk as mp_sdk
from datetime import timedelta, datetime, time
import uuid

from .models import (
    Avaliacoes, Usuarios, Roupas, RoupasImagens,
    Reservas, Alugueis, Pagamentos, Favoritos
)


class UsuarioResumoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuarios
        fields = ['id', 'nome', 'foto', 'cidade', 'bairro']

class UsuarioSerializer(serializers.ModelSerializer):
    """
    Serializer para o modelo Usuarios.
    Ele vai automaticamente incluir todos os campos do modelo.
    """
    class Meta:
        model = Usuarios
        fields = '__all__'

class RoupaImagemSerializer(serializers.ModelSerializer):
    """
    Serializer para o modelo RoupasImagens.
    Usado para adicionar/remover imagens e para 
    mostrar as imagens dentro de uma Roupa.
    """
    class Meta:
        model = RoupasImagens
        fields = ['id', 'roupa', 'url', 'criado_em']
        read_only_fields = ['criado_em']


class RoupaSerializer(serializers.ModelSerializer):
    """
    Serializer para o modelo Roupas.
    AGORA VAI INCLUIR AS IMAGENS
    """
    usuario = UsuarioResumoSerializer(read_only=True)
    
    imagens = RoupaImagemSerializer(
        many=True,      
        read_only=True, 
        source='roupasimagens_set' 
    )

    class Meta:
        model = Roupas
        fields = [
            'id', 
            'usuario', 
            'marca', 'cor', 'tamanho', 'descricao', 
            'cuidados', 'ocasiao', 'valor', 'status', 'criado_em', 
            'atualizado_em', 
            'imagens',
            'categoria', 'tipo',
        ]

class FavoritoSerializer(serializers.ModelSerializer):
    roupa = RoupaSerializer(read_only=True)
    
    class Meta:
        model = Favoritos
        fields = ['id', 'usuario', 'roupa', 'criado_em']
        
class CadastroSerializer(serializers.ModelSerializer):
    """
    Serializer para criar um novo Utilizador (User) e
    o perfil de Usuário (Usuarios) ao mesmo tempo.
    """
    
    password = serializers.CharField(
        write_only=True, 
        required=True,
        validators=[validate_password] 
    )
    password2 = serializers.CharField(
        write_only=True,
        required=True,
        label="Confirmação de password"
    )

    class Meta:
        model = Usuarios
        fields = ['email', 'nome', 'cpf', 'telefone', 'cidade', 'bairro', 'endereco','password', 'password2']
    
    def validate(self, attrs):
        """
        Verifica se as duas passwords são iguais.
        """
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Passwords não são iguais."})
        
        if User.objects.filter(username=attrs['email']).exists():
            raise serializers.ValidationError({"email": "Este email já está em uso."})

        if Usuarios.objects.filter(email=attrs['email']).exists():
            raise serializers.ValidationError({"email": "Este email já está em uso."})

        return attrs

    def create(self, validated_data):
        """
        Cria os dois objetos (User e Usuarios) numa transação.
        """
        try:
            with transaction.atomic():
                user = User.objects.create_user(
                    username=validated_data['email'],
                    email=validated_data['email'],
                    password=validated_data['password']
                )

                validated_data.pop('password')
                validated_data.pop('password2')

                usuario_perfil = Usuarios.objects.create(
                    user=user, 
                    **validated_data
                )
                
                return usuario_perfil

        except Exception as e:
            raise serializers.ValidationError({"error": str(e)})
        
class ReservaSerializer(serializers.ModelSerializer):
    usuario = serializers.StringRelatedField(read_only=True)
    status = serializers.CharField(read_only=True)
    criado_em = serializers.DateTimeField(read_only=True)
    
    class Meta:
        model = Reservas
        fields = ['id', 'usuario', 'roupa', 'data_inicio', 'data_fim', 'status', 'criado_em']

    def validate(self, data):
        data_inicio = data.get('data_inicio')
        data_fim = data.get('data_fim')
        
        if data_inicio <= timezone.now().date():
            raise serializers.ValidationError("A data de início da reserva deve ser no futuro.")
            
        if data_fim <= data_inicio:
            raise serializers.ValidationError("A data de fim deve ser posterior à data de início.")
            
        return data

    def to_representation(self, instance):
        """
        Transforma a resposta para incluir os dados da Roupa (foto, marca) 
        em vez de apenas o ID.
        """
        representation = super().to_representation(instance)
        representation['roupa'] = RoupaSerializer(instance.roupa).data
        return representation
    

class AluguelSerializer(serializers.ModelSerializer):
    """
    Serializer para MOSTRAR o modelo Alugueis.
    (Este serializer agora é apenas para leitura/display)
    """
    usuario = serializers.StringRelatedField()
    roupa = RoupaSerializer(read_only=True)
    reserva = serializers.PrimaryKeyRelatedField(read_only=True)
    qr_code_string = serializers.CharField(required=False, read_only=True)
    qr_code_base64 = serializers.CharField(required=False, read_only=True)

    class Meta:
        model = Alugueis
        fields = [
            'id', 'reserva', 'usuario', 'roupa', 'data_inicio', 
            'data_fim', 'status', 'criado_em',
            'qr_code_string', 'qr_code_base64'
        ]
        read_only_fields = fields 


class AluguelCreateSerializer(serializers.Serializer):
    """
    Serializer para CRIAR um novo Aluguel a partir de uma Reserva.
    Aceita o ID da reserva e o método de pagamento.
    """
    reserva = serializers.PrimaryKeyRelatedField(
        queryset=Reservas.objects.all(),
        label="ID da Reserva"
    )
    metodo = serializers.CharField(max_length=50, write_only=True)

    default_error_messages = {
        'dono_invalido': 'Você só pode alugar reservas que você mesmo criou.',
        'status_invalido': 'Esta reserva não está mais pendente.',
        'expirada': 'Esta reserva expirou (limite de 24h).',
        'sem_data': 'Falha interna: reserva sem data de criação.',
        'transacao_falhou': 'Falha ao processar o pagamento e aluguel.',
        'pagamento_pix_falhou': 'Falha ao criar o pagamento Pix: {detail}'
    }

    def _criar_pagamento_pix(self, reserva, valor_aluguel, usuario_perfil, idempotency_key):
        """
        Cria uma transação de pagamento Pix no Mercado Pago.
        Retorna a resposta de pagamento (incluindo QR Code, etc.) se bem-sucedido.
        """
        if mp_sdk is None:
            raise Exception("SDK do Mercado Pago não inicializado. Verifique as credenciais.")

        # Criação das Request Options específicas para este pagamento (Idempotência)
        # Usamos 'mercadopago.config' para configurar as opções
        pix_request_options = mp_sdk.config.RequestOptions() 
        pix_request_options.custom_headers = {
            'x-idempotency-key': idempotency_key 
        }
        
        # 1. Dados do Pagador
        payer_email = usuario_perfil.email

        # 2. Dados do Pagamento
        payment_data = {
            "transaction_amount": float(valor_aluguel), 
            "payment_method_id": "pix",
            "description": f"Aluguel da roupa ID {reserva.roupa.id}",
            "installments": 1, 
            "payer": {
                "email": payer_email,
                "first_name": usuario_perfil.nome.split()[0], # Nome
                "last_name": " ".join(usuario_perfil.nome.split()[1:]), # Sobrenome
            },
            # URL de Webhook: Crucial para o MP nos avisar quando o Pix for pago
            "notification_url": "SUA_URL_BASE/api/webhooks/mercadopago/", 
            "external_reference": f"RESERVA-{reserva.id}-{idempotency_key[:4]}", 
        }

        # 3. Chamar a API do Mercado Pago
        try:
            payment_response = mp_sdk.payment().create(payment_data, pix_request_options)
            payment = payment_response.get("response")

            if payment and payment.get("status") in ["pending", "in_process"]:
                # Sucesso: Pagamento Pix criado, esperando pagamento do cliente
                return payment
            else:
                 # Erro retornado pelo Mercado Pago (ex: dados inválidos)
                erro_detail = payment_response.get("message", "Status de resposta inválido.")
                raise Exception(f"Erro MP: {erro_detail}")

        except Exception as e:
            # Erro de comunicação, credenciais ou outra falha
            raise serializers.ValidationError(
                self.default_error_messages['pagamento_pix_falhou'].format(detail=str(e))
            )

    def validate(self, data):
        """
        Valida a reserva antes de tentar criar o aluguel.
        """
        reserva = data.get('reserva')
        
        try:
            usuario_perfil = self.context['request'].user.usuarios
        except Usuarios.DoesNotExist:
             raise serializers.ValidationError("Perfil de usuário não encontrado.")

        if reserva.usuario != usuario_perfil:
            raise serializers.ValidationError(self.default_error_messages['dono_invalido'])

        if reserva.status != 'pendente':
            raise serializers.ValidationError(self.default_error_messages['status_invalido'])
        
        if reserva.criado_em is None:
            raise serializers.ValidationError(self.default_error_messages['sem_data'])

        criado_em = reserva.criado_em
        if timezone.is_naive(criado_em):
            criado_em = timezone.make_aware(criado_em)

        limite_tempo = criado_em + timedelta(hours=24)
        
        if timezone.now() > limite_tempo:
            reserva.status = 'expirada'
            reserva.save()
            raise serializers.ValidationError(self.default_error_messages['expirada'])
        
        return data

    def create(self, validated_data):
        reserva = validated_data.get('reserva')
        metodo = validated_data.get('metodo')
        usuario_perfil = self.context['request'].user.usuarios
        
        # ... cálculo do valor e formatação das datas (código existente) ...

        dias_totais = (reserva.data_fim - reserva.data_inicio).days + 1
        valor_aluguel = reserva.roupa.valor * dias_totais

        dt_inicio = datetime.combine(reserva.data_inicio, time.min)
        dt_fim = datetime.combine(reserva.data_fim, time.min)
        
        if timezone.is_naive(dt_inicio):
            dt_inicio = timezone.make_aware(dt_inicio)
        if timezone.is_naive(dt_fim):
            dt_fim = timezone.make_aware(dt_fim)

        # 1. Garantir que o método é Pix
        if metodo.lower() != 'pix':
            # Se você integrar mais métodos, mude esta validação
            raise serializers.ValidationError("Apenas o método 'Pix' está suportado no momento.")

        # 2. Gerar uma chave de idempotência única para a transação
        idempotency_key = str(uuid.uuid4())
        
        try:
            with transaction.atomic():
                
                # 3. CHAMADA AO MERCADO PAGO PARA GERAR O PIX
                pagamento_mp = self._criar_pagamento_pix(
                    reserva=reserva,
                    valor_aluguel=valor_aluguel,
                    usuario_perfil=usuario_perfil,
                    idempotency_key=idempotency_key
                )
                
                # Coleta dos dados do Pix
                # Obtém o status do pagamento (deve ser 'pending' ou 'in_process')
                status_mp = pagamento_mp.get('status', 'pendente') 
                id_pagamento_mp = pagamento_mp['id']
                
                # Dados para o cliente pagar
                qr_code_base64 = pagamento_mp['point_of_interaction']['transaction_data']['qr_code_base64']
                qr_code_string = pagamento_mp['point_of_interaction']['transaction_data']['qr_code']
                
                # 4. Criação do registro de Pagamento no seu DB
                Pagamentos.objects.create(
                    reserva=reserva,
                    valor=valor_aluguel,
                    metodo=metodo,
                    status=status_mp, 
                    referencia_mp=id_pagamento_mp # NOVO CAMPO SALVO
                )

                # 5. Criação do Aluguel com status de espera
                aluguel = Alugueis.objects.create(
                    reserva=reserva,
                    usuario=usuario_perfil,
                    roupa=reserva.roupa,
                    
                    data_inicio=dt_inicio,
                    data_fim=dt_fim,
                    
                    status='aguardando_pagamento', # NOVO STATUS: O Aluguel espera a confirmação do Pix
                    criado_em=timezone.now(),
                    atualizado_em=timezone.now()
                )

                # 6. Atualização da Reserva
                reserva.status = 'aguardando_pagamento' # Reserva também espera
                reserva.save()
            
            # 7. INJEÇÃO DE DADOS DE PIX PARA RETORNO AO CLIENTE
            # Estes campos não existem no modelo Alugueis, mas são adicionados ao objeto
            # retornado para que o AluguelSerializer (de display) possa incluí-los.
            aluguel.qr_code_base64 = qr_code_base64
            aluguel.qr_code_string = qr_code_string
            aluguel.id_pagamento_mp = id_pagamento_mp 
            
            return aluguel 

        except serializers.ValidationError as e:
             # Repassa erros de validação da lógica do Pix ou do Mercado Pago
             raise e
        except Exception as e:
            # Captura outros erros de DB, etc.
            raise serializers.ValidationError(f"Erro no servidor durante a transação: {str(e)}")
        

class AvaliacaoSerializer(serializers.ModelSerializer):
    usuario_nome = serializers.CharField(source='usuario.nome', read_only=True)
    usuario_foto = serializers.CharField(source='usuario.foto', read_only=True)

    class Meta:
        model = Avaliacoes
        fields = ['id', 'usuario', 'roupa', 'nota', 'comentario', 'criado_em', 'usuario_nome', 'usuario_foto']
        read_only_fields = ['usuario', 'criado_em']