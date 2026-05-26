import { loadPicture } from "./lib/photoloader.js";

function getPicture(id: number | string): void {
    loadPicture(id).then((photo) => {
        console.log("Titre :", photo.titre);
        console.log("Type :", photo.type);
        console.log("URL :", photo.imageUrl);
    });
}

const hash = window.location.hash;
getPicture(hash ? hash.substring(1) : 105);
