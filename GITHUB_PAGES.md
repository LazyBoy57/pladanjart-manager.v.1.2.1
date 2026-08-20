# PladanjArt Manager — GitHub Pages deployment

Ova verzija je pripremljena za GitHub Pages i radi iz repo podfoldera (npr. `https://username.github.io/pladanjart-manager/`).

## 1. Napravi GitHub repository

1. Otvori GitHub i prijavi se.
2. Klikni **New repository**.
3. Naziv: `pladanjart-manager`.
4. Može biti Public. Ako tvoj GitHub plan podržava Pages za private repo, može i Private.
5. Klikni **Create repository**.

## 2. Upload aplikacije

Uploaduj **sadržaj foldera `pladanjart-manager`**, tako da `index.html` bude direktno u rootu repositoryja.

U rootu trebaju biti npr.:

- `index.html`
- `manifest.json`
- `service-worker.js`
- `.nojekyll`
- `css/`
- `js/`
- `assets/`

Nemoj uploadati još jedan vanjski folder tako da dobiješ `pladanjart-manager/pladanjart-manager/index.html`.

## 3. Uključi GitHub Pages

1. Repository → **Settings**.
2. Otvori **Pages**.
3. Pod **Build and deployment** izaberi **Deploy from a branch**.
4. Branch: `main`.
5. Folder: `/ (root)`.
6. Klikni **Save**.

Nakon deploymenta GitHub će prikazati HTTPS adresu aplikacije.

## 4. iPhone

1. Na iPhoneu otvori taj HTTPS link u **Safariju**.
2. Sačekaj da se aplikacija potpuno učita barem jednom.
3. Share → **Add to Home Screen**.
4. Ako postoji opcija **Open as Web App**, uključi je.
5. Klikni **Add**.
6. Otvori `PladanjArt` ikonicu sa Home Screena.

## 5. Offline test

1. Otvori app online i prođi kroz Dashboard, Narudžbe, Pošiljaoce, Marketing i Backup.
2. Zatvori app.
3. Uključi Airplane Mode.
4. Ponovo otvori app sa Home Screena.
5. Provjeri da možeš otvoriti app i postojeće lokalne podatke.

## Važno o podacima

GitHub Pages hostuje samo kod aplikacije. Narudžbe, fotografije i ostali poslovni podaci se i dalje čuvaju lokalno u IndexedDB-u na uređaju.

Zato iPhone i PC trenutno nemaju automatski isti database. Redovno koristi **Full Backup**.
