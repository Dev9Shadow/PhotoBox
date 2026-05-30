import { loadPicture, loadResource } from "./lib/photoloader.js";
import { displayPicture, displayCategorie, displayCommentaires } from "./lib/ui.js";
import { load, next, prev, first, last } from "./lib/gallery.js";
import { display_galerie } from "./lib/gallery_ui.js";
import { openLightbox, closeLightbox, nextPhoto, prevPhoto } from "./lib/lightbox.js";

async function loadCategoriePicture(photo: any): Promise<any> {
    const data = await loadResource(photo.links.categorie.href);
    return data.categorie;
}

function loadCommentairesPicture(photo: any): Promise<any> {
    return loadResource(photo.links.comments.href);
}

function getPicture(id: number | string): void {
    loadPicture(id).then((photo) => {
        console.log("Titre :", photo.titre);
        console.log("Type :", photo.type);
        console.log("URL :", photo.imageUrl);
        displayPicture(photo);
        loadCategoriePicture(photo).then((cat) => {
            console.log("Categorie :", cat);
            displayCategorie(cat);
        });
        loadCommentairesPicture(photo).then((data) => {
            console.log("Commentaires :", data);
            displayCommentaires(data);
        });
    });
}

const hash = window.location.hash;
getPicture(hash ? hash.substring(1) : 105);

document.getElementById("btn_load")?.addEventListener("click", () => {
    load().then((data) => display_galerie(data));
});

document.getElementById("btn_next")?.addEventListener("click", () => {
    next()?.then((data) => display_galerie(data));
});

document.getElementById("btn_prev")?.addEventListener("click", () => {
    prev()?.then((data) => display_galerie(data));
});

document.getElementById("btn_first")?.addEventListener("click", () => {
    first()?.then((data) => display_galerie(data));
});

document.getElementById("btn_last")?.addEventListener("click", () => {
    last()?.then((data) => display_galerie(data));
});

document.getElementById("la_galerie")?.addEventListener("click", (e) => {
    const vignette = (e.target as HTMLElement).closest(".vignette") as HTMLElement;
    if (!vignette) return;
    const id = vignette.dataset.photoid;
    if (!id) return;
    const allIds = Array.from(document.querySelectorAll<HTMLElement>(".vignette[data-photoid]"))
        .map((el) => el.dataset.photoid as string);
    openLightbox(allIds, id);
});

document.getElementById("lightbox_close")?.addEventListener("click", closeLightbox);
document.getElementById("lightbox_prev")?.addEventListener("click", prevPhoto);
document.getElementById("lightbox_next")?.addEventListener("click", nextPhoto);
