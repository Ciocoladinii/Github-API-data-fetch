# Portofoliu interactiv

Portofoliu realizat cu HTML, CSS si JavaScript. Pagina are doua sectiuni: proiecte publice de pe GitHub si studii sau experiente adaugate din formular.

## Pornire

Proiectul poate fi servit local cu Node.js si `serve`. Din folderul proiectului se ruleaza:

```bash
npx --yes serve . --listen tcp://127.0.0.1:5500
```

Pe Windows, in PowerShell, comanda este:

```powershell
npx.cmd --yes serve . --listen tcp://127.0.0.1:5500
```

Pagina se deschide la `http://127.0.0.1:5500`. Serverul se opreste cu `Ctrl+C`. Pentru incarcarea proiectelor este necesara o conexiune la internet, deoarece datele sunt citite din GitHub API.

## Proiecte

In formularul din sectiunea Proiecte se scriu unul sau mai multe nume de utilizator GitHub, separate prin virgula. Butonul **Incarca proiectele** porneste citirea repo-urilor publice. Lista nu se incarca automat la deschiderea paginii.

Numele introduse sunt curatate de spatii, de un eventual `@` la inceput si de duplicate. Pentru fiecare cont, aplicatia citeste paginile de rezultate din GitHub API si aduna repo-urile intr-o singura lista. Daca un cont nu poate fi citit, eroarea lui apare in pagina; repo-urile conturilor citite cu succes raman disponibile. Butonul **Incearca din nou** repeta incarcarea pentru lista de conturi activa.

Fiecare card afiseaza numele si linkul repo-ului, numarul de stele, descrierea, proprietarul, limbajul si data crearii. Dupa incarcare, lista poate fi filtrata dupa nume si limbaj. Limbajele din meniu sunt luate din repo-urile primite. Rezultatele pot fi ordonate de la cele mai noi sau de la cele mai vechi, dupa data crearii.

## Studii si experienta

Formularul cere institutia, perioada si descrierea. O inregistrare noua este adaugata in lista numai dupa ce salvarea in `localStorage` reuseste. Fiecare card are un buton **Sterge**. Stergerea este salvata inainte ca acel card sa fie eliminat din pagina.

La deschiderea paginii, inregistrarile salvate sunt citite si afisate automat. Datele raman in acelasi browser pentru aceeasi adresa si acelasi port. Daca stocarea nu poate fi citita, formularul este dezactivat si apare un mesaj de eroare, pentru a evita suprascrierea datelor existente.

## Fisiere

| Fisier | Rol |
| --- | --- |
| `index.html` | Structura paginii, formularele, filtrele si zonele in care apar cardurile si mesajele. |
| `stil.css` | Aspectul paginii si clasa `ascuns`, folosita pentru schimbarea sectiunilor. |
| `js/github.js` | Citirea conturilor si a repo-urilor din GitHub API, tratarea erorilor si construirea cardurilor de proiect. |
| `js/proiecte.js` | Optiunile de limbaj, filtrarea si sortarea proiectelor. |
| `js/studii.js` | Citirea, salvarea, afisarea, adaugarea si stergerea studiilor din `localStorage`. |
| `js/pornire.js` | Evenimentele pentru navigare, formulare si filtre; porneste incarcarea studiilor salvate. |

Scripturile sunt incarcate cu `defer`, in ordinea din `index.html`. Astfel, elementele HTML exista deja cand sunt cautate prin `getElementById`, iar functiile definite in primele fisiere sunt disponibile in `pornire.js`.

## Fluxul aplicatiei

1. La deschiderea paginii este afisata sectiunea Proiecte, iar studiile salvate sunt citite din browser.
2. Trimiterea formularului GitHub porneste cererile catre API. Dupa raspuns, se completeaza lista limbajelor si se afiseaza cardurile.
3. Schimbarea cautarii, a limbajului sau a ordinii recalculeaza lista afisata fara reincarcarea paginii.
4. Butoanele de navigare arata una dintre cele doua sectiuni prin adaugarea sau eliminarea clasei `ascuns`.
5. Adaugarea si stergerea unui studiu actualizeaza `localStorage` si apoi lista din pagina.
