# Örnekler

Önce [Console'dan](https://console.wold.cloud/anahtarlar) bir anahtar oluştur ve ortam değişkenine yaz. Anahtarı kodun içine koyma.

Windows, PowerShell:

```powershell
$env:WOLD_API_KEY = "ANAHTARIN"
```

macOS ve Linux:

```sh
export WOLD_API_KEY="ANAHTARIN"
```

| Örnek | Çalıştır | Gereken |
|---|---|---|
| [Python, ilk istek](python/ilk_istek.py) | `python python/ilk_istek.py` | `pip install openai` |
| [Python, yanıtı yazıldıkça göster](python/akis.py) | `python python/akis.py` | `pip install openai` |
| [Python, Anthropic kütüphanesi](python/anthropic_ile.py) | `python python/anthropic_ile.py` | `pip install anthropic` |
| [JavaScript, ilk istek](javascript/ilk-istek.mjs) | `node javascript/ilk-istek.mjs` | Node.js 18 veya üstü |
| [JavaScript, yanıtı yazıldıkça göster](javascript/akis.mjs) | `node javascript/akis.mjs` | Node.js 18 veya üstü |
| [curl, ilk istek](curl/ilk-istek.sh) | `sh curl/ilk-istek.sh` | curl |
| [curl, Responses biçimi](curl/responses.sh) | `sh curl/responses.sh` | curl |

Model adını [listeden](https://wold.cloud/modeller) seçtiğinle değiştirebilirsin.
