# AQILLI BÁNDIRGI — Zamanagóy Toqtaw Sistemi Prototipi

**Joybar basshısı:** Jumabaev Artur  
**Jıl:** 2026  
**Baǵdar:** Zamanagóy jámiyetlik transportı infrastrukturası (Smart Transit / Smart City)

---

## 🌟 Joybardıń Tiykarǵı Ideyası
Aqıllı bándirgi — tek ǵana kútiw ornı emes, al jolawshılarǵa joqarı dárejede xızmet kórsetetuǵın bir pútin intellektual sistema:
1. **Proektorlı shıyshe (HUD):** Ádettegi qımbat hám tez sınatuǵın sırtqı monitorlar ($800–$1500) ornına tóbedegi jabıq korpustan shıyshege jaqtılıq túsiredi. Arzan (2 mln som), vandalizmge shıdamlı, 178° keń kóriw múyeshi.
2. **Dawıslı járdemshi (JI):** Jası úlkenler, balalar, miymanlar hám kóriw qábileti tómen puqaralar ushın smartfonsız-aq dawıs penen sorap biliw qolaylıǵı (Qaraqalpaq, Ózbek hám Anglichan tillerinde).
3. **100% Avtonom Quyash Energiyası:** 450W quyash paneli hám zapas batareya bándirgini qalalıq elektr tarmaǵına baylanıssız tolıq avtonom islew menen támiyinleydi.

---

## 🛠️ Qollanılǵan Standartlar hám Skill-ler

Joybar eń joqarı professional standartlar tiykarında tolıq qayta islendi:
- **unslop:** UI quramındaǵı barlıq artıqsha emojiler alıp taslandı, olardıń ornına birgelikli 16–20px SVG sızıqlı vektor belgiler ornatıldı. Tekstler turaqlı sentence case hám `tabular-nums` penen bezetildi.
- **web-accessibility-a11y (WCAG 2.1 AA):**
  - Tiykarǵı mazmunǵa birden ótiw ushın `Skip to content` siltemesi.
  - Klaviaturadan tolıq basqarılatuǵın hotspotlar (`Tab`, `Enter`, `Space`, `Esc`).
  - Ekran oqıwshı apparatlar (screen readers) ushın tolıq ARIA belgileri (`role="dialog"`, `aria-modal="true"`, `aria-live="polite"`).
  - Kontrast kórsetkishleri 4.5:1 den joqarı.
- **design-tokens-theming:** Tolıq **Jaqtı (Light)** hám **Qarańǵı (Dark)** temalar sistemasın qollap-quwatlaydı. Tańlanǵan tema `localStorage` ta saqlanadı.
- **micro-interactions-motion:** 150ms–220ms aralıǵındaǵı názik háreketler, baǵdarlamashı túymeler qısılıwı (`scale(0.98)`), sonday-aq `prefers-reduced-motion` ornatılǵan.
- **Multi-language (Kóp tillilik):** Qaraqalpaqsha (QAA), Ózbekshe (O'ZB) hám Anglichansha (ENG) interfeys almastırıwshı.

---

## 📁 Fayllar

- [index.html](file:///c:/bandirgi/index.html) — Tiykarǵı semantikalıq web-sayt hám bándirgi prototipi.
- [style.css](file:///c:/bandirgi/style.css) — Design tokens, light/dark temalar, adaptiv keste hám animaciyalar.
- [app.js](file:///c:/bandirgi/app.js) — Interaktiv simulyatorlar, Kún/Inir/Tún rejimi, HUD keste sekundomeri, Dawıslı JI sintezi, kalkulyator hám kóp tillilik.
- `Aqilli_Bandirgi_Jumabaev_Artur.pptx` — Prezentaciya hújjeti.

---

## 🚀 Qalay Ashıw Kerek?

[index.html](file:///c:/bandirgi/index.html) faylın eki márte basıp brauzerde ashıń yamasa:
```powershell
Start-Process "c:\bandirgi\index.html"
```
