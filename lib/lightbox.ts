import { loadPicture, loadResource } from "./photoloader.js";

let photoIds: string[] = [];
let currentIndex: number = 0;

function showPhoto(photo: any): void {
    const img = document.getElementById("lightbox_img") as HTMLImageElement;
    const titre = document.getElementById("lightbox_titre") as HTMLElement;
    const descr = document.getElementById("lightbox_descr") as HTMLElement;
    img.src = photo.imageUrl;
    img.alt = photo.titre;
    titre.textContent = photo.titre;
    descr.textContent = photo.descr;
}

function loadAndShow(index: number): void {
    currentIndex = index;
    loadPicture(photoIds[currentIndex]).then((photo) => { showPhoto(photo); });
}

export function openLightbox(ids: string[], startId: string): void {
    photoIds = ids;
    const index = ids.indexOf(startId);
    currentIndex = index >= 0 ? index : 0;
    document.getElementById("lightbox_overlay")?.classList.remove("hidden");
    loadAndShow(currentIndex);
}

export function closeLightbox(): void {
    document.getElementById("lightbox_overlay")?.classList.add("hidden");
}
