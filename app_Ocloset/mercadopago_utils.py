import mercadopago
import os
from django.conf import settings
from mercadopago.config import RequestOptions
# 1 — Carrega o ACCESS TOKEN corretamente
ACCESS_TOKEN = os.environ.get("MP_ACCESS_TOKEN")

if not ACCESS_TOKEN:
    raise Exception(
        "ERRO: MP_ACCESS_TOKEN não configurado no ambiente. "
        "Configure em Render → Environment Variables"
    )

# 2 — Inicializa SDK corretamente
sdk = mercadopago.SDK(ACCESS_TOKEN)
print("[MP] SDK Mercado Pago inicializado com sucesso.")

# 3 — Classe RequestOptions (SDK 2.3.0)
