import { loadPicture } from "./lib/photoloader.js";

const hash = window.location.hash;
const id = hash ? hash.substring(1) : 105;
loadPicture(id).then((photo) => { console.log(photo); });
