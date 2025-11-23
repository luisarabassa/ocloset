from rest_framework import viewsets, generics, status, permissions
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.exceptions import ValidationError
from .permissions import IsRoupaOwnerOrReadOnly, IsRoupaImagemOwnerOrReadOnly
from .models import (
    Reservas, Usuarios, Roupas, RoupasImagens, Alugueis, Favoritos, Pagamentos
)
from .serializers import (
    AluguelCreateSerializer, UsuarioSerializer, RoupaSerializer, 
    RoupaImagemSerializer, CadastroSerializer,
    ReservaSerializer,
    AluguelSerializer, FavoritoSerializer
)
from django.contrib.auth.models import User
from rest_framework.exceptions import NotFound
from django.db.models import Q
from django.db import transaction
from rest_framework.decorators import action
from rest_framework import status
from django.utils import timezone
from datetime import timedelta
from rest_framework import mixins
from django.core.exceptions import ObjectDoesNotExist
from rest_framework.decorators import action
from .models import Avaliacoes 
from .serializers import AvaliacaoSerializer
from rest_framework.views import APIView



class FavoritoViewSet(viewsets.ModelViewSet):
    serializer_class = FavoritoSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        try:
            return Favoritos.objects.filter(usuario=self.request.user.usuarios)
        except:
            return Favoritos.objects.none()

    @action(detail=False, methods=['post'])
    def toggle(self, request):
        """
        Endpoint personalizado para dar Like/Dislike.
        Recebe o ID da roupa. Se já curtiu, apaga. Se não, cria.
        """
        roupa_id = request.data.get('roupa_id')
        
        if not roupa_id:
            return Response({"erro": "ID da roupa obrigatório"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            usuario_perfil = request.user.usuarios
            roupa = Roupas.objects.get(id=roupa_id)

            favorito, created = Favoritos.objects.get_or_create(
                usuario=usuario_perfil, 
                roupa=roupa
            )

            if not created:
                favorito.delete()
                return Response({"status": "descurtido"}, status=status.HTTP_200_OK)
            
            return Response({"status": "curtido", "id": favorito.id}, status=status.HTTP_201_CREATED)

        except Roupas.DoesNotExist:
            return Response({"erro": "Roupa não encontrada"}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({"erro": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class UsuarioViewSet(viewsets.ModelViewSet):
    """
    ViewSet para o CRUD de Usuários.
    Fornece automaticamente as ações:
    .list() - Listar todos (GET /api/usuarios/)
    .create() - Criar novo (POST /api/usuarios/)
    .retrieve() - Ver um específico (GET /api/usuarios/<id>/)
    .update() - Atualizar (PUT /api/usuarios/<id>/)
    .partial_update() - Atualizar parcialmente (PATCH /api/usuarios/<id>/)
    .destroy() - Apagar (DELETE /api/usuarios/<id>/)
    """
    queryset = Usuarios.objects.all() 
    
    serializer_class = UsuarioSerializer

class RoupaViewSet(viewsets.ModelViewSet):
    queryset = Roupas.objects.all()
    serializer_class = RoupaSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsRoupaOwnerOrReadOnly]
    
    def perform_create(self, serializer):
        try:
            usuario_perfil = Usuarios.objects.get(user=self.request.user)
            serializer.save(usuario=usuario_perfil)
        except Usuarios.DoesNotExist:
            raise ValidationError("Perfil de usuário não encontrado.")

    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def meus_anuncios(self, request):
        """
        Retorna apenas as roupas onde o usuario é o dono.
        """
        try:
            usuario_perfil = request.user.usuarios
            
            meus_anuncios = Roupas.objects.filter(usuario=usuario_perfil).order_by('-criado_em')
            
            page = self.paginate_queryset(meus_anuncios)
            if page is not None:
                serializer = self.get_serializer(page, many=True)
                return self.get_paginated_response(serializer.data)

            serializer = self.get_serializer(meus_anuncios, many=True)
            return Response(serializer.data)
        except Exception as e:
            return Response({"erro": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['post'])
    def arquivar(self, request, pk=None):
        roupa = self.get_object()
        if Alugueis.objects.filter(roupa=roupa, status__in=['ativo', 'enviado', 'recebido']).exists():
             return Response({"erro": "Não é possível remover: existem aluguéis ativos."}, status=400)
        
        roupa.status = 'indisponivel'
        roupa.save()
        return Response({"status": "arquivado"})
    
class RoupaImagemViewSet(viewsets.ModelViewSet):
    """
    ViewSet para o CRUD das Imagens de Roupas.
    Permite Adicionar (POST) e Apagar (DELETE) imagens.
    """
    queryset = RoupasImagens.objects.all()
    serializer_class = RoupaImagemSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsRoupaImagemOwnerOrReadOnly]
    
    def perform_create(self, serializer):
        """
        Sobrescreve a criação para validar a posse da roupa
        antes de adicionar a imagem.
        """
        try:
            usuario_perfil = Usuarios.objects.get(user=self.request.user)
            
            roupa_alvo = serializer.validated_data.get('roupa')
            if roupa_alvo.usuario != usuario_perfil:
                raise ValidationError("Você só pode adicionar imagens às suas próprias roupas.")
                
        except Usuarios.DoesNotExist:
            raise ValidationError("Perfil de usuário não encontrado.")
            
        serializer.save()
    

class CadastroView(generics.CreateAPIView):
    """
    View para criar (cadastrar) um novo utilizador.
    Acessível publicamente (sem token).
    """
    queryset = Usuarios.objects.all()
    permission_classes = [AllowAny] 
    serializer_class = CadastroSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        
        headers = self.get_success_headers(serializer.data)
        return Response(
            {"message": "Utilizador criado com sucesso."}, 
            status=status.HTTP_201_CREATED, 
            headers=headers
        )
    
class UserProfileView(generics.RetrieveUpdateAPIView):

    serializer_class = UsuarioSerializer
    permission_classes = [permissions.IsAuthenticated] 

    def get_object(self):
        """
        Sobrescreve a busca do objeto.
        Em vez de procurar por ID, retorna o perfil do utilizador do request.
        """
        try:
            return self.request.user.usuarios
        except ObjectDoesNotExist: 
            return Usuarios.objects.create(
                user=self.request.user,
                nome=self.request.user.username,
                email=self.request.user.email
            )
        
class ReservaViewSet(viewsets.ModelViewSet):
    """
    ViewSet para criar, ver e apagar Reservas.
    Um utilizador só pode ver/apagar as suas próprias reservas.
    """
    serializer_class = ReservaSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self):
        """
        Filtra o queryset para retornar apenas
        as reservas do utilizador logado.
        """
        try:
            usuario_perfil = self.request.user.usuarios
            return Reservas.objects.filter(usuario=usuario_perfil)
        except Usuarios.DoesNotExist:
            return Reservas.objects.none()
    
    def perform_create(self, serializer):
        """
        Sobrescreve a criação para:
        1. Injetar o utilizador logado.
        2. Definir o status inicial como 'pendente'.
        3. Verificar colisão de datas (Requisito 2).
        """
        try:
            usuario_perfil = self.request.user.usuarios
        except Usuarios.DoesNotExist:
            raise ValidationError("Perfil de usuário não encontrado.")
            
        roupa = serializer.validated_data.get('roupa')
        data_inicio = serializer.validated_data.get('data_inicio')
        data_fim = serializer.validated_data.get('data_fim')

        status_de_bloqueio = ['pendente', 'confirmada'] 

        conflitos = Reservas.objects.filter(
            roupa=roupa,
            status__in=status_de_bloqueio
        ).filter(
            Q(data_inicio__lte=data_fim) & Q(data_fim__gte=data_inicio)
        )

        if conflitos.exists():
            raise ValidationError(
                "Esta roupa já está reservada (ou pendente) para o período solicitado."
            )
        
        serializer.save(
            usuario=usuario_perfil,
            status='pendente',
            criado_em=timezone.now() 
        )

    @action(detail=True, methods=['post'])
    def cancelar(self, request, pk=None):
        """
        Cancela uma reserva pendente e libera os dias.
        """
        reserva = self.get_object()
        
        if reserva.status != 'pendente':
            return Response(
                {"erro": "Apenas reservas pendentes podem ser canceladas."}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        reserva.status = 'cancelado'
        reserva.save()
        
        return Response({"status": "cancelado", "mensagem": "Reserva cancelada com sucesso."})
       
class AluguelViewSet(mixins.ListModelMixin,
                     mixins.RetrieveModelMixin,
                     mixins.CreateModelMixin,
                     viewsets.GenericViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = Alugueis.objects.none() 

    def get_queryset(self):
        try:
            return Alugueis.objects.filter(usuario=self.request.user.usuarios)
        except Usuarios.DoesNotExist:
            return Alugueis.objects.none()

    def get_serializer_class(self):
        if self.action == 'create':
            return AluguelCreateSerializer
        return AluguelSerializer 

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        aluguel_criado = serializer.save() 
        display_serializer = AluguelSerializer(aluguel_criado, context=self.get_serializer_context())
        headers = self.get_success_headers(display_serializer.data)
        return Response(display_serializer.data, status=status.HTTP_201_CREATED, headers=headers)

    @action(detail=False, methods=['get'])
    def recebidos(self, request):
        try:
            usuario_perfil = request.user.usuarios
            alugueis = Alugueis.objects.filter(roupa__usuario=usuario_perfil).order_by('-criado_em')
            serializer = AluguelSerializer(alugueis, many=True, context=self.get_serializer_context())
            return Response(serializer.data)
        except Exception as e:
            return Response({"erro": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'])
    def marcar_enviado(self, request, pk=None):
        aluguel = self.get_object_or_check_dono(pk, request.user.usuarios)
        if not aluguel: return Response({"erro": "Não autorizado"}, status=403)
        
        aluguel.status = 'enviado'
        aluguel.save()
        return Response({"status": "enviado"})

    @action(detail=True, methods=['post'])
    def confirmar_recebimento(self, request, pk=None):
        aluguel = self.get_object() 
        aluguel.status = 'recebido'
        aluguel.save()
        return Response({"status": "recebido"})

    @action(detail=True, methods=['post'])
    def devolver(self, request, pk=None):
        aluguel = self.get_object()
        aluguel.status = 'devolvido'
        aluguel.save()
        return Response({"status": "devolvido"})

    @action(detail=True, methods=['post'])
    def finalizar(self, request, pk=None):
        aluguel = self.get_object_or_check_dono(pk, request.user.usuarios)
        if not aluguel: return Response({"erro": "Não autorizado"}, status=403)

        aluguel.status = 'finalizado'
        aluguel.save()
        return Response({"status": "finalizado"})

    def get_object_or_check_dono(self, pk, usuario):
        try:
            aluguel = Alugueis.objects.get(pk=pk)
            if aluguel.roupa.usuario == usuario:
                return aluguel
            return None
        except Alugueis.DoesNotExist:
            return None
        
class AvaliacaoViewSet(viewsets.ModelViewSet):
    queryset = Avaliacoes.objects.all()
    serializer_class = AvaliacaoSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        try:
            usuario_perfil = self.request.user.usuarios
            serializer.save(usuario=usuario_perfil)
        except Usuarios.DoesNotExist:
             raise ValidationError("Perfil de usuário não encontrado.")

class MercadoPagoWebhookView(APIView):
    """
    Recebe as notificações (webhooks) do Mercado Pago sobre mudanças
    no status de um pagamento (ex: Pix).
    """
    permission_classes = [AllowAny] # Deve ser acessível publicamente pelo Mercado Pago
    
    # @method_decorator(csrf_exempt) # Se você tiver problemas com CSRF, use isso (em APIs é menos comum)

    def post(self, request, *args, **kwargs):
        data = request.data

        print(f"WEBHOOK MP RECEBIDO: {data}")
        
        # 1. Validação básica (depende do tipo de notificação configurada)
        # O MP envia o tópico e o ID. Vamos focar no ID do pagamento.
        
        # Se estiver recebendo a notificação de pagamento (topic='payment')
        if data.get('type') == 'payment': 
            resource_id = data.get('data', {}).get('id')
        else:
            # Ignorar outros tipos de notificação (merchant_order, etc.)
            return Response({"status": "ignorado", "motivo": "Tipo de notificação irrelevante."}, status=status.HTTP_200_OK)

        if not resource_id:
            return Response({"status": "erro", "motivo": "ID do recurso ausente."}, status=status.HTTP_400_BAD_REQUEST)

        # 2. Processar a notificação
        try:
            # Para processar o status, precisamos chamar a API do MP para obter os detalhes
            # do pagamento com base no resource_id.
            from .mercadopago_utils import sdk as mp_sdk
            
            if mp_sdk is None:
                print("ERRO: SDK do Mercado Pago não inicializado.")
                return Response({"status": "erro", "motivo": "Serviço indisponível."}, status=status.HTTP_503_SERVICE_UNAVAILABLE)

            payment_info = mp_sdk.payment().get(resource_id)
            payment_data = payment_info.get("response")

            if not payment_data:
                print(f"Aviso: Pagamento ID {resource_id} não encontrado no MP.")
                return Response({"status": "erro", "motivo": "Pagamento MP não encontrado."}, status=status.HTTP_404_NOT_FOUND)

            # 3. Atualizar o sistema interno
            novo_status_mp = payment_data.get('status')
            
            # Usamos a referencia_mp para encontrar o pagamento em nosso DB
            try:
                pagamento_local = Pagamentos.objects.get(referencia_mp=resource_id)
                reserva = pagamento_local.reserva
                
                # Assegura que todas as alterações aconteçam juntas ou nenhuma aconteça
                with transaction.atomic():
                    # a. Atualizar Pagamento
                    pagamento_local.status = novo_status_mp
                    pagamento_local.atualizado_em = timezone.now()
                    pagamento_local.save()
                    
                    # b. Atualizar Reserva
                    reserva.status = novo_status_mp 
                    reserva.atualizado_em = timezone.now()
                    reserva.save()

                    # c. Atualizar Aluguel (Se pago, muda de 'aguardando_pagamento' para 'ativo')
                    try:
                        aluguel = Alugueis.objects.get(reserva=reserva)
                        
                        if novo_status_mp == 'approved' and aluguel.status == 'aguardando_pagamento':
                            aluguel.status = 'ativo' # Aluguel confirmado!
                            aluguel.atualizado_em = timezone.now()
                            aluguel.save()
                        elif novo_status_mp == 'cancelled':
                            aluguel.status = 'cancelado' 
                            aluguel.atualizado_em = timezone.now()
                            aluguel.save()

                    except Alugueis.DoesNotExist:
                        # Isto não deveria acontecer se o fluxo de criação do AluguelCreateSerializer funcionar
                        print(f"ERRO: Aluguel para Reserva {reserva.id} não encontrado.")
                        pass # Continua, pois o Pagamento e Reserva foram atualizados

                return Response({"status": "sucesso", "mensagem": f"Pagamento atualizado para {novo_status_mp}"}, status=status.HTTP_200_OK)

            except Pagamentos.DoesNotExist:
                print(f"Aviso: Pagamento local com referencia_mp={resource_id} não encontrado. Pode ser um pagamento de outro sistema.")
                return Response({"status": "aviso", "motivo": "Pagamento local não encontrado."}, status=status.HTTP_200_OK)

        except Exception as e:
            print(f"Erro ao processar webhook do MP: {e}")
            return Response({"status": "erro", "motivo": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)