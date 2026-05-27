import Handlebars from "handlebars";

export function displayPicture(photo: any): void {
    const templateEl = document.getElementById("photoTemplate") as HTMLElement;
    const template = Handlebars.compile(templateEl.innerHTML);
    const html = template(photo);
    const container = document.getElementById("la_photo") as HTMLElement;
    container.innerHTML = html;
}

export function displayCategorie(data: any): void {
    const el = document.getElementById("la_categorie") as HTMLElement;
    el.textContent = "categorie : " + data.nom;
}

export function displayCommentaires(data: any): void {
    const list = document.getElementById("les_commentaires") as HTMLElement;
    const comments: any[] = data.comments ?? [];
    list.innerHTML = comments.map((c) => `<li>(${c.pseudo}) ${c.content}</li>`).join("");
}
