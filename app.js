const $ = selector => document.querySelector(selector);
const jours = etapes.flatMap(etape => etape.jours);
const trajets = jours.filter(jour => jour.trajet);
const km = trajets.reduce((somme, jour) => somme + jour.km, 0);
const numero = jour => jours.indexOf(jour) + 1;
const icone = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const duree = minutes => {
  if (minutes < 60) return `${minutes} min`;
  const reste = minutes % 60;
  return `${Math.floor(minutes / 60)} h${reste ? ` ${String(reste).padStart(2, "0")}` : ""}`;
};

function adresse(lieu) {
  return `${lieu === aeroport ? "Aeroporto di Bari Karol Wojtyła" : lieu}, Puglia, Italia`;
}

function lienLieu(lieu) {
  return `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adresse(lieu))}">${lieu}</a>`;
}

$("#distance").textContent = `≈ ${km} km`;
$("#km").textContent = `${km} km`;
$("#temps").textContent = duree(trajets.reduce((somme, jour) => somme + jour.minutes, 0));
$("#trajets tbody").innerHTML = trajets.map(jour => {
  const lieux = jour.trajet.map(adresse);
  const params = new URLSearchParams({
    api: 1, origin: lieux[0], destination: lieux.at(-1), travelmode: "driving",
  });
  if (lieux.length > 2) params.set("waypoints", lieux.slice(1, -1).join("|"));
  return `<tr>
    <th scope="row">J${numero(jour)}</th>
    <td>${lienLieu(jour.trajet[0])}</td>
    <td>${jour.trajet.slice(1).map(lienLieu).join(" → ")}</td>
    <td>${jour.km} km</td><td>${duree(jour.minutes)}</td>
    <td><a href="https://www.google.com/maps/dir/?${params}" aria-label="Itinéraire du jour ${numero(jour)}">Itinéraire</a></td>
  </tr>`;
}).join("");

const adultes = 4;
const nuits = jours.length - 1;
const depenses = [
  ["Vols aller-retour vers Bari", adultes, "billets", 220],
  ["Hébergement pour quatre, ménage inclus", nuits, "nuits", 160],
  ["Taxes de séjour", adultes * nuits, "nuitées individuelles", 3],
  ["Repas et courses", adultes * jours.length, "journées individuelles", 35],
  ["Location assurée, du jour 3 au jour 14", jours.length - 2, "jours", 55],
  ["Essence à 7 L/100 km", Math.ceil(km * 0.07), "L", 1.90],
  ["Train aéroport, bus et parkings", 1, "forfait", 160],
  ["Visites et sortie en bateau", adultes, "adultes", 100],
  ["Imprévus", 1, "réserve", 350],
];
const euros = prix => prix.toLocaleString("fr-FR", {
  style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
});
let total = 0;
$("#budget tbody").innerHTML = depenses.map(([poste, quantite, unite, prix]) => {
  const montant = quantite * prix;
  total += montant;
  return `<tr><th scope="row">${poste}</th><td>${quantite} ${unite} × ${euros(prix)}</td><td>${euros(montant)}</td></tr>`;
}).join("");
$("#total").textContent = euros(total);
$("#moyenne").textContent = euros(total / adultes);

