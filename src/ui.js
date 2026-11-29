import { creatures, rechercherPokemon, getPokemonDetail} from "./services/api.js";
import { lire_favoris, souvegarder_favoris } from "./storage.js";



let types={
    "Feu": "fire",
    "Eau": "water",
    "Plante": "grass",
    "Électrik": "electric",
    "Poison": "poison",
    "Vol": "flying",
    "Insecte": "bug",
    "Psy": "psychic",
    "Sol": "ground",
    "Roche": "rock",
    "Spectre": "ghost",
    "Dragon": "dragon",
    "Ténèbres": "dark",
    "Acier": "steel",
    "Fée": "fairy",
    "Combat": "fighting",
    "Glace": "ice",
    "Normal": "normal"
};

// =============================================================
// script.js — Mon Dex
// =============================================================
// Les données viennent de data.js (la constante `creatures`).
// Écrivez votre code ici, fonctionnalité par fonctionnalité.
// Une carte GitHub Projects et au moins un commit par fonctionnalité.

// -------------------------------------------------------------
// 1. AFFICHAGE

export let section_article = document.getElementById("grid");

export function afficher(creatures) {
    section_article.innerHTML=
        creatures.map(function (creature) {
            return `
                <article class="flex flex-col gap-3 h-100 rounded-card w-[80%] bg-white border-2 border-orange-500 p-3 pb-4 transition-transform duration-300 hover:-translate-y-1 lg:w-[30%]">
                     <button class="btn-favori" data-id="${creature.id}">
                        ${favoris.includes(creature.id) ? "★" : "☆"}
                    </button>
                    <div class="relative flex h-36 items-center justify-center rounded-xl bg-brand-light">
                        <img src="${creature.image}" alt="" class="img_card">
                        <span class="span-card">${creature.id}</span>
                    </div>

                    <div class="flex items-center justify-between gap-2">
                        <h3 class="font-display text-xl font-semibold">${creature.name}</h3>
                        <span class="rounded-full bg-orange-500 px-3 py-1 text-sm font-bold text-white">${creature.type}</span>
                    </div>

                    <p class="text-muted">${creature.level}</p>

                    <button type="button" class="btn-outline"
                        data-action="ajouter"
                        data-id="${creature.id}">
                        Ajouter à l'équipe
                    </button>
                </article>
            `;
        }).join("")
    ;
}

// // Supprimez les cartes écrites à la main dans index.html et
// // construisez la grille à partir du tableau `creatures`.
// // -------------------------------------------------------------


// // -------------------------------------------------------------
// 2. DÉTAIL

