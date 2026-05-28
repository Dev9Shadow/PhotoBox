import { loadResource } from "./photoloader.js";
import { API_BASE_URL } from "./config.js";

let currentData: any = null;

function loadPage(href: string): Promise<any> {
    return loadResource(href).then((data) => { currentData = data; return data; });
}

export function load(): Promise<any> {
    return loadPage(`${API_BASE_URL}/photos`);
}
