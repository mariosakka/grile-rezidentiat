# Întreținerea site-ului

Site-ul este static: nu are server, bază de date, dependențe sau pas de compilare.

| Fișier | Rol |
|---|---|
| `index.html` | tot site-ul: aspect, antrenament, simulări, punctaj |
| `questions.js` | banca de grile, `const ALL=[...]`, câte o grilă pe rând |
| `tools/check.mjs` | verifică banca de grile |
| `.github/workflows/check.yml` | rulează verificarea la fiecare push și pull request |
| `.nojekyll` | îi spune lui GitHub Pages să servească fișierele neschimbate |

## Rulare locală

Deschide `index.html` cu dublu clic. Pentru verificare ai nevoie de Node.js:

```
node tools/check.mjs
```

## Formatul unei grile

```json
{"id":101,"type":"single","book":"...","chapter":"...","question":"...",
 "options":[{"key":"A","text":"..."}, "... până la E"],"answer":["C"],
 "explanation":"...","page":154,"sim":1}
```

- `id`: număr unic și **permanent**. Progresul utilizatorilor este legat de el: nu renumerota și nu refolosi numărul unei grile șterse.
- `type`: `single` (complement simplu) sau `multi` (complement multiplu).
- `book` și `chapter`: scrise identic cu cele existente, altfel apare un capitol nou în listă.
- `answer`: cheile corecte, în ordine alfabetică.
- `explanation`: 2–4 propoziții, fără referiri la literele variantelor, ca să rămână valabilă dacă le muți.
- `page`: pagina din carte pe care se bazează grila.
- `sim`: opțional, simularea din care face parte grila (1, 2 sau 3). Fără el, grila apare la antrenament și poate fi aleasă în simulările aleatorii.

## Corectarea unei grile

1. Caută în `questions.js` numărul grilei, de exemplu `"id":101,`.
2. Verifică în carte și în erată, apoi modifică rândul. Dacă muți variantele, actualizează și `answer`. Explicația trebuie să se potrivească cu răspunsul final.
3. Rulează `node tools/check.mjs` și încearcă grila în browser.

Progresul salvat nu se recalculează: cine a rezolvat deja grila vede rezultatul vechi la statistici până o reia.

## Adăugarea grilelor

Pune grilele noi lângă cele din același capitol, cu un `id` nefolosit, după [regulile pentru grile](REGULI-GRILE.md). Nu schimba `sim` la grilele existente: ai modifica simulările deja începute de utilizatori.

Formatul oficial al unei simulări este de 50 CS + 150 CM (maximum 950 de puncte). Site-ul calculează singur totalul din grilele existente.

Simularea aleatorie ia tiparul uneia dintre cele 3 simulări fixe (câte CS și CM din fiecare capitol) și trage la întâmplare alte grile din aceleași capitole. Variantele se amestecă, deci o explicație nu are voie să pomenească litere („varianta B”).

## Publicare

GitHub Pages publică automat ramura `main`, de obicei în câteva minute. Verifică apoi site-ul cu reîncărcare forțată (Ctrl+F5).

Dacă o versiune strică site-ul: `git revert <commit>`, apoi `git push`.

Verificarea automată doar semnalează problemele, nu oprește publicarea. Lucrează pe o ramură și așteaptă bifa verde înainte să o unești cu `main`.

## Nu schimba fără motiv

- Cheile `rezi-progres` și `rezi-simulare` din `index.html`: progresul utilizatorilor s-ar pierde.
- Culorile din CSS: schimbă-le doar prin variabilele din `:root` (tema luminoasă) și `[data-theme=dark]` (tema întunecată). O culoare scrisă direct într-o regulă strică una dintre teme.
- Funcția `points`: aplică punctajul oficial și are un exemplu de control care apare în consolă dacă nu mai corespunde.

## La o nouă bibliografie sau erată

1. Compară bibliografia nouă cu lista de capitole și cu paginile acoperite.
2. Aplică erata întâi, apoi verifică grilele afectate.
3. Șterge grilele din capitolele scoase și adaugă grile pentru cele noi.
4. Verifică dacă s-au schimbat numărul de grile, durata sau punctajul concursului.
