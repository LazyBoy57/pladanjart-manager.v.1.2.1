# PladanjArt Manager — test checklist

## Prvi start
- Otvori app preko lokalnog HTTP servera, ne preko file://.
- Provjeri Dashboard na telefonu i desktopu.
- Prebaci System / Light / Dark mode.
- Isključi internet nakon prvog učitavanja i refreshaj app.

## Settings / proizvodi
- Promijeni cijenu velikog pladnja i napravi novu narudžbu.
- Promijeni material cost i overhead.
- Dodaj novi proizvod i deaktiviraj ga.
- Promijeni EUR/BAM kurs i provjeri Marketing preview.

## Narudžbe
- Kreiraj narudžbu sa jednim proizvodom.
- Kreiraj narudžbu sa quantity > 1.
- Dodaj dva različita proizvoda u istu narudžbu.
- Edituj kupca, cijenu, dizajn i rok.
- Provjeri automatski Order ID.
- Dupliraj narudžbu.
- Premjesti u Otpad, Restore, zatim testiraj permanent delete na demo podatku.
- Search po ID-u, imenu, telefonu, gradu, registraciji i tekstu.

## Fotografije
- Dodaj veliku iPhone fotografiju od kupca.
- Dodaj Design/Preview.
- Dodaj Gotov proizvod.
- Refreshaj i provjeri da slike ostaju.
- Obriši jednu fotografiju.

## Workflow / Queue
- Prođi Nova → Dizajn → Spremno za CNC → Na CNC-u → Završna obrada → Spakovano.
- Provjeri Queue grupisanje.
- Stavi due date u prošlost i provjeri KASNI badge.
- Testiraj Hitno i Visoki prioritet.

## Pošiljaoci / shipment limits
- Dodaj najmanje 3 pošiljaoca.
- Svakom postavi različit mjesečni limit.
- Označi Spakovanu narudžbu kao Poslano.
- Provjeri da modal NE bira sender automatski.
- Provjeri used / limit / remaining prije slanja.
- Testiraj 80%, 90% i 100%+ warning.
- Na 100%+ klikni potvrdu i provjeri da app traži drugi klik "IPAK EVIDENTIRAJ".
- Edituj shipment sa jednog sendera na drugog i provjeri totals na obje sender stranice.
- Promijeni shipment value i provjeri totals.
- Promijeni limit od budućeg mjeseca i provjeri da historijski mjesec zadržava stari limit.
- Deaktiviraj sendera i provjeri da nestaje iz shipping izbora ali ostaje u historiji.
- Označi shipment vraćenim; testiraj obje return policy opcije u Settings.

## Calendar
- Klikni dan sa narudžbom.
- Provjeri Naručeno / Poslano / Preuzeto.
- Kod Poslano provjeri sender i vrijednost.
- Provjeri daily sender breakdown.

## Marketing / Finance / Analytics
- Dodaj 8 EUR Meta troška i provjeri BAM conversion.
- Dodaj kampanju i poveži je sa narudžbom.
- Provjeri Revenue, Projected Revenue, Profit, CAC, Paid CAC, AOV.
- Provjeri grafikone: dani, prihod, weekday average, sender, veličina, source, država, status.
- Provjeri Najbolji dan.

## Backup / Restore
- Napravi Full Backup sa fotografijama.
- Dodaj par novih narudžbi.
- Restore backup i potvrdi da se staro stanje vratilo.
- Export orders.csv.
- Export shipments.csv.
- Provjeri backup reminder nakon demo testova.

## Performance / demo
- Generiši 100 demo narudžbi.
- Testiraj search, Queue, Calendar i Analytics.
- Ukloni demo podatke i potvrdi da stvarni ostaju.

## Edge cases
- Decembar → januar za sender totals i calendar.
- Februar u leap year-u.
- Prazan due date.
- Cijena 0 je dozvoljena, negativna nije.
- Quantity minimalno 1.
- Telefon sa +387 i razmacima.
- Refresh tokom normalnog korištenja.
- Zatvori PWA i ponovo je otvori.

## v1.1 — obavezni testovi nakon updatea

- [ ] Nova narudžba: skrolaj do dna i kreiraj je pomoću donjeg sticky dugmeta bez vraćanja na vrh.
- [ ] Statusi: Nova → ... → Poslano → Preuzeto / Završeno. Na završnom statusu ne smije postojati Sljedeći status.
- [ ] Vraćeno ne smije biti dio Sljedeći status toka.
- [ ] Na Preuzeto / Završeno klikni Prethodni status: narudžba se vraća na Poslano, a shipment više nije Preuzeto.
- [ ] Na Poslano klikni Prethodni status i potvrdi korekciju: status ide na Spakovano, shipment ostaje kao Poništeno i ne ulazi u sender limit.
- [ ] Pošalji narudžbu i unesi BH Pošta tracking broj. Na detaljima narudžbe provjeri Kopiraj broj i Prati na BH Pošta.
- [ ] Pošalji bez tracking broja, zatim Uredi pošiljku i dodaj tracking naknadno.
- [ ] Analitika: Procijenjeni profit mora koristiti projektovane relevantne narudžbe minus marketing.
- [ ] Analitika: Realizovani profit mora ostati odvojen i koristiti samo završeno + plaćeno minus marketing.
- [ ] Generiši 100 demo narudžbi i provjeri da Procijenjeni profit više ne ostaje samo na -Marketing.
- [ ] Uklanjanje demo narudžbi ne smije brisati stvarne Marketing unose.
