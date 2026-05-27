import Handlebars from "handlebars";

export function displayPicture(photo: any): void {
    const templateEl = document.getElementById("photoTemplate") as HTMLElement;
    const template = Handlebars.compile(templateEl.innerHTML);
    const html = template(photo);
    const container = document.getElementById("la_photo") as HTMLElement;
    container.innerHTML = html;
}
