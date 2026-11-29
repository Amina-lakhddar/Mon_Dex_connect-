export function souvegarder_favoris(favoris){
    localStorage.setItem("favoris",JSON.stringify(favoris));
 };


export function lire_favoris(){
   return JSON.parse(localStorage.getItem("favoris") || [])
 };

