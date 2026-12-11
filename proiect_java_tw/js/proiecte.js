// Controalele folosite pentru filtrarea listei de proiecte.
const filtreProiecte = document.getElementById("filtre-proiecte");
const cautare = document.getElementById("cautare");
const selectLimbaj = document.getElementById("limbaj");
const selectOrdine = document.getElementById("ordine");

// Fiecare limbaj apare o singura data in lista de optiuni.
function completeazaLimbajele() {
  const limbaje = [];
  for (const proiect of proiecte) {
    if (proiect.language && !limbaje.includes(proiect.language)) {
      limbaje.push(proiect.language);
    }
  }

  // In HTML exista deja prima optiune: "Toate limbajele".
  selectLimbaj.length = 1;
  for (const limbaj of limbaje.sort()) {
    const optiune = document.createElement("option");
    optiune.value = limbaj;
    optiune.textContent = limbaj;
    selectLimbaj.append(optiune);
  }
}

// Filtram lista originala, sortam rezultatele si refacem cardurile.
function actualizeazaProiectele() {
  const textCautat = cautare.value.trim().toLowerCase();
  const limbajAles = selectLimbaj.value;
  const rezultate = proiecte.filter((proiect) => {
    const numePotrivit = proiect.name.toLowerCase().includes(textCautat);
    const limbajPotrivit = limbajAles === "" || proiect.language === limbajAles;
    return numePotrivit && limbajPotrivit;
  });

  // filter creeaza un array nou, deci sort schimba numai ordinea rezultatelor.
  rezultate.sort((primul, alDoilea) => {
    const diferenta = Date.parse(primul.created_at) - Date.parse(alDoilea.created_at);
    if (selectOrdine.value === "vechi") {
      return diferenta;
    }
    return -diferenta;
  });

  afiseazaProiectele(rezultate);
}

