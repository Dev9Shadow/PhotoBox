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

export function loadResource(uri: string): Promise<any> {
    const url = uri.startsWith("http") ? uri : IMAGE_BASE_URL + uri;
    return fetch(url, { credentials: "include" })
        .then((response) => {
            if (!response.ok) { throw new Error(`Erreur HTTP : ${response.status}`); }
            return response.json();
        })
        .catch((error) => {
            console.error("Erreur loadResource :", error);
            throw error;
        });
}
