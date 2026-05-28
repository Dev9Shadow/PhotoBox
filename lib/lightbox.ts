import { loadPicture } from "./photoloader.js";

let photoIds: string[] = [];
let currentIndex: number = 0;

export function openLightbox(ids: string[], startId: string): void {
    photoIds = ids;
    currentIndex = ids.indexOf(startId);
    document.getElementById("lightbox_overlay")?.classList.remove("hidden");
}

export function closeLightbox(): void {
    document.getElementById("lightbox_overlay")?.classList.add("hidden");
}
