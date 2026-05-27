export function displayPicture(photo: any): void {
    const container = document.getElementById("la_photo") as HTMLElement;
    container.innerHTML = `<img src="${photo.imageUrl}" alt="${photo.titre}">`;
}
