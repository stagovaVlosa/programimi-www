# Programimi në WWW · Prova 3 · Grupi-3-C

**Menaxhimi i shpenzimeve** · Individualisht · 40 minuta · 6 pikë

Nxirr ZIP-in dhe hap folderin me package.json në VS Code. Para matjes së kohës ekzekuto npm ci dhe npm run dev. Hap adresën që shfaq Vite. Puno te src/logic.js dhe src/App.jsx. Mos ndrysho src/data.js. HTML dhe CSS janë gati.

## Detyra

Studenti ka një kufi shpenzimesh prej 20 €. Krahaso me këtë kufi vetëm shpenzimet që duken në ekran. Lista dhe opsionet e menysë janë gati.

1. Te selectExpenses(items, category) përdor filter. Për “Të gjitha” kthe të gjitha shpenzimet. Për çdo zgjedhje tjetër kthe vetëm përputhjet e sakta të item.category. Ruaj rendin dhe listën origjinale.
2. Te sumExpenses(shown) mblidh item.amount të rreshtave të zgjedhur. Kthe numër, edhe për listën bosh (0). Lejohet cikli for...of.
3. Te isOver(total, budget) kthe true vetëm kur totali është më i madh se buxheti. Barazia është brenda buxhetit.
4. Në App lidhe select me useState, value dhe onChange. Fillo me “Të gjitha”. Pas çdo zgjedhjeje përdor funksionet e mësipërme. Shfaq totalin në euro dhe “Buxheti u tejkalua” ose “Brenda buxhetit”. Për kategorinë bosh shfaq edhe “Nuk ka shpenzime”.
5. Me map dhe key={item.id} krijo një Card për çdo shpenzim të filtruar. Kalo item si prop dhe shfaq titullin, kategorinë dhe shumën në euro.

Ndihmë për sintaksën. Me for (const x of lista) përshkon elementet. Me shuma += vlera shton një vlerë te shuma aktuale. Një select i kontrolluar përdor të njëjtat value dhe onChange si input-i.

## Vetëkontroll

| Zgjedhja | Kartelat | Totali | Gjendja |
|---|---:|---:|---|
| Të gjitha | 5 | 60 € | Buxheti u tejkalua |
| Ushqim | 2 | 25 € | Buxheti u tejkalua |
| Transport | 2 | 15 € | Brenda buxhetit |
| Studime | 1 | 20 € | Brenda buxhetit |
| Argëtim | 0 | 0 € | Brenda buxhetit dhe Nuk ka shpenzime |
| Rikthe Të gjitha | 5 | 60 € | Buxheti u tejkalua |

## Pikët

Çdo kriter vlen 0 ose 0.5 pikë.

### JavaScript (4 pikë)

1. Zgjedhja Të gjitha përfshin çdo rresht.
2. Filtron vetëm kategorinë e saktë.
3. Përdor filter pa ndryshuar rendin ose burimin.
4. Mbledh vlerat numerike të disa rreshtave.
5. Përdor vetëm listën e dukshme për totalin.
6. Lista bosh jep total numerik 0.
7. Krahason me buxhetin e dhënë për vlera mbi dhe nën të.
8. Barazia nuk e tejkalon buxhetin.

### React (2 pikë)

1. Select i kontrolluar me Të gjitha në fillim.
2. Card merr item dhe shfaq tri vlerat.
3. map dhe key sipas id për rreshtat e dukshëm.
4. Totali, statusi dhe mesazhi për listën bosh shfaqen kur duhet.

## Dorëzimi

Bëj commit dhe push të projektit te Vleresime/Prova3/ pa node_modules dhe dist. Dorëzo në Classroom lidhjet e folderit dhe të commit-it përfundimtar.

