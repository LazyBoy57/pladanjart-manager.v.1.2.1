# PladanjArt Manager v1.2

Local-first PWA za upravljanje PladanjArt narudžbama, proizvodnjom, pošiljkama, pošiljaocima, fotografijama, marketingom, analitikom i backupom.

## Pokretanje na Windowsu

Pokreni `START_WINDOWS.bat`, pa otvori adresu koju prikaže terminal.

## GitHub Pages / iPhone

Aplikacija je pripremljena za deployment iz GitHub Pages repo podfoldera. Pogledaj `GITHUB_PAGES.md`.

## Novo u v1.2

- popravljena desktop/sidebar navigacija i značajno dotjeran UI
- treća kategorija fotografija: **Gotov proizvod**
- fotografije u detaljima narudžbe odvojene na Kupac / Dizajn-3D / Gotov proizvod
- full-screen pregled fotografije
- **Obriši apsolutno sve podatke** sa dvije uzastopne potvrde
- realizovani profit prikazuje `—` dok nema nijedne završene + plaćene narudžbe u periodu
- Meta Ads Manager CSV import sa deduplikacijom
- automatsko kreiranje kampanja iz Meta CSV-a
- Meta spend / Paid orders / Paid revenue / Paid CAC / ROAS pregled za trenutni mjesec
- campaign performance tabela
- `.nojekyll`, PWA manifest i Service Worker podešeni za GitHub Pages

## Meta Ads

Direktan Marketing API sync nije urađen u ovoj potpuno lokalnoj verziji jer access token ne treba držati u frontend/PWA kodu. Umjesto toga Marketing ekran može direktno importovati CSV export iz Meta Ads Managera.

Za kasniji potpuno automatski sync preporuka je mali backend/serverless proxy koji sigurno čuva Meta credentials.
