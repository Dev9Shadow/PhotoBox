import { IMAGE_BASE_URL } from "./config.js";

export function display_galerie(data: any): void {
    const items: any[] = data.photos ?? [];
    const container = document.getElementById("la_galerie") as HTMLElement;
    container.innerHTML = items
        .map(({ photo }) => `<div class="vignette" data-photoId="${photo.id}"><img src="${IMAGE_BASE_URL + photo.thumbnail.href}" alt="${photo.titre}"></div>`)
        .join("");
}
