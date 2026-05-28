import { loadPicture, loadResource } from "./lib/photoloader.js";
import { displayPicture, displayCategorie, displayCommentaires } from "./lib/ui.js";
import { load } from "./lib/gallery.js";
import { display_galerie } from "./lib/gallery_ui.js";

async function loadCategoriePicture(photo: any): Promise<any> {
    const data = await loadResource(photo.links.categorie.href);
    return data.categorie;
}

function loadCommentairesPicture(photo: any): Promise<any> {
    return loadResource(photo.links.comments.href);
}

function getPicture(id: number | string): void {
    loadPicture(id).then((photo) => {
        displayPicture(photo);
        loadCategoriePicture(photo).then((cat) => { displayCategorie(cat); });
        loadCommentairesPicture(photo).then((data) => { displayCommentaires(data); });
    });
}

const hash = window.location.hash;
getPicture(hash ? hash.substring(1) : 105);

document.getElementById("btn_load")?.addEventListener("click", () => {
    load().then((data) => display_galerie(data));
});
