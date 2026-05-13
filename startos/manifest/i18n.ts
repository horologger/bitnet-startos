export const short = {
  en_US: 'Run Microsoft BitNet 1-bit LLMs on CPU',
  es_ES: 'Ejecuta los LLM de 1 bit BitNet de Microsoft en la CPU',
  de_DE: 'Microsoft BitNet 1-Bit-LLMs auf der CPU ausführen',
  pl_PL: 'Uruchamiaj 1-bitowe modele LLM BitNet od Microsoftu na CPU',
  fr_FR: 'Exécuter les LLM 1-bit BitNet de Microsoft sur le CPU',
}

export const long = {
  en_US:
    "BitNet packages Microsoft's bitnet.cpp inference framework for 1.58-bit (ternary-weight) large language models, running entirely on the CPU with no GPU required. The image ships with the bitnet-b1.58-2B-4T model baked in. It is a command-line tool with no web UI — you run inference by attaching a shell with `start-cli package attach bitnet`, and you can drop custom GGUF models into /BitNet/models.",
  es_ES:
    'BitNet empaqueta el framework de inferencia bitnet.cpp de Microsoft para modelos de lenguaje grandes de 1,58 bits (pesos ternarios), ejecutándose por completo en la CPU sin necesidad de GPU. La imagen incluye el modelo bitnet-b1.58-2B-4T. Es una herramienta de línea de comandos sin interfaz web: ejecutas la inferencia adjuntando una terminal con `start-cli package attach bitnet`, y puedes colocar modelos GGUF personalizados en /BitNet/models.',
  de_DE:
    'BitNet bündelt das bitnet.cpp-Inferenz-Framework von Microsoft für 1,58-Bit-Sprachmodelle (ternäre Gewichte), das vollständig auf der CPU ohne GPU läuft. Das Image enthält das Modell bitnet-b1.58-2B-4T. Es ist ein Kommandozeilen-Werkzeug ohne Weboberfläche — Inferenz führst du aus, indem du mit `start-cli package attach bitnet` eine Shell anhängst, und du kannst eigene GGUF-Modelle in /BitNet/models ablegen.',
  pl_PL:
    'BitNet pakuje framework wnioskowania bitnet.cpp od Microsoftu dla 1,58-bitowych dużych modeli językowych (wagi ternarne), działający w całości na CPU bez potrzeby GPU. Obraz zawiera wbudowany model bitnet-b1.58-2B-4T. Jest to narzędzie wiersza poleceń bez interfejsu webowego — wnioskowanie uruchamiasz, podłączając powłokę poleceniem `start-cli package attach bitnet`, a własne modele GGUF możesz umieszczać w /BitNet/models.',
  fr_FR:
    "BitNet empaquette le framework d'inférence bitnet.cpp de Microsoft pour les grands modèles de langage en 1,58 bit (poids ternaires), s'exécutant entièrement sur le CPU sans GPU. L'image inclut le modèle bitnet-b1.58-2B-4T. C'est un outil en ligne de commande sans interface web — vous lancez l'inférence en attachant un shell avec `start-cli package attach bitnet`, et vous pouvez déposer des modèles GGUF personnalisés dans /BitNet/models.",
}

export const alertInstall = {
  en_US:
    'BitNet requires an x86_64 CPU with AVX2 support (Intel Haswell / AMD Excavator or newer). It will NOT run on ARM-based StartOS devices (e.g. Raspberry Pi) or on older CPUs. There is no web UI — use `start-cli package attach bitnet` to run inference.',
  es_ES:
    'BitNet requiere una CPU x86_64 con soporte AVX2 (Intel Haswell / AMD Excavator o más reciente). NO funcionará en dispositivos StartOS basados en ARM (por ejemplo, Raspberry Pi) ni en CPUs antiguas. No hay interfaz web: usa `start-cli package attach bitnet` para ejecutar la inferencia.',
  de_DE:
    'BitNet benötigt eine x86_64-CPU mit AVX2-Unterstützung (Intel Haswell / AMD Excavator oder neuer). Es läuft NICHT auf ARM-basierten StartOS-Geräten (z. B. Raspberry Pi) oder auf älteren CPUs. Es gibt keine Weboberfläche — verwende `start-cli package attach bitnet`, um Inferenz auszuführen.',
  pl_PL:
    'BitNet wymaga procesora x86_64 z obsługą AVX2 (Intel Haswell / AMD Excavator lub nowszy). NIE będzie działać na urządzeniach StartOS opartych na ARM (np. Raspberry Pi) ani na starszych procesorach. Nie ma interfejsu webowego — użyj `start-cli package attach bitnet`, aby uruchomić wnioskowanie.',
  fr_FR:
    "BitNet nécessite un processeur x86_64 avec prise en charge AVX2 (Intel Haswell / AMD Excavator ou plus récent). Il ne fonctionnera PAS sur les appareils StartOS basés sur ARM (par exemple Raspberry Pi) ni sur les processeurs plus anciens. Il n'y a pas d'interface web — utilisez `start-cli package attach bitnet` pour lancer l'inférence.",
}
