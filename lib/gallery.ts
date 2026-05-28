import { loadResource } from "./photoloader.js";
import { API_BASE_URL } from "./config.js";

let currentData: any = null;

function loadPage(href: string): Promise<any> {
    return loadResource(href).then((data) => { currentData = data; return data; });
}

export function load(): Promise<any> {
    return loadPage(`${API_BASE_URL}/photos`);
}

export function next(): Promise<any> | null {
    return currentData?.links?.next ? loadPage(currentData.links.next.href) : null;
}

export function prev(): Promise<any> | null {
    return currentData?.links?.prev ? loadPage(currentData.links.prev.href) : null;
}

export function first(): Promise<any> | null {
    return currentData?.links?.first ? loadPage(currentData.links.first.href) : null;
}

export function last(): Promise<any> | null {
    return currentData?.links?.last ? loadPage(currentData.links.last.href) : null;
}
