import { loadPicture, loadResource } from "./photoloader.js";

let photoIds: string[] = [];
let currentIndex: number = 0;

function showPhoto(photo: any): void {
    const img = document.getElementById("lightbox_img") as HTMLImageElement;
    const titre = document.getElementById("lightbox_titre") as HTMLElement;
    const descr = document.getElementById("lightbox_descr") as HTMLElement;
    const categorie = document.getElementById("lightbox_categorie") as HTMLElement;
    const comments = document.getElementById("lightbox_comments") as HTMLElement;
    img.src = photo.imageUrl;
    img.alt = photo.titre;
    titre.textContent = photo.titre;
    descr.textContent = photo.descr;
    loadResource(photo.links.categorie.href).then((data) => {
        categorie.textContent = "categorie : " + data.categorie.nom;
    });
    loadResource(photo.links.comments.href).then((data) => {
        const list: any[] = data.comments ?? [];
        comments.innerHTML = list.map((c) => `<li>(${c.pseudo}) ${c.content}</li>`).join("");
    });
}

function loadAndShow(index: number): void {
    currentIndex = index;
    loadPicture(photoIds[currentIndex]).then((photo) => {
        showPhoto(photo);
        const prev = document.getElementById("lightbox_prev") as HTMLButtonElement;
        const next = document.getElementById("lightbox_next") as HTMLButtonElement;
        prev.disabled = currentIndex === 0;
        next.disabled = currentIndex === photoIds.length - 1;
    });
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

export function nextPhoto(): void {
    if (currentIndex < photoIds.length - 1) loadAndShow(currentIndex + 1);
}

export function prevPhoto(): void {
    if (currentIndex > 0) loadAndShow(currentIndex - 1);
}
