/* ==========================================================
   script.js : menu commun à toutes les pages + animations
   Pour changer un nom ou une rubrique, modifier uniquement
   la partie RÉGLAGES : tout le site est mis à jour.
   ========================================================== */

/* RÉGLAGES ------------------------------------------------- */

const NOM = "Yacin Bourzam";
const PIED = "BUT Réseaux & Télécommunications<br>Université Bourgogne Europe";

const RUBRIQUES = [
  { titre: "Accueil", page: "index.html" },
  { titre: "CV", page: "pages/cv.html" },
  { titre: "Lettre de motivation", page: "pages/lettre.html" },
  // Page pas encore disponible : retirer les // pour la remettre dans le menu
  // { titre: "Recherche de stage", page: "pages/recherche.html" },
  {
    titre: "Portfolio",
    page: "pages/portfolio.html",
    sousMenu: [
      { titre: "1. Présentation", page: "pages/fiche1.html" },
      { titre: "2. Administrer", page: "pages/fiche2.html" },
      { titre: "3. Connecter", page: "pages/fiche3.html" },
      { titre: "4. Programmer", page: "pages/fiche4.html" },
    ],
  },
];

// Raccourcis utilisés dans tout le fichier
const un = (selecteur) => document.querySelector(selecteur);
const tous = (selecteur) => [...document.querySelectorAll(selecteur)];
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;


/* LE MUR, LE CHAT ET L'HORLOGE ----------------------------------------- */

const MUR = `
  <div class="mur" aria-hidden="true">
    <div class="mur__lampe"></div>
    <div class="mur__reflet">
      <svg viewBox="0 0 600 540" preserveAspectRatio="none">
        <g fill="#cbbcff">
          <rect width="285" height="255"/><rect x="315" width="285" height="255"/>
          <rect y="285" width="285" height="255"/><rect x="315" y="285" width="285" height="255"/>
        </g>
        <g class="ombre" fill="none" stroke="#14101d" stroke-width="12">
          <path d="M470 560C450 430 480 330 420 210M470 560C480 440 540 380 560 300M470 560C440 470 380 430 330 400"/>
          <g fill="#14101d" stroke="none">
            <ellipse cx="412" cy="190" rx="24" ry="62" transform="rotate(-24 412 190)"/>
            <ellipse cx="486" cy="290" rx="22" ry="58" transform="rotate(38 486 290)"/>
            <ellipse cx="568" cy="276" rx="20" ry="54" transform="rotate(24 568 276)"/>
            <ellipse cx="402" cy="342" rx="22" ry="60" transform="rotate(-58 402 342)"/>
            <ellipse cx="316" cy="392" rx="20" ry="52" transform="rotate(-70 316 392)"/>
          </g>
        </g>
      </svg>
    </div>
  </div>`;

const CHAT = `
  <svg class="menu__chat chat" viewBox="0 0 124 64" aria-hidden="true">
    <path class="queue" d="M22 57C2 60 0 42 14 42" fill="none" stroke="#5d4a82" stroke-width="8" stroke-linecap="round"/>
    <g class="corps">
      <path d="M14 62C2 46 16 22 50 22C84 22 104 40 104 62Z" fill="#6b5695"/>
      <path d="M34 25l5 12M46 22l4 12M58 22l2 11" stroke="#54417c" stroke-width="4" stroke-linecap="round"/>
      <path d="M76 34L77 13L90 24Q94 23 98 24L111 13L112 34C114 50 106 59 94 59C82 59 74 50 76 34Z" fill="#7c66a8"/>
      <path d="M81 25l1-5 4 5ZM107 25l-1-5-4 5Z" fill="#f3c9a2"/>
      <g class="yeux-fermes" fill="none" stroke="#1e172b" stroke-width="2" stroke-linecap="round"><path d="M82 41q4 4 8 0M98 41q4 4 8 0"/></g>
      <g class="yeux-ouverts"><circle cx="86" cy="41" r="4" fill="#f3c9a2"/><circle cx="102" cy="41" r="4" fill="#f3c9a2"/><path d="M86 38v6M102 38v6" stroke="#1e172b" stroke-width="2"/></g>
      <path d="M92 47h4l-2 2.500Z" fill="#f3c9a2"/>
    </g>
  </svg>`;


const graduations = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
  .map((a) => `<path d="M50 11v${a % 90 ? 4 : 8}" transform="rotate(${a} 50 50)"/>`).join("");

const HORLOGE = `
  <svg class="horloge" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill="#14101d" stroke="#5d4a82" stroke-width="7"/>
    <g stroke="#b3a8c6" stroke-width="2.500" stroke-linecap="round">${graduations}</g>
    <path class="horloge__heures" d="M50 54V30" stroke="#f3ecf7" stroke-width="5" stroke-linecap="round"/>
    <path class="horloge__minutes" d="M50 56V19" stroke="#c7b5f4" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="50" r="4" fill="#f3c9a2"/>
  </svg>`;


