# Szombathelyi Neumann János Általános Iskola - Weboldal

Modern, statikus weboldal a Szombathelyi Neumann János Általános Iskola számára.

## Technológia

- **HTML5** + **CSS3** + **JavaScript (ES6+)**
- Teljesen statikus – nincs szerver, nincs build lépés, nincs framework
- GitHub Pages kompatibilis
- Lokálisan is működik (`file://` protokollal)

## Futtatás lokálisan

1. Töltsd le vagy klónozd a projektet
2. Nyisd meg a `site/index.html` fájlt bármelyik böngészőben (dupla kattintás)
3. Kész – nincs szükség szerverre vagy build lépésre

Alternatív mód (helyi szerver):
```bash
cd site
python3 -m http.server 8000
# Nyisd meg: http://localhost:8000
```

## GitHub Pages telepítés

1. Push-old a repót GitHub-ra
2. Menj a repo **Settings** → **Pages** menübe
3. Source: válaszd a **main** branch-et, mappa: `/site`
4. Mentés – a weboldal elérhető lesz a `https://<username>.github.io/<repo>/` címen

## Mappastruktúra

```
site/
├── index.html              # Kezdőlap
├── 404.html                # 404 hibaoldal
├── sitemap.xml             # Sitemap
├── robots.txt              # Robots
├── hirek/
│   ├── index.html          # Hírek lista
│   ├── helyesirasi-verseny-2025.html
│   ├── muveszeti-fesztival.html
│   └── ...                 # Egyéb hírek
├── archivum/
│   └── index.html          # Archívum (év szerinti szűrés)
├── dokumentumok/
│   └── index.html          # Dokumentumok (accordion UI)
├── iskolankrol/
│   └── index.html          # Iskolánkról
├── palyaorientacio/
│   └── index.html          # Pályaorientáció
├── leendo-elsosoknek/
│   └── index.html          # Leendő elsősöknek
├── etkezes/
│   └── index.html          # Étkezés
├── elerhetoseg/
│   └── index.html          # Elérhetőség
└── assets/
    ├── css/
    │   └── styles.css      # Teljes design system
    ├── js/
    │   ├── main.js         # UI logika (keresés, menü, accordion)
    │   └── content-data.js # Tartalom adatok (hírek, dokumentumok)
    ├── images/             # Képek
    └── docs/               # Letölthető dokumentumok (PDF)
```

## Új hír hozzáadása

### 1. HTML fájl létrehozása

Másold le egy meglévő hír HTML fájlját (pl. `hirek/helyesirasi-verseny-2025.html`) és módosítsd:

- Fájlnév: `hirek/uj-hir-slug.html`
- `<title>` tag: az új hír címe
- `<meta name="description">`: rövid leírás
- `.page-header__title`: hír címe
- `.article__meta`: dátum
- `.article__body`: teljes cikk tartalom
- `.article__related`: kapcsolódó hírek linkjei

### 2. Hírlista frissítése

Szerkeszd a `hirek/index.html` fájlt:
- Adj hozzá egy új `.news-item` blokkot a lista elejére
- Töltsd ki a `data-title`, `data-excerpt` attribútumokat
- Add meg a dátumot, címet (linkkel), kivonatot

### 3. Archívum frissítése

Szerkeszd az `archivum/index.html` fájlt:
- Adj hozzá egy új `.news-item` blokkot a megfelelő helyre (dátum szerinti sorrend)
- Add meg a `data-year` attribútumot

### 4. Kezdőlap frissítése (opcionális)

Ha a hír a legfrissebb, cseréld ki az `index.html` kezdőlapon a „Friss hírek" szekció első kártyáját.

### 5. Sitemap frissítése

Add hozzá az új URL-t a `sitemap.xml` fájlhoz.

### 6. content-data.js frissítése

Add hozzá az új hír objektumot a `window.SITE_DATA.news` tömb elejére a `assets/js/content-data.js` fájlban.

## Jellemzők

- Reszponzív, mobile-first design
- WCAG akadálymentesség (aria-labelek, billentyűzet navigáció, kontraszt)
- Keresés a hírek, archívum és dokumentumok között
- Accordion UI a dokumentumokhoz
- Sticky fejléc és „vissza a tetejére" gomb
- Modern CSS custom properties (design tokenek)
- Print stílusok
- SEO: meta címek, leírások, Open Graph, sitemap

## Licensz

© 2025 Szombathelyi Neumann János Általános Iskola. Minden jog fenntartva.
