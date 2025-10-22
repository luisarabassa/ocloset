from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.db import transaction

from .models import Usuarios, Roupas, RoupasImagens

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
    usuario = serializers.StringRelatedField(read_only=True)
    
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
            'imagens' 
        ]
        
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