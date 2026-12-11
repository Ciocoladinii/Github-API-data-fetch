// Lista studiilor si elementele formularului.
let studii = [];
const cheieStudii = "proiect_java_tw_studii";
const formularStudii = document.getElementById("formular-studii");
const campInstitutie = document.getElementById("institutie");
const campPerioada = document.getElementById("perioada");
const campDescriere = document.getElementById("descriere");
const listaStudii = document.getElementById("lista-studii");
const istoricGol = document.getElementById("istoric-gol");
const mesajStudii = document.getElementById("mesaj-studii");

// Citim textul salvat si refacem lista cu JSON.parse.
function incarcaStudii() {
  try {
    const textSalvat = localStorage.getItem(cheieStudii);
    if (textSalvat !== null) {
      const dateSalvate = JSON.parse(textSalvat);
      if (!Array.isArray(dateSalvate)) {
        throw new Error("Datele salvate nu formeaza o lista.");
      }
      studii = dateSalvate;
    }
    afiseazaStudii();
  } catch {
    // Oprim adaugarea ca sa nu suprascriem date pe care browserul nu le poate citi.
    document.getElementById("campuri-studii").disabled = true;
    istoricGol.classList.add("ascuns");
    arataMesajStudii("Nu am putut citi datele din browser. Verifica stocarea locala si reincarca pagina.", true);
  }
}

// Actualizam lista din memorie dupa ce salvarea reuseste.
function salveazaStudii(listaNoua) {
  localStorage.setItem(cheieStudii, JSON.stringify(listaNoua));
  studii = listaNoua;
}

// Citim campurile si adaugam o inregistrare.
function adaugaStudiu(eveniment) {
  eveniment.preventDefault();

  const inregistrare = {
    institutie: campInstitutie.value.trim(),
    perioada: campPerioada.value.trim(),
    descriere: campDescriere.value.trim()
  };

  // required opreste campurile goale. Verificarea de aici prinde si campurile cu spatii.
  if (!inregistrare.institutie || !inregistrare.perioada || !inregistrare.descriere) {
    arataMesajStudii("Completeaza toate cele trei campuri.", true);
    return;
  }

  // Lucram cu o copie pana stim ca salvarea a reusit.
  const listaNoua = studii.slice();
  listaNoua.push(inregistrare);
  try {
    salveazaStudii(listaNoua);
  } catch {
    arataMesajStudii("Browserul nu a putut salva inregistrarea. Datele din formular au ramas aici.", true);
    return;
  }

  afiseazaStudii();
  formularStudii.reset();
  arataMesajStudii("Inregistrare adaugata.", false);
  campInstitutie.focus();
}

// Construim cardul si legam butonul de inregistrarea lui.
function creeazaCardStudiu(inregistrare) {
  const card = document.createElement("article");
  card.className = "card card-studiu";

  const perioada = document.createElement("p");
  perioada.className = "perioada";
  perioada.textContent = inregistrare.perioada;

  const titlu = document.createElement("h3");
  titlu.textContent = inregistrare.institutie;

  const descriere = document.createElement("p");
  descriere.textContent = inregistrare.descriere;

  const butonSterge = document.createElement("button");
  butonSterge.type = "button";
  butonSterge.textContent = "Sterge";
  butonSterge.setAttribute("aria-label", `Sterge inregistrarea pentru ${inregistrare.institutie}`);
  butonSterge.addEventListener("click", () => stergeStudiu(inregistrare, card));

  card.append(perioada, titlu, descriere, butonSterge);
  return card;
}

// Refacem lista de carduri.
function afiseazaStudii() {
  listaStudii.textContent = "";
  for (const inregistrare of studii) {
    listaStudii.append(creeazaCardStudiu(inregistrare));
  }
  istoricGol.classList.toggle("ascuns", studii.length > 0);
}

// Salvam lista fara obiectul ales, apoi eliminam cardul.
function stergeStudiu(inregistrare, card) {
  const listaNoua = studii.filter((studiu) => studiu !== inregistrare);
  try {
    // Daca salvarea esueaza, pastram inregistrarea in memorie si in pagina.
    salveazaStudii(listaNoua);
  } catch {
    arataMesajStudii("Nu am putut salva stergerea. Incearca din nou.", true);
    return;
  }

  card.remove();
  istoricGol.classList.toggle("ascuns", studii.length > 0);
  arataMesajStudii("Inregistrare stearsa.", false);
  campInstitutie.focus();
}

// Afisam mesajul langa formular.
function arataMesajStudii(text, esteEroare) {
  mesajStudii.textContent = text;
  mesajStudii.classList.toggle("eroare", esteEroare);
}
