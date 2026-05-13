export const short = {
  en_US: 'Run Microsoft BitNet 1-bit LLMs on CPU with an OpenAI-compatible API',
  es_ES:
    'Ejecuta los LLM de 1 bit BitNet de Microsoft en la CPU con una API compatible con OpenAI',
  de_DE:
    'Microsoft BitNet 1-Bit-LLMs auf der CPU mit OpenAI-kompatibler API ausführen',
  pl_PL:
    'Uruchamiaj 1-bitowe modele LLM BitNet od Microsoftu na CPU z API zgodnym z OpenAI',
  fr_FR:
    'Exécuter les LLM 1-bit BitNet de Microsoft sur le CPU avec une API compatible OpenAI',
}

export const long = {
  en_US:
    "BitNet packages Microsoft's bitnet.cpp inference framework for 1.58-bit (ternary-weight) large language models, running entirely on the CPU with no GPU required. The image ships with the bitnet-b1.58-2B-4T model baked in and runs `llama-server` to expose an OpenAI-compatible HTTP API (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) on port 8080. Point any OpenAI client at the StartOS-provided URL. You can still attach a shell with `start-cli package attach bitnet` to run `llama-cli` or `run_inference.py` directly, and you can drop custom GGUF models into /BitNet/models.",
  es_ES:
    'BitNet empaqueta el framework de inferencia bitnet.cpp de Microsoft para modelos de lenguaje grandes de 1,58 bits (pesos ternarios), ejecutándose por completo en la CPU sin necesidad de GPU. La imagen incluye el modelo bitnet-b1.58-2B-4T y ejecuta `llama-server` para exponer una API HTTP compatible con OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) en el puerto 8080. Apunta cualquier cliente OpenAI a la URL proporcionada por StartOS. También puedes adjuntar una terminal con `start-cli package attach bitnet` para ejecutar `llama-cli` o `run_inference.py` directamente, y colocar modelos GGUF personalizados en /BitNet/models.',
  de_DE:
    'BitNet bündelt das bitnet.cpp-Inferenz-Framework von Microsoft für 1,58-Bit-Sprachmodelle (ternäre Gewichte), das vollständig auf der CPU ohne GPU läuft. Das Image enthält das Modell bitnet-b1.58-2B-4T und startet `llama-server`, um eine OpenAI-kompatible HTTP-API (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) auf Port 8080 bereitzustellen. Richte einen beliebigen OpenAI-Client auf die von StartOS bereitgestellte URL. Du kannst weiterhin mit `start-cli package attach bitnet` eine Shell anhängen, um `llama-cli` oder `run_inference.py` direkt auszuführen, und eigene GGUF-Modelle in /BitNet/models ablegen.',
  pl_PL:
    'BitNet pakuje framework wnioskowania bitnet.cpp od Microsoftu dla 1,58-bitowych dużych modeli językowych (wagi ternarne), działający w całości na CPU bez potrzeby GPU. Obraz zawiera wbudowany model bitnet-b1.58-2B-4T i uruchamia `llama-server`, udostępniając API HTTP zgodne z OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) na porcie 8080. Skieruj dowolnego klienta OpenAI na adres URL podany przez StartOS. Nadal możesz podłączyć powłokę poleceniem `start-cli package attach bitnet`, aby uruchomić `llama-cli` lub `run_inference.py` bezpośrednio, oraz umieszczać własne modele GGUF w /BitNet/models.',
  fr_FR:
    "BitNet empaquette le framework d'inférence bitnet.cpp de Microsoft pour les grands modèles de langage en 1,58 bit (poids ternaires), s'exécutant entièrement sur le CPU sans GPU. L'image inclut le modèle bitnet-b1.58-2B-4T et exécute `llama-server` pour exposer une API HTTP compatible OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) sur le port 8080. Pointez n'importe quel client OpenAI vers l'URL fournie par StartOS. Vous pouvez toujours attacher un shell avec `start-cli package attach bitnet` pour exécuter `llama-cli` ou `run_inference.py` directement, et déposer des modèles GGUF personnalisés dans /BitNet/models.",
}

export const alertInstall = {
  en_US:
    'BitNet requires an x86_64 CPU with AVX2 support (Intel Haswell / AMD Excavator or newer). It will NOT run on ARM-based StartOS devices (e.g. Raspberry Pi) or on older CPUs. The OpenAI-compatible API on port 8080 has no authentication — anyone who can reach the URL StartOS exposes can use it, so treat your LAN / Tor / tunnel boundary as the trust boundary.',
  es_ES:
    'BitNet requiere una CPU x86_64 con soporte AVX2 (Intel Haswell / AMD Excavator o más reciente). NO funcionará en dispositivos StartOS basados en ARM (por ejemplo, Raspberry Pi) ni en CPUs antiguas. La API compatible con OpenAI en el puerto 8080 no tiene autenticación: cualquiera que pueda alcanzar la URL expuesta por StartOS puede usarla, así que trata tu LAN / Tor / túnel como el límite de confianza.',
  de_DE:
    'BitNet benötigt eine x86_64-CPU mit AVX2-Unterstützung (Intel Haswell / AMD Excavator oder neuer). Es läuft NICHT auf ARM-basierten StartOS-Geräten (z. B. Raspberry Pi) oder auf älteren CPUs. Die OpenAI-kompatible API auf Port 8080 hat keine Authentifizierung — jeder, der die von StartOS bereitgestellte URL erreichen kann, kann sie nutzen. Betrachte daher dein LAN / Tor / deinen Tunnel als Vertrauensgrenze.',
  pl_PL:
    'BitNet wymaga procesora x86_64 z obsługą AVX2 (Intel Haswell / AMD Excavator lub nowszy). NIE będzie działać na urządzeniach StartOS opartych na ARM (np. Raspberry Pi) ani na starszych procesorach. API zgodne z OpenAI na porcie 8080 nie ma uwierzytelniania — każdy, kto może dotrzeć do adresu URL udostępnianego przez StartOS, może z niego korzystać, więc traktuj swoją sieć LAN / Tor / tunel jako granicę zaufania.',
  fr_FR:
    "BitNet nécessite un processeur x86_64 avec prise en charge AVX2 (Intel Haswell / AMD Excavator ou plus récent). Il ne fonctionnera PAS sur les appareils StartOS basés sur ARM (par exemple Raspberry Pi) ni sur les processeurs plus anciens. L'API compatible OpenAI sur le port 8080 n'a pas d'authentification — quiconque peut atteindre l'URL exposée par StartOS peut l'utiliser ; considérez donc votre LAN / Tor / tunnel comme la frontière de confiance.",
}
