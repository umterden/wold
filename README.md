<p align="center"><a href="https://wold.cloud"><img src=".github/assets/kapak.svg" alt="Wold: farklı yapay zeka modelleri, tek hesap" width="100%"></a></p>

<p align="center">
  <a href="https://wold.cloud">Site</a> ·
  <a href="https://wold.cloud/rehber">Rehber</a> ·
  <a href="https://wold.cloud/modeller">Modeller ve fiyatlar</a> ·
  <a href="ornekler">Örnekler</a> ·
  <a href="https://github.com/umuterdn/wold/milestones">Yol haritası</a>
</p>

Wold, farklı üreticilerin yapay zeka modellerini tek hesap ve tek anahtarla, Türkçe kullanmanı sağlar. Claude Code, Codex ve OpenCode gibi kod araçlarına bağlanır, kendi kodunda da OpenAI ve Anthropic kütüphaneleriyle çalışır.

> **Beta ücretsiz ve davetli.** Davetler henüz başlamadı, [bekleme listesi](https://wold.cloud) açık.

<p align="center"><img src=".github/assets/terminal.svg" alt="wold claude Claude Code'u açar, kapanınca oturumun fişini yazar. wold sor terminalden soru sorar." width="560"></p>

<p align="center"><sub>Fişteki sayılar örnektir.</sub></p>

## Kur

Windows'ta PowerShell'e yapıştır:

```powershell
irm https://wold.cloud/kur.ps1 | iex
```

macOS ve Linux'ta:

```sh
curl -fsSL https://wold.cloud/kur.sh | sh
```

Kurulum anahtarını sorar ve modelini seçtirir. Sonra projenin klasöründe `wold claude` yaz.

## Kod aracını bağla

| Araç | Komut |
|---|---|
| Claude Code | `wold claude` |
| Codex | `wold codex` |
| OpenCode | `wold opencode` |
| Pi, Kilo Code, Qwen Code, Kimi Code | `wold pi`, `wold kilo`, `wold qwen`, `wold kimi` |
| Copilot CLI, Droid, Crush | `wold copilot`, `wold droid`, `wold crush` |
| Goose, Vibe, Aider | `wold goose`, `wold vibe`, `wold aider` |
| Listede olmayan bir program | `wold calistir <komut>` |

Aracın kendisi bilgisayarında kurulu olmalı. Kendi ayarlarına dokunulmaz: yalnız `claude` yazarsan eskisi gibi açılır.

<details>
<summary><b>Diğer komutlar</b></summary>

| Komut | İşi |
|---|---|
| `wold sor <soru>` | Terminalden tek soru sorar |
| `wold fis` | Son işin fişini gösterir |
| `wold durum` | Bu ayki kullanımını ve kalan hakkını gösterir |
| `wold model` | Kullandığın modeli değiştirir |
| `wold arama` | Web aramasını açar: ücretsiz ya da kendi anahtarınla |
| `wold tasarruf` | Claude Code'u daha az araçla, daha ucuza çalıştırır. Baştan açık |
| `wold guncelle` | Son sürümü alır |
| `wold cikis` | Anahtarı bilgisayarından siler |

</details>

## Kendi kodunda kullan

Zaten OpenAI kütüphanesini kullanıyorsan adresi, anahtarı ve model adını değiştirmen yeter:

```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://api.wold.cloud/v1", api_key=os.environ["WOLD_API_KEY"])
answer = client.chat.completions.create(
    model="glm-5.3-flash",
    messages=[{"role": "user", "content": "Selam!"}],
)
print(answer.choices[0].message.content)
```

| Biçim | Adres | Örnek |
|---|---|---|
| OpenAI | `/v1/chat/completions` | [Python](ornekler/python/ilk_istek.py), [JavaScript](ornekler/javascript/ilk-istek.mjs), [curl](ornekler/curl/ilk-istek.sh) |
| OpenAI, akışlı | `/v1/chat/completions` | [Python](ornekler/python/akis.py), [JavaScript](ornekler/javascript/akis.mjs) |
| Anthropic | `/v1/messages` | [Python](ornekler/python/anthropic_ile.py) |
| Responses | `/v1/responses` | [curl](ornekler/curl/responses.sh) |

Güncel modeller ve fiyatlar [sitede](https://wold.cloud/modeller). Aynı listeyi anahtarsız da alabilirsin: `curl https://api.wold.cloud/v1/models`

## Mesajların

- **Wold mesajlarını saklamaz.** Yalnız model, zaman, uzunluk ve tutar kaydedilir.
- **Wold Koruma**, tanıdığı anahtar, parola ve kişisel numaraları mesaj sağlayıcıya gitmeden gizler, yanıtta geri koyar. Her şeyi yakalayamaz.
- Ayrıntılar [gizlilik metninde](https://wold.cloud/gizlilik).

## Sorun mu var?

- Hata ve öneri için [issue aç](https://github.com/umuterdn/wold/issues/new/choose). API anahtarını veya özel bir bilgini yazma, issue'ları herkes görür.
- Hesabınla ilgiliyse [destek@wold.cloud](mailto:destek@wold.cloud)
- Güvenlik açığı bulduysan [böyle bildir](SECURITY.md)

Bu depoda belgeler ve örnekler var. Wold'un kendi kodu kapalıdır. Örnekleri [MIT lisansıyla](LICENSE) istediğin gibi kullanabilirsin.

<sub>**In English:** Wold gives you AI models from different makers through one account and one OpenAI and Anthropic compatible API, with a Turkish interface. It is in a free, invite-only beta.</sub>
