import { loadPicture, loadResource } from "./lib/photoloader.js";
import { displayPicture, displayCategorie } from "./lib/ui.js";

async function loadCategoriePicture(photo: any): Promise<any> {
    const data = await loadResource(photo.links.categorie.href);
    return data.categorie;
}

function getPicture(id: number | string): void {
    loadPicture(id).then((photo) => {
        console.log("Titre :", photo.titre);
        displayPicture(photo);
        loadCategoriePicture(photo).then((cat) => { displayCategorie(cat); });
    });
}

const hash = window.location.hash;
getPicture(hash ? hash.substring(1) : 105);
