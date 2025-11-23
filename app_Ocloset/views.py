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
from rest_framework import mixins, viewsets, permissions, status
from django.db import transaction
import uuid
from django.core.exceptions import ObjectDoesNotExist
from rest_framework.decorators import action
from .models import Avaliacoes 
from .serializers import AvaliacaoSerializer
from rest_framework.views import APIView
from datetime import datetime, time, timedelta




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

        try:
            reserva = serializer.validated_data.get('reserva')
            metodo = serializer.validated_data.get('metodo').strip().lower()

            if metodo != 'pix':
                return Response({"erro": "Apenas o método 'pix' é aceito."}, status=400)

            usuario_perfil = request.user.usuarios

            dias_totais = (reserva.data_fim - reserva.data_inicio).days + 1
            valor_aluguel = reserva.roupa.valor * dias_totais

            dt_inicio = datetime.combine(reserva.data_inicio, time.min)
            dt_fim = datetime.combine(reserva.data_fim, time.min)

            if timezone.is_naive(dt_inicio):
                dt_inicio = timezone.make_aware(dt_inicio)
            if timezone.is_naive(dt_fim):
                dt_fim = timezone.make_aware(dt_fim)

            idempotency_key = str(uuid.uuid4())

            # Criar pagamento PIX
            pagamento_mp = serializer._criar_pagamento_pix(
                reserva=reserva,
                valor_aluguel=valor_aluguel,
                usuario_perfil=usuario_perfil,
                idempotency_key=idempotency_key
            )

            status_mp = pagamento_mp.get("status", "pending")
            id_pagamento_mp = pagamento_mp["id"]

            poi = pagamento_mp.get("point_of_interaction", {}).get("transaction_data", {})
            qr_code_base64 = poi.get("qr_code_base64")
            qr_code_string = poi.get("qr_code")

            if not qr_code_base64 or not qr_code_string:
                raise ValidationError("Erro: Mercado Pago não retornou dados do QR Code PIX.")

            with transaction.atomic():
                # Salvar pagamento
                Pagamentos.objects.create(
                    reserva=reserva,
                    valor=valor_aluguel,
                    metodo=metodo,
                    status=status_mp,
                    referencia_mp=id_pagamento_mp,
                    criado_em=timezone.now(),
                    atualizado_em=timezone.now()
                )

                # Criar aluguel
                aluguel = Alugueis.objects.create(
                    reserva=reserva,
                    usuario=usuario_perfil,
                    roupa=reserva.roupa,
                    data_inicio=dt_inicio,
                    data_fim=dt_fim,
                    status='aguardando_pagamento',
                    criado_em=timezone.now(),
                    atualizado_em=timezone.now()
                )

                # Atualizar reserva
                reserva.status = 'aguardando_pagamento'
                reserva.save()

            # Adicionar atributos temporários para resposta
            aluguel.qr_code_base64 = qr_code_base64
            aluguel.qr_code_string = qr_code_string
            aluguel.id_pagamento_mp = id_pagamento_mp

            display_serializer = AluguelSerializer(aluguel, context=self.get_serializer_context())
            headers = self.get_success_headers(display_serializer.data)
            return Response(display_serializer.data, status=status.HTTP_201_CREATED, headers=headers)

        except ValidationError as ve:
            return Response({"erro": ve.detail}, status=400)
        except Exception as e:
            return Response({"erro": f"Falha ao criar aluguel/pagamento: {str(e)}"}, status=500)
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
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        data = request.data
        print(f"WEBHOOK MP RECEBIDO: {data}")

        if data.get('type') != 'payment':
            return Response({"status": "ignorado"}, status=200)

        resource_id = data.get('data', {}).get('id')
        if not resource_id:
            return Response({"status": "erro"}, status=400)

        try:
            from .mercadopago_utils import sdk as mp_sdk
            if mp_sdk is None:
                return Response({"status": "erro"}, status=503)

            try:
                payment_info = mp_sdk.payment().get(resource_id)
                payment_data = payment_info.get("response", {})
            except Exception:
                return Response(
                    {"status": "ignorado", "motivo": "ID inexistente no MP"},
                    status=200
                )

            novo_status = payment_data.get('status')

            try:
                pagamento_local = Pagamentos.objects.get(referencia_mp=resource_id)
                reserva = pagamento_local.reserva

                with transaction.atomic():
                    pagamento_local.status = novo_status
                    pagamento_local.atualizado_em = timezone.now()
                    pagamento_local.save()

                    reserva.status = novo_status
                    reserva.atualizado_em = timezone.now()
                    reserva.save()

                    try:
                        aluguel = Alugueis.objects.get(reserva=reserva)

                        if novo_status == 'approved' and aluguel.status == 'aguardando_pagamento':
                            aluguel.status = 'ativo'
                        elif novo_status == 'cancelled':
                            aluguel.status = 'cancelado'

                        aluguel.atualizado_em = timezone.now()
                        aluguel.save()
                    except Alugueis.DoesNotExist:
                        pass

                return Response({"status": "sucesso"}, status=200)

            except Pagamentos.DoesNotExist:
                return Response({"status": "ignorado"}, status=200)

        except Exception as e:
            print(f"ERRO WEBHOOK: {e}")
            return Response({"status": "erro"}, status=500)