export function detail() {

    let panneau_detail = document.getElementById("detail");
    let articles = document.querySelectorAll("article");

    articles.forEach(function(article) {

        article.addEventListener("click", async function(event) {

            // Ne pas ouvrir le détail si on clique sur un bouton
            if (event.target.closest("button")) {
                return;
            }

            if (article.dataset.loading === "true") {
                return;
            }

            let id_creature = article.querySelector("span");
            let id = Number(id_creature.textContent.replace("#", "").trim());

            // Désactiver la carte
            article.dataset.loading = "true";
            article.classList.add("opacity-50", "pointer-events-none");

            // Fonction charger détail
            async function chargerDetail() {

                panneau_detail.innerHTML = "<p>Chargement...</p>";

                try {

                    let pokemon = await getPokemonDetail(id);

                    // Vide
                    if (pokemon === null) {

                        creatureSelectionnee = null;

                        panneau_detail.innerHTML = `
                            <p>Aucun Pokémon trouvé.</p>

                            <button type="button" id="fermer-detail" class="btn-outline">
                                Fermer
                            </button>
                        `;

                        return;
                    }

                    // Succès
                    creatureSelectionnee = pokemon;

                    panneau_detail.innerHTML = `
                        <div class="flex items-center justify-between">
                            <span class="font-mono text-sm text-ink">
                                ${pokemon.id} · Détail
                            </span>

                            <button type="button" id="fermer-detail"
                                aria-label="Fermer le détail"
                                class="btn-outline w-11 px-0">
                                ✕
                            </button>
                        </div>

                        <div class="flex h-48 items-center justify-center rounded-2xl bg-brand-light">
                            <img src="${pokemon.image}" alt="${pokemon.name}" class="img_card">
                        </div>

                        <div class="flex items-center justify-between">
                            <h2 class="font-display text-3xl font-extrabold text-orange-700">
                                ${pokemon.name}
                            </h2>

                            <span class="rounded-full bg-orange-500 px-3 py-1 text-sm font-bold text-white">
                                ${pokemon.type}
                            </span>
                        </div>

                        <div class="flex flex-col gap-2 text-sm">

                            <div class="grid grid-cols-[80px_1fr_40px] items-center gap-2">
                                <span class="font-bold text-orange-700">PV</span>
                                <span class="h-3 rounded-full bg-ground">
                                    <span class="block h-3 rounded-full bg-orange-500"
                                        style="width: ${Math.min(pokemon.stats.hp / 255 * 100, 100)}%">
                                    </span>
                                </span>
                                <span class="text-right font-mono">${pokemon.stats.hp}</span>
                            </div>

                            <div class="grid grid-cols-[80px_1fr_40px] items-center gap-2">
                                <span class="font-bold text-orange-700">Attaque</span>
                                <span class="h-3 rounded-full bg-ground">
                                    <span class="block h-3 rounded-full bg-orange-500"
                                        style="width: ${Math.min(pokemon.stats.attack / 255 * 100, 100)}%">
                                    </span>
                                </span>
                                <span class="text-right font-mono">${pokemon.stats.attack}</span>
                            </div>

                            <div class="grid grid-cols-[80px_1fr_40px] items-center gap-2">
                                <span class="font-bold text-orange-700">Défense</span>
                                <span class="h-3 rounded-full bg-ground">
                                    <span class="block h-3 rounded-full bg-orange-500"
                                        style="width: ${Math.min(pokemon.stats.defence / 255 * 100, 100)}%">
                                    </span>
                                </span>
                                <span class="text-right font-mono">${pokemon.stats.defence}</span>
                            </div>

                        </div>

                        <div class="flex flex-col gap-2 text-sm">
                            <p><strong>Taille :</strong> ${pokemon.height} m</p>
                            <p><strong>Poids :</strong> ${pokemon.weight} kg</p>
                            <p><strong>Capacités :</strong> ${pokemon.abilities.join(", ")}</p>
                        </div>

                        <button id="detail-add" type="button" class="btn-primary">
                            Ajouter à l'équipe
                        </button>
                    `;

                } catch (error) {

                    // Erreur
                    creatureSelectionnee = null;

                    panneau_detail.innerHTML = `
                        <p>Une erreur est survenue. Vérifiez votre connexion.</p>

                        <button type="button" id="reessayer-detail" class="btn-outline">
                            Réessayer
                        </button>

                        <button type="button" id="fermer-detail" class="btn-outline">
                            Fermer
                        </button>
                    `;

                    console.log("Erreur détail :", error);
                }
            }

            await chargerDetail();

            // Réactiver la carte
            article.dataset.loading = "false";
            article.classList.remove("opacity-50", "pointer-events-none");

            // Garder l'ID pour le bouton Réessayer
            panneau_detail.dataset.id = id;

        });

    });

}

// detail();
// // Un clic sur une carte ouvre le panneau de détail :
// // image, description, et statistiques affichées en barres.
// // -------------------------------------------------------------


// // -------------------------------------------------------------
// 3. RECHERCHE
export function rechercher() {

    let search = document.querySelector("#search");

    async function lancerRecherche(valeur) {

        // Chargement
        section_article.innerHTML = `
            <p>Recherche en cours...</p>
        `;

        try {
            let resultat = await rechercherPokemon(valeur);

            // Vide
            if (resultat === null) {
                section_article.innerHTML = `
                    <p>Aucune créature trouvée pour "${valeur}".</p>
                `;
                return;
            }

            // Succès
            afficher([resultat]);
            detail();

        } catch (error) {

            // Erreur
            section_article.innerHTML = `
                <p>Une erreur est survenue. Vérifiez votre connexion.</p>

                <button type="button"
                        id="reessayer-recherche"
                        class="btn-outline">
                    Réessayer
                </button>
            `;
        }
    }

    search.addEventListener("change", function () {

        let valeur = search.value.trim().toLowerCase();

        if (valeur === "") {
            afficher(creatures);
            detail();
            return;
        }

        lancerRecherche(valeur);
    });

    // Réessayer
    section_article.addEventListener("click", function(event) {

        if (event.target.id === "reessayer-recherche") {
            let valeur = search.value.trim().toLowerCase();

            if (valeur !== "") {
                lancerRecherche(valeur);
            }
        }

    });
}

// fonction effacer recherche : 
export function effacerRecherche(){
    let search=document.querySelector("#search");
    let button_effacer=document.querySelector("#effacer");

    button_effacer.addEventListener("click",()=>{
        search.value="";
        afficher(creatures);
    })
}
// // La liste se met à jour pendant la saisie d'un nom
// // (sans tenir compte des majuscules).
// // -------------------------------------------------------------


