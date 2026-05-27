import { loadPicture } from "./lib/photoloader.js";
import { displayPicture } from "./lib/ui.js";

function getPicture(id: number | string): void {
    loadPicture(id).then((photo) => {
        console.log("Titre :", photo.titre);
        displayPicture(photo);
    });
}

const hash = window.location.hash;
getPicture(hash ? hash.substring(1) : 105);
