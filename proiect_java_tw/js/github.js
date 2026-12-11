// listele pornesc goale, conturile sunt citite dupa apasarea butonului submit din form
let conturiActive = [];
let proiecte = [];
const listaProiecte = document.getElementById("lista-proiecte");
const mesajProiecte = document.getElementById("mesaj-proiecte");
const formularGitHub = document.getElementById("formular-github");
const campConturi = document.getElementById("conturi-github");
const campuriGitHub = document.getElementById("campuri-github");
const profiluriGitHub = document.getElementById("profiluri-github");
const eroriGitHub = document.getElementById("erori-github");
const butonReincearca = document.getElementById("reincearca");

// citim din form numele conturilor, separate de virgula, verificam sa nu se repete si le adaugam in conturiActive
function schimbaConturile(eveniment) {
  eveniment.preventDefault();
  const conturiNoi = [];
  const numeIntroduse = campConturi.value.split(",");

  for (const nume of numeIntroduse) {
    const cont = nume.trim().replace(/^@/, "").toLowerCase();
    if (cont && !conturiNoi.includes(cont)) {
      conturiNoi.push(cont);
    }
  }

  if (conturiNoi.length === 0) {
    eroriGitHub.textContent = "Scrie cel putin un nume de utilizator GitHub.";
    return;
  }

  conturiActive = conturiNoi;
  incarcaProiecte();
}

// pentru un utilizator din lista conturiActive preluam toate proiectele sale
async function citesteRepoCont(utilizator) {
  const repoCont = [];
  const adresa = `https://api.github.com/users/${encodeURIComponent(utilizator)}/repos`;
  let pagina = 1;
  let maiSuntPagini;

  try {
    do {
      const raspuns = await fetch(`${adresa}?per_page=100&page=${pagina}`);

      // printre raspunsuri pot exista si raspunsuri de eroare care trebuie verificate
      if (!raspuns.ok) {
        if (raspuns.status === 404) {
          throw new Error("Contul nu a fost gasit.");
        }
        if (raspuns.status === 403 || raspuns.status === 429) {
          throw new Error("GitHub a refuzat cererea. Incearca din nou mai tarziu.");
        }
        throw new Error(`GitHub nu a putut trimite proiectele (HTTP ${raspuns.status}).`);
      }

      const proiectePagina = await raspuns.json();
      // verificam forma datelor sa fie sub forma de lista
      if (!Array.isArray(proiectePagina)) {
        throw new Error("Raspunsul GitHub nu contine o lista de proiecte.");
      }
      for (const proiect of proiectePagina) {
        repoCont.push(proiect);
      }

      // verificam daca mai exista pagini de citit
      const antetLink = raspuns.headers.get("Link") || "";
      maiSuntPagini = antetLink.includes('rel="next"');
      pagina++;
    } while (maiSuntPagini);
  } catch (eroare) {
    if (eroare instanceof TypeError || eroare instanceof SyntaxError) {
      throw new Error("Nu am putut citi proiectele. Verifica internetul si incearca din nou.");
    }
    throw eroare;
  }

  return repoCont;
}

// Reunim repo-urile si afisam separat erorile conturilor.
async function incarcaProiecte() {
  campuriGitHub.disabled = true;
  butonReincearca.disabled = true;
  butonReincearca.classList.add("ascuns");
  filtreProiecte.disabled = true;
  proiecte = [];
  listaProiecte.textContent = "";
  eroriGitHub.textContent = "";
  mesajProiecte.textContent = "Se incarca proiectele...";
  campConturi.value = conturiActive.join(", ");
  afiseazaProfilurile();

  try {
    const erori = [];
    for (const cont of conturiActive) {
      try {
        const repoCont = await citesteRepoCont(cont);
        for (const repo of repoCont) {
          proiecte.push(repo);
        }
      } catch (eroare) {
        // daca un cont esueaza, putem afisa in continuare datele celorlalte
        erori.push(`@${cont}: ${eroare.message}`);
      }
    }

    completeazaLimbajele();
    actualizeazaProiectele();
    filtreProiecte.disabled = proiecte.length === 0;
    eroriGitHub.textContent = erori.join(" ");
    butonReincearca.classList.toggle("ascuns", erori.length === 0);
  } finally {
    // impiedicam doua incarcari simultane de form pentru lista de utilizatori
    campuriGitHub.disabled = false;
    butonReincearca.disabled = false;
  }
}

// afisam profilurile active in antet
function afiseazaProfilurile() {
  profiluriGitHub.textContent = "";
  for (const cont of conturiActive) {
    const link = document.createElement("a");
    link.href = `https://github.com/${encodeURIComponent(cont)}`;
    link.textContent = `@${cont}`;
    profiluriGitHub.append(link, " ");
  }
}

// construim card-ul unui proiect care va fi afisat pe pagina
function creeazaCardProiect(proiect) {
  const card = document.createElement("article");
  card.className = "card card-proiect";

  const randTitlu = document.createElement("div");
  randTitlu.className = "rand-titlu";
  const titlu = document.createElement("h2");
  const link = document.createElement("a");
  link.href = proiect.html_url;
  link.textContent = proiect.name;
  titlu.append(link);

  const stele = document.createElement("span");
  stele.className = "stele";
  if (proiect.stargazers_count === 1) {
    stele.textContent = "1 stea";
  } else {
    stele.textContent = `${proiect.stargazers_count} stele`;
  }
  randTitlu.append(titlu, stele);

  // textContent afiseaza descrierea ca text simplu
  const descriere = document.createElement("p");
  descriere.className = "descriere-proiect";
  descriere.textContent = proiect.description || "Descrierea nu este completata pe GitHub.";

  const detalii = document.createElement("div");
  detalii.className = "detalii-proiect";
  const limbaj = document.createElement("span");
  limbaj.className = "eticheta-limbaj";
  limbaj.textContent = proiect.language || "Limbaj nespecificat";

  // afisam si numele proprietarului si link catre contul sau
  const proprietar = document.createElement("a");
  proprietar.href = proiect.owner.html_url;
  proprietar.textContent = `@${proiect.owner.login}`;

  const data = document.createElement("time");
  data.dateTime = proiect.created_at;
  data.textContent = new Date(proiect.created_at).toLocaleDateString("ro-RO", { timeZone: "UTC" });
  detalii.append(proprietar, limbaj, data);

  card.append(randTitlu, descriere, detalii);
  return card;
}

// actualizare si afisarea proiectelor dupa fiecare cerinta de filtru
function afiseazaProiectele(rezultate) {
  listaProiecte.textContent = "";
  for (const proiect of rezultate) {
    listaProiecte.append(creeazaCardProiect(proiect));
  }

  if (proiecte.length === 0) {
    mesajProiecte.textContent = "Nu sunt proiecte publice de afisat.";
  } else if (rezultate.length === 0) {
    mesajProiecte.textContent = "Niciun proiect nu se potriveste cu filtrele alese.";
  } else if (rezultate.length === 1) {
    mesajProiecte.textContent = "1 proiect afisat";
  } else {
    mesajProiecte.textContent = `${rezultate.length} proiecte afisate`;
  }
}