/* CONSTRUCTION DU MENU -------------------------------------- */

// Adresse du dossier du projet, déduite de celle de ce script :
// les liens marchent depuis index.html comme depuis /pages
const RACINE = new URL("..", document.currentScript.src).href;
const ICI = location.href.split(/[?#]/)[0].replace(/\/$/, "/index.html");

function creerLien({ titre, page }) {
  const url = RACINE + page;
  const actif = url === ICI ? ' aria-current="page"' : "";
  return `<a class="menu__lien" href="${url}"${actif}>${titre}</a>`;
}

function creerRubrique(rubrique) {
  if (!rubrique.sousMenu) {
    return `<li><div class="menu__ligne">${creerLien(rubrique)}</div></li>`;
  }

  // Le sous-menu est déjà ouvert si on se trouve dans la rubrique
  const ouvert = [rubrique, ...rubrique.sousMenu].some((r) => RACINE + r.page === ICI);
  const sousLiens = rubrique.sousMenu
    .map((r) => `<li class="menu__ligne">${creerLien(r)}</li>`)
    .join("");

  return `
    <li>
      <div class="menu__ligne">
        ${creerLien(rubrique)}
        <button class="menu__fleche" type="button" aria-expanded="${ouvert}"
                aria-controls="sous-menu" aria-label="Afficher les fiches">
          <svg width="14" height="9" viewBox="0 0 14 9" fill="none" stroke="currentColor"
               stroke-width="2" aria-hidden="true"><path d="M1 1l6 6 6-6"/></svg>
        </button>
      </div>
      <div class="menu__sous${ouvert ? " ouvert" : ""}" id="sous-menu"><ul>${sousLiens}</ul></div>
    </li>`;
}

// Sur l'accueil, le chat dort déjà sur le bureau : pas de deuxième chat
const chatDuMenu = un(".scene .chat") ? "" : CHAT;

document.body.insertAdjacentHTML("afterbegin", `
  ${MUR}
  <div class="barre">
    <span>${NOM}</span>
    <button type="button" aria-expanded="false" aria-controls="menu">Menu</button>
  </div>
  <aside class="menu" id="menu">
    <a class="menu__nom" href="${RACINE}index.html">${NOM}</a>
    ${HORLOGE}
    <nav class="menu__nav" aria-label="Menu principal">
      ${chatDuMenu}
      <ul>${RUBRIQUES.map(creerRubrique).join("")}</ul>
    </nav>
    <div class="menu__planche"></div>
    <div class="menu__pied">
      <button class="interrupteur" type="button" role="switch" data-interrupteur><i></i>Lampe</button>
      <p>${PIED}</p>
    </div>
  </aside>
  <div class="voile"></div>
`);


/* L'HORLOGE : elle donne l'heure réelle ------------------------ */

function reglerHorloge() {
  const t = new Date();
  un(".horloge__minutes").style.rotate = `${t.getMinutes() * 6}deg`;
  un(".horloge__heures").style.rotate = `${(t.getHours() % 12) * 30 + t.getMinutes() / 2}deg`;
}
reglerHorloge();
setInterval(reglerHorloge, 10000);


/* SOUS-MENU PORTFOLIO ---------------------------------------- */

un(".menu__fleche").addEventListener("click", (e) => {
  const ouvert = un(".menu__sous").classList.toggle("ouvert");
  e.currentTarget.setAttribute("aria-expanded", ouvert);
});


/* MENU SUR TÉLÉPHONE ET TABLETTE ----------------------------- */

const boutonMenu = un(".barre button");

function basculerMenu(ouvrir) {
  document.body.classList.toggle("menu-ouvert", ouvrir);
  boutonMenu.setAttribute("aria-expanded", ouvrir);
  if (ouvrir) un(".menu__nom").focus();
  else boutonMenu.focus();
}

boutonMenu.addEventListener("click", () => basculerMenu(true));
un(".voile").addEventListener("click", () => basculerMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("menu-ouvert")) basculerMenu(false);
});


/* LA LAMPE : change l'ambiance de tout le site ---------------- */

function reglerLampe(allumee) {
  document.documentElement.dataset.lampe = allumee ? "on" : "off";
  tous("[data-interrupteur]").forEach((b) => b.setAttribute("aria-checked", allumee));
  // Le choix est gardé d'une page à l'autre (si le navigateur l'autorise)
  try { localStorage.setItem("lampe", allumee ? "on" : "off"); } catch {}
}

let choix = "on";
try { choix = localStorage.getItem("lampe") || "on"; } catch {}
reglerLampe(choix === "on");

tous("[data-interrupteur]").forEach((bouton) => {
  const basculer = () => reglerLampe(document.documentElement.dataset.lampe === "off");
  bouton.addEventListener("click", basculer);
  // La lampe dessinée sur l'accueil n'est pas un vrai <button> : on gère le clavier
  if (bouton.tagName !== "BUTTON") {
    bouton.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); basculer(); }
    });
  }
});


/* FICHES : intercalaires du classeur et tasses de niveau ------- */

