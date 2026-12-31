# Güvenlik — bağımlılık taraması (Faz 8)

Bu monorepo `pnpm audit`i CI'da (`.github/workflows/ci.yml`) her push/PR'da çalıştırır. Eşik **`critical`**te tutuluyor — bugün itibarıyla 0.

## Bilinen, kabul edilmiş risk

Yok (son tarama: 2026-12-31, `pnpm audit`: 0 bulgu). Yama çıkmayan ya da kırıcı olduğu için ertelenen bir bulgu olursa buraya paket, seviye, kaynağı ve neden kabul edildiği yazılır.

## 2026-12-31'de düzeltilenler (73 bulgu → 0)

Bulguların hiçbiri yayınlanan `@mari-ui/*` paketlerinin kendi bağımlılıklarında değildi; hepsi geliştirme/test/derleme ağacındaydı.

- **Doğrudan yükseltme:** `next` 16.5.3, `vite` 8.4.6 (kritik), `pnpm` 12.31.0 (kritik), `expo` 57.0.34, `ts-morph` 29, `jsdom` 29.1.1.
- **Aynı major içinde override:** `cross-spawn` (kritik), `js-yaml`, `semver`, `terser`, `ws`, `axios`, `ua-parser-js`, `node-forge`.
- **Üst major'a override** (yama yalnız orada): `glob`, `minimatch`, `css-select`, `css-what`.
- **`jest-serializer-html`:** yaması olmayan `htmlparser2` 3 / `domutils` 1 zincirini getiriyordu; HTML snapshot'ı kullanmadığımız için `scripts/stubs/` altındaki boş paketle değiştirildi.

`jsdom` 27.4.0 kullanılmaz (bellek sızıntısı).

## Faz 8'de düzeltilenler (2026-09-08)

Bu fazdan önce 9 zafiyet vardı (1 kritik, 3 yüksek, 4 orta, 1 düşük):

| Zafiyet | Çözüm |
|---|---|
| **KRİTİK** — `vitest` <3.2.6 (UI sunucusu üzerinden keyfi dosya okuma/çalıştırma) | `vitest` tüm paketlerde `^2.1.8` → `^3.2.7`e yükseltildi |
| **YÜKSEK** — `vite` <=6.4.2 (`server.fs.deny` bypass) | `pnpm-workspace.yaml`da `overrides: vite >=6.4.3` |
| **YÜKSEK×2** — `image-size` (ICNS/JXL/HEIF DoS) | Yukarıda — kabul edilmiş risk, yama yok |
| **ORTA** — `uuid` <11.1.1 (buffer bounds) | `overrides: uuid >=11.1.1` |
| **ORTA** — `vite`/`launch-editor` (NTLMv2, Windows) | Yukarıdaki `vite` yükseltmesiyle birlikte çözüldü |
| **DÜŞÜK** — `esbuild` dev-server keyfi dosya okuma (Windows) | `overrides: esbuild >=0.28.1` |

## Nasıl çalıştırılır

```bash
pnpm audit              # tam rapor (bilgilendirme, CI'ı kırmaz)
pnpm run audit          # sadece critical eşiği (CI'ın kullandığı komut)
```

`pnpm-workspace.yaml`'daki `overrides` alanı, doğrudan seçmediğimiz ama transitif olarak (Storybook/tsup zincirinden) gelen paketlerin yamalı sürümlere zorlanmasını sağlar — bu paketleri biz `package.json`da seçmiyoruz, pnpm'in override mekanizması ağacın her yerinde bu sürümü dayatıyor.
