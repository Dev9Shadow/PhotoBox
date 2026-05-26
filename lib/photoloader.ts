import { API_BASE_URL, IMAGE_BASE_URL } from "./config.js";

export function loadPicture(idPicture: number | string): Promise<any> {
    return fetch(`${API_BASE_URL}/photos/${idPicture}`, { credentials: "include" })
        .then((response) => {
            if (!response.ok) { throw new Error(`Erreur HTTP : ${response.status}`); }
            return response.json();
        })
        .then((data) => ({
            ...data.photo,
            links: data.links,
            imageUrl: IMAGE_BASE_URL + data.photo.url.href,
        }))
        .catch((error) => {
            console.error("Erreur lors du chargement de la photo :", error);
            throw error;
        });
}
