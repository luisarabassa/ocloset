from rest_framework import viewsets, generics, status, permissions
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.exceptions import ValidationError
from .permissions import IsRoupaOwnerOrReadOnly, IsRoupaImagemOwnerOrReadOnly
from .models import (
    Reservas, Usuarios, Roupas, RoupasImagens, Alugueis, Favoritos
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
from .models import Mensagem 
from .serializers import MensagemSerializer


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
        

class MensagemViewSet(viewsets.ModelViewSet):
    serializer_class = MensagemSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user.usuarios
        return Mensagem.objects.filter(Q(remetente=user) | Q(destinatario=user))

    def perform_create(self, serializer):
        try:
            remetente = self.request.user.usuarios
            serializer.save(remetente=remetente)
        except Usuarios.DoesNotExist:
            raise ValidationError("Perfil não encontrado.")

    @action(detail=False, methods=['get'])
    def conversa(self, request):
        meu_perfil = request.user.usuarios
        outro_usuario_id = request.query_params.get('com_id')
        
        if not outro_usuario_id:
            return Response({"erro": "ID do usuário obrigatório"}, status=400)

        mensagens = Mensagem.objects.filter(
            Q(remetente=meu_perfil, destinatario_id=outro_usuario_id) |
            Q(remetente_id=outro_usuario_id, destinatario=meu_perfil)
        ).order_by('criado_em')

        serializer = self.get_serializer(mensagens, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def lista_contatos(self, request):
        meu_perfil = request.user.usuarios
        
        enviadas = Mensagem.objects.filter(remetente=meu_perfil).values_list('destinatario', flat=True)
        recebidas = Mensagem.objects.filter(destinatario=meu_perfil).values_list('remetente', flat=True)
        
        ids_contatos = set(list(enviadas) + list(recebidas))
        
        contatos = []
        for id_contato in ids_contatos:
            contato = Usuarios.objects.get(id=id_contato)
            ultima = Mensagem.objects.filter(
                Q(remetente=meu_perfil, destinatario=contato) |
                Q(remetente=contato, destinatario=meu_perfil)
            ).last()
            
            contatos.append({
                "id": contato.id,
                "nome": contato.nome,
                "foto": contato.foto,
                "ultima_mensagem": ultima.texto if ultima else "",
                "data": ultima.criado_em if ultima else None,
                "fui_eu": ultima.remetente == meu_perfil if ultima else False
            })
            
        return Response(contatos)