const menu = $("#menu");
function ouvrirMenu(ouvert) {
  menu.setAttribute("aria-expanded", ouvert);
  $("nav").classList.toggle("open", ouvert);
}
document.addEventListener("click", event => {
  ouvrirMenu(menu.contains(event.target) && menu.getAttribute("aria-expanded") === "false");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") ouvrirMenu(false);
});
const liens = Array.from(document.querySelectorAll("nav a"));
function sectionActive() {
  const fin = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const actif = fin ? liens.at(-1) : liens.findLast(lien => $(lien.hash).getBoundingClientRect().top < 110);
  for (const lien of liens) {
    if (lien === actif) lien.setAttribute("aria-current", "location");
    else lien.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", sectionActive, { passive: true });
sectionActive();

const vues = document.querySelectorAll(".switch button");
vues.forEach((bouton, index) => {
  bouton.onclick = () => {
    $("#etapes").classList.toggle("liste", index === 1);
    vues.forEach(vue => vue.setAttribute("aria-pressed", vue === bouton));
  };
});

const points = [[169, 44], [274, 100], [245, 166], [486, 250], [548, 301], [455, 327]];
etapes.forEach((etape, i) => {
  const periode = `Jours ${numero(etape.jours[0])} à ${numero(etape.jours.at(-1))}`;
  const fiche = document.createElement("button");
  fiche.className = "card";
  fiche.innerHTML = `
    <span class="art"><img src="images/${etape.image}.svg" alt=""><span>${periode}</span></span>
    <span class="description"><strong>${etape.titre}</strong><span>${icone("lieu")}${etape.region}</span></span>
    ${icone("fleche")}`;
  $("#etapes").append(fiche);

  const point = document.createElement("button");
  point.textContent = i + 1;
  point.setAttribute("aria-label", `Étape ${i + 1} : ${etape.titre}`);
  point.title = etape.titre;
  point.style.left = `${points[i][0] / 640 * 100}%`;
  point.style.top = `${points[i][1] / 420 * 100}%`;
  $(".map").append(point);

  const ligne = document.createElement("li");
  ligne.innerHTML = `<button><span>${i + 1}</span>${etape.titre}${icone("fleche")}</button>`;
  $("#lieux").append(ligne);
  fiche.onclick = point.onclick = ligne.firstElementChild.onclick = () => afficherEtape(i);
});

function programme(jour) {
  const etape = etapes.find(etape => etape.jours.includes(jour));
  const article = document.createElement("article");
  article.innerHTML = `
    <p class="kicker">Jour ${numero(jour)}</p>
    <h3>${jour.titre}</h3>
    ${jour.trajet ? `<p class="drive">${icone("auto")}${jour.trajet.join(" → ")} · ${jour.km} km · ≈ ${duree(jour.minutes)}</p>` : ""}
    <p>${jour.programme}</p>
    <p class="stay">${icone("lit")}${numero(jour) === jours.length ? "Vol retour · Pas de nuit sur place" : etape.logement}</p>`;
  return article;
}

document.querySelectorAll("dialog").forEach(dialogue => {
  dialogue.querySelector(".close").onclick = () => dialogue.close();
});

function afficherEtape(i) {
  const etape = etapes[i];
  const contenu = $("#programme");
  contenu.innerHTML = `<p class="kicker">Étape ${i + 1} / ${etapes.length}</p><h2 id="titre-etape">${etape.titre}</h2>`;
  for (const jour of etape.jours) {
    const article = programme(jour);
    const ecrire = document.createElement("button");
    ecrire.className = "write";
    ecrire.innerHTML = `${icone("livre")}Écrire dans mon carnet`;
    ecrire.onclick = () => ouvrirCarnet(jours.indexOf(jour));
    article.append(ecrire);
    contenu.append(article);
  }
  const fin = i === etapes.length - 1;
  $("#avant").disabled = i === 0;
  $("#avant").onclick = () => afficherEtape(i - 1);
  $("#apres").textContent = fin ? "Terminer" : "Étape suivante";
  $("#apres").onclick = () => fin ? $("#etape").close() : afficherEtape(i + 1);
  $("#etape").showModal();
  $("#etape .close").focus();
  $("#etape").scrollTop = 0;
}

const selecteur = $("#jour");
const note = $("#note");
const statut = $("#statut");
const cle = index => `pouilles-14j-jour-${index + 1}`;
const avertissement = "Sauvegarde indisponible. Imprimez le carnet avant de quitter cette page pour conserver vos notes.";
const notes = jours.map((jour, index) => {
  selecteur.add(new Option(`Jour ${index + 1} — ${jour.titre}`, index));
  try {
    return localStorage.getItem(cle(index)) || "";
  } catch {
    statut.textContent = avertissement;
    return "";
  }
});

function afficherJour() {
  const index = selecteur.selectedIndex;
  $("#recap").replaceChildren(programme(jours[index]));
  note.value = notes[index];
  if (statut.textContent !== avertissement) statut.textContent = "Sauvegarde automatique dans ce navigateur uniquement.";
}
function ouvrirCarnet(index) {
  selecteur.selectedIndex = index;
  afficherJour();
  $("#carnet").showModal();
  $("#carnet").scrollTop = 0;
}
$("#ouvrir").onclick = () => ouvrirCarnet(selecteur.selectedIndex);
selecteur.onchange = afficherJour;
note.oninput = () => {
  const index = selecteur.selectedIndex;
  notes[index] = note.value;
  try {
    if (note.value) localStorage.setItem(cle(index), note.value);
    else localStorage.removeItem(cle(index));
    if (statut.textContent !== avertissement) statut.textContent = "Notes enregistrées dans ce navigateur uniquement.";
  } catch {
    statut.textContent = avertissement;
  }
};

$("#imprimer").onclick = () => window.print();
window.addEventListener("beforeprint", () => {
  $("#papier div").replaceChildren(...jours.map((jour, i) => {
    const article = programme(jour);
    if ($("#carnet").open && notes[i]) {
      const souvenir = document.createElement("p");
      souvenir.className = "souvenir";
      souvenir.textContent = notes[i];
      article.append(souvenir);
    }
    return article;
  }));
});
window.addEventListener("afterprint", () => $("#papier div").replaceChildren());