// // -------------------------------------------------------------
// 4. FILTRE
export function filter(){
  let type_creature=document.getElementById("filters");
    type_creature.addEventListener("click", function (event) {
      if (event.target.tagName === "BUTTON") {
          if(event.target.textContent==="Tous"){
            afficher(creatures);
          }else{
            let type_anglais=types[event.target.textContent];
            let resultat_type=creatures.filter(function(creature){
              return creature.type.includes(type_anglais);
            })
            afficher(resultat_type) 
            detail()
          }
      }
    });
}
// // Les boutons de type n'affichent que les créatures de ce type ;
// // « Tous » réinitialise le filtre.
// // La recherche et le filtre fonctionnent ENSEMBLE.
// // -------------------------------------------------------------


// // -------------------------------------------------------------
// 5. CRÉER UNE CRÉATURE


export function ajouter() {
    let formulaire = document.querySelector("#creature-form");
    let level = document.getElementById("level");
    let id = document.getElementById("id");
    let nom = document.getElementById("name");
    let stat1 = document.getElementById("stat1");
    let stat2 = document.getElementById("stat2");
    let stat3 = document.getElementById("stat3");
    let image = document.getElementById("image");
    let description = document.getElementById("description");
    let type = document.getElementById("type");
    let btn = document.querySelector("#btn");

    // Regex
    let regexId = /^#\d{3}$/;
    let regexNom = /^[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9 .'-]{1,29}$/;
    let regexStats = /^\d{1,3}$/;
    let regexImage = /^https:\/\/\S+\.(png|jpe?g|webp|gif)(\?.*)?$/i;
    let regexDescription = /^[\s\S]{10,200}$/;

    // Vérifier si l'ID existe déjà
    function idExiste() {
        return creatures.some(function(pokemon) {
            return pokemon.id === id.value.trim();
        });
    }

    // Vérifier le formulaire
    function verifierFormulaire() {
        let valide =
            regexId.test(id.value.trim()) &&
            !idExiste() &&
            regexNom.test(nom.value.trim()) &&
            regexStats.test(stat1.value) &&
            regexStats.test(stat2.value) &&
            regexStats.test(stat3.value) &&
            Number(stat1.value) <= 999 &&
            Number(stat2.value) <= 999 &&
            Number(stat3.value) <= 999 &&
            regexImage.test(image.value.trim()) &&
            regexDescription.test(description.value.trim()) &&
            type.value !== "" &&
            level.value !== "";

        btn.hidden = !valide;
    }

    // Validation générale des champs
    function validerChamp(champ, regex, messageId, texte) {
        champ.addEventListener("input", function() {
            let message = document.getElementById(messageId);
            let valide = regex.test(champ.value.trim());

            champ.classList.toggle("success", valide);
            champ.classList.toggle("error", !valide);

            message.textContent = valide
                ? texte + " valide !"
                : texte + " invalide !";

            message.classList.toggle("message-success", valide);
            message.classList.toggle("message-error", !valide);

            verifierFormulaire();
        });
    }

    // Validation ID
    id.addEventListener("input", function() {
        let message = document.getElementById("error-message-id");
        let valide = regexId.test(id.value.trim());
        let existe = idExiste();

        let resultat = valide && !existe;

        if (!valide) {
            message.textContent = "Numéro invalide !";
        } else if (existe) {
            message.textContent = "Ce numéro existe déjà !";
        } else {
            message.textContent = "Numéro valide !";
        }

        id.classList.toggle("success", resultat);
        id.classList.toggle("error", !resultat);

        message.classList.toggle("message-success", resultat);
        message.classList.toggle("message-error", !resultat);

        verifierFormulaire();
    });

    // Validation des autres champs
    validerChamp(nom, regexNom, "error-message-name", "Nom");
    validerChamp(stat1, regexStats, "error-message-stat1", "Statistique");
    validerChamp(stat2, regexStats, "error-message-stat2", "Statistique");
    validerChamp(stat3, regexStats, "error-message-stat3", "Statistique");
    validerChamp(image, regexImage, "error-message-image", "Image");
    validerChamp(description, regexDescription, "error-message-description", "Description");

    type.addEventListener("change", verifierFormulaire);
    level.addEventListener("change", verifierFormulaire);

    // Créer une créature
    function ajouterCreature() {
        verifierFormulaire();

        if (btn.hidden) {
            return false;
        }

        let nouvelleCreature = {
            id: id.value.trim(),
            name: nom.value.trim(),
            type: type.value,
            level: level.value,
            stats: {
                hp: Number(stat1.value),
                attack: Number(stat2.value),
                defence: Number(stat3.value)
            },
            image: image.value.trim(),
            description: description.value.trim()
        };

        creatures.push(nouvelleCreature);

        return true;
    }

    // Submit du formulaire
    formulaire.addEventListener("submit", function(event) {
        event.preventDefault();

        let resultat = ajouterCreature();

        if (resultat) {
            afficher(creatures);
            detail();

            formulaire.reset();
            btn.hidden = true;

            document.querySelector("#message-success").textContent =
                "Créature ajoutée avec succès !";
        }
    });

    verifierFormulaire();
}


// Validez chaque champ du formulaire avec une expression régulière
// (voir le tableau du brief). Affichez le message d'erreur sous le
// champ, et n'ajoutez jamais une créature invalide.
// -------------------------------------------------------------



// // -------------------------------------------------------------
// 6. MON ÉQUIPE
// Boutons « Ajouter à l'équipe » et « Retirer », gérés avec UN SEUL
// écouteur sur la grille et UN SEUL sur l'équipe (délégation).
// -------------------------------------------------------------

let equipe = [];
let creatureSelectionnee = null;

let compteur = document.querySelector("#compteur");
let message_regles = document.querySelector("#message-regles");
let emplacements = document.querySelector("#emplacements");
let panneau_detail = document.querySelector("#detail");
let grille = document.querySelector("#grid");

// Ajouter une créature à l'équipe
export function ajouterEquipe(creature) {

    if (equipe.some(function(element) {
        return element.id === creature.id;
    })) {
        message_regles.textContent =
            "Cette créature est déjà dans l'équipe.";
        return;
    }

    if (equipe.length >= 6) {
        message_regles.textContent =
            "L'équipe est complète ! Maximum 6 créatures.";
        return;
    }

    equipe.push(creature);
    afficherEquipe();
}

// Afficher l'équipe
function afficherEquipe() {

    compteur.textContent = equipe.length + "/6";

    // Mettre à jour le compteur dans le header
    document.querySelector("#team-count").textContent = equipe.length;

    emplacements.innerHTML = "";

    for (let i = 0; i < 6; i++) {

        if (i < equipe.length) {

            let creature = equipe[i];

            emplacements.innerHTML += `
                <div class="flex flex-col items-center gap-1 rounded-xl border border-orange-300 p-2">
                    <img src="${creature.image}"
                         alt="${creature.name}"
                         class="h-12 w-12 object-contain">

                    <span class="text-sm font-bold">${creature.name}</span>

                    <button
                        type="button"
                        data-action="retirer"
                        data-id="${creature.id}"
                        class="btn-outline">
                        Retirer
                    </button>
                </div>
            `;

        } else {

            emplacements.innerHTML += `
                <div class="flex h-20 items-center justify-center rounded-xl border-2 border-dashed border-orange-300">
                    +
                </div>
            `;
        }
    }

    message_regles.textContent =
        "Maximum 6 créatures. Chaque créature ne peut être ajoutée qu'une seule fois.";
}

// Retirer une créature
function retirerEquipe(id) {

    equipe = equipe.filter(function(creature) {
        return creature.id !== id;
    });

    afficherEquipe();
}

// Ajouter depuis la grille (un seul listener)
grille.addEventListener("click", function(event) {

    let bouton = event.target.closest('[data-action="ajouter"]');

    if (!bouton) {
        return;
    }

    let id = bouton.dataset.id;

    let creature = creatures.find(function(pokemon) {
        return pokemon.id === id;
    });

    if (creature) {
        ajouterEquipe(creature);
    }
});

// Retirer depuis l'équipe (un seul listener)
emplacements.addEventListener("click", function(event) {

    let bouton = event.target.closest('[data-action="retirer"]');

    if (!bouton) {
        return;
    }

    retirerEquipe(bouton.dataset.id);
});

// Ajouter depuis le panneau détail
panneau_detail.addEventListener("click", function(event) {

    if (event.target.closest("#detail-add")) {

        if (creatureSelectionnee === null) {
            message_regles.textContent =
                "Sélectionne d'abord une créature.";
            return;
        }

        ajouterEquipe(creatureSelectionnee);
    }
});

afficherEquipe();




// ajouter au favoris :
export let favoris=lire_favoris();
export function ajouter_favoris(id){
    if(!favoris.includes(id)){
        favoris.push(id);
        souvegarder_favoris(favoris)
    }
};

// retirer de favoris :
export function retirer_favoris(id){
    if(favoris.includes(id)){
        favoris=favoris.filter((elem)=>{
            return elem!==id;
        })
    }
    souvegarder_favoris(favoris)
}




export async function charger_favoris(){
    let promises=favoris.map((elem)=>{
        let id=Number(elem.replace("#",""))
        return getPokemonDetail(id)
    })

    let result= await Promise.all(promises);
    return result;
}

// localStorage.clear()
// -------------------------------------------------------------
// 7. RÈGLES DE L'ÉQUIPE
// 6 créatures au maximum, pas de doublon, un message clair quand
// une action est refusée, et un compteur (x/6).
// // -------------------------------------------------------------


// // -------------------------------------------------------------
// // BONUS : LocalStorage, Fetch API, tri, comparaison
// // -------------------------------------------------------------
