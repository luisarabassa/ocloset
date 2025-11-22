import mercadopago
import os
from django.conf import settings

# --- INICIALIZAÇÃO DO SDK DO MERCADO PAGO ---

# É fundamental usar variáveis de ambiente ou o settings.py do Django
# para armazenar o Access Token, nunca deixando-o visível no código.

# Opção 1: Variável de Ambiente
# Exemplo: Seu token deve ser definido no seu sistema operacional como MP_ACCESS_TOKEN
ACCESS_TOKEN = os.environ.get('MP_ACCESS_TOKEN') 

# Opção 2: Settings do Django (se definido lá)
# ACCESS_TOKEN = getattr(settings, 'MERCADOPAGO_ACCESS_TOKEN', None) 

if ACCESS_TOKEN is None:
    # Use uma chave de teste ou levante um erro se a chave não for encontrada
    # IMPORTANTE: Substitua 'ENV_ACCESS_TOKEN' pela sua chave de testes real
    ACCESS_TOKEN = "ENV_ACCESS_TOKEN" 
    print("Aviso: Usando a chave de teste padrão do Mercado Pago.")

# Inicializa o SDK
try:
    sdk = mercadopago.SDK(ACCESS_TOKEN)
    print("SDK do Mercado Pago inicializado.")
except Exception as e:
    print(f"ERRO: Falha ao inicializar o SDK do Mercado Pago: {e}")
    sdk = None # Define como None se a inicialização falhar

# Configuração de opções (como idempotência, se necessário globalmente)
request_options = mercadopago.config.RequestOptions()