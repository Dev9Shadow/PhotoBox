import { API_BASE_URL, IMAGE_BASE_URL } from "./config.js";

export function loadPicture(idPicture: number | string): Promise<any> {
    return fetch(`${API_BASE_URL}/photos/${idPicture}`, { credentials: "include" })
        .then((response) => response.json())
        .then((data) => ({
            ...data.photo,
            links: data.links,
            imageUrl: IMAGE_BASE_URL + data.photo.url.href,
        }));
}
