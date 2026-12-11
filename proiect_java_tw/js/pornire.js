// evenimentele si functia de mai jos controleaza partea vizibila de pe pagina
const butoaneNavigare = document.querySelectorAll(".nav-buton");

function arataSectiunea(idSectiune) {
  for (const buton of butoaneNavigare) {
    const idControlat = buton.getAttribute("aria-controls");
    const sectiune = document.getElementById(idControlat);
    const esteActiva = idControlat === idSectiune;

    sectiune.classList.toggle("ascuns", !esteActiva);
    buton.setAttribute("aria-pressed", esteActiva);
  }
}

for (const buton of butoaneNavigare) {
  buton.addEventListener("click", () => arataSectiunea(buton.getAttribute("aria-controls")));
}

// refacem afisarea pentru fiecare schimbare a unei cerinte de filtrare
cautare.addEventListener("input", actualizeazaProiectele);
selectLimbaj.addEventListener("change", actualizeazaProiectele);
selectOrdine.addEventListener("change", actualizeazaProiectele);

// introducem evenimente pentru adaugarea de studii si incarcarea proiectelor
formularStudii.addEventListener("submit", adaugaStudiu);
formularGitHub.addEventListener("submit", schimbaConturile);
butonReincearca.addEventListener("click", incarcaProiecte);

// se citeste localStorage cardurile studiilor salvate si se incarca
incarcaStudii();