const classeur = un(".classeur");
if (classeur) {
  const onglets = RUBRIQUES.find((r) => r.sousMenu).sousMenu.map(({ titre, page }) => {
    const [numero, nom] = titre.split(". ");
    const actif = RACINE + page === ICI ? ' aria-current="page"' : "";
    return `<a href="${RACINE + page}"${actif} aria-label="Fiche ${numero} : ${nom}"><b>${numero}</b><span>${nom}</span></a>`;
  });
  classeur.insertAdjacentHTML("beforebegin",
    `<nav class="intercalaires" aria-label="Fiches">${onglets.join("")}</nav>`);
}

// Le niveau 0 est une tasse vide, le niveau 4 une tasse pleine et fumante
tous(".niveaux li").forEach((li, niveau) => {
  const remplissage = niveau * 7;
  li.insertAdjacentHTML("afterbegin", `
    <svg class="tasse" viewBox="0 0 54 56" aria-hidden="true">
      <clipPath id="tasse${niveau}"><path d="M6 18H38V42a10 10 0 0 1-10 10H16A10 10 0 0 1 6 42Z"/></clipPath>
      <rect class="tasse__cafe" clip-path="url(#tasse${niveau})" x="6" y="${52 - remplissage}" width="32" height="${remplissage}"/>
      <path d="M6 18H38V42a10 10 0 0 1-10 10H16A10 10 0 0 1 6 42ZM38 24h4a7 7 0 0 1 0 15h-4" fill="none" stroke="currentColor" stroke-width="3"/>
      ${niveau === 4 ? '<path d="M16 12q-4-4 0-9M27 12q-4-4 0-9" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/>' : ""}
    </svg>`);
});


/* RECHERCHE : le fil tendu entre les épingles ------------------ */

const tableau = un(".tableau");
if (tableau) {
  tableau.insertAdjacentHTML("afterbegin", '<svg class="fil" aria-hidden="true"><path pathLength="1"/></svg>');
  const trait = un(".fil path");

  // Le fil longe le haut d'une note, descend le long de son bord (sans passer
  // sur son texte) puis rejoint l'épingle de la note suivante
  const tendreLeFil = () => {
    const cadre = tableau.getBoundingClientRect();
    const points = tous(".epingle").map((e) => {
      const r = e.getBoundingClientRect();
      const n = e.parentElement.getBoundingClientRect();
      return {
        x: r.left - cadre.left + r.width / 2,
        y: r.top - cadre.top + r.height / 2,
        gauche: n.left - cadre.left,
        droite: n.right - cadre.left,
        bas: n.bottom - cadre.top,
      };
    });
    trait.setAttribute("d", points.reduce((d, { x, y }, i) => {
      if (i === 0) return `M${x} ${y}`;
      const p = points[i - 1];
      const bord = Math.min(cadre.width - 6, Math.max(6, x < p.x ? p.gauche - 18 : p.droite + 18));
      const bas = Math.min(p.bas + 10, y - 50);
      return `${d}C${p.x} ${p.y - 34} ${bord} ${p.y - 34} ${bord} ${p.y + 24}`
        + `L${bord} ${bas}C${bord} ${y - 10} ${x} ${y - 46} ${x} ${y}`;
    }, ""));
  };

  // Le fil se dessine au rythme du défilement
  const derouler = () => {
    const cadre = tableau.getBoundingClientRect();
    const part = (innerHeight * 0.85 - cadre.top) / cadre.height;
    trait.style.strokeDashoffset = calme ? 0 : 1 - Math.min(1, Math.max(0.12, part));
  };

  new ResizeObserver(() => { tendreLeFil(); derouler(); }).observe(tableau);
  addEventListener("scroll", derouler, { passive: true });
}


/* MOUVEMENTS DISCRETS ------------------------------------------ */

if (!calme) {
  // Les blocs apparaissent quand ils entrent dans l'écran
  const observateur = new IntersectionObserver((entrees) => {
    entrees.filter((e) => e.isIntersecting).forEach(({ target }) => {
      target.classList.add("visible");
      observateur.unobserve(target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  tous(".tiroir, .document, .lettre > *, .fiches, .annexe, .classeur > .bloc, .identite, .preuve")
    // Ce qui est déjà à l'écran reste affiché : seul le contenu plus bas est animé
    .filter((element) => element.getBoundingClientRect().top > innerHeight)
    .forEach((element) => {
      element.classList.add("apparait");
      observateur.observe(element);
    });

  // Le reflet de la fenêtre glisse lentement sur le mur
  const reflet = un(".mur__reflet");
  addEventListener("scroll", () => {
    reflet.style.setProperty("--defile", `${scrollY * -0.06}px`);
  }, { passive: true });

  // Accueil : le paysage bouge légèrement derrière la fenêtre
  const scene = un(".scene");
  scene?.addEventListener("pointermove", (e) => {
    const r = scene.getBoundingClientRect();
    scene.style.setProperty("--x", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
  });
}
