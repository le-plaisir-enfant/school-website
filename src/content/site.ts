import { Download } from "lucide-react";

/** Facts about the school that are the same in every language. */
export const SITE = {
  name: "Le Plaisir d’enfant",
  phone: "+250 787 387 827",
  whatsapp: "https://wa.me/250787387827",
  email: "leplaisireab@gmail.com",
  address: "Gasabo-Rusororo, Kigali, Rwanda",
  map: "https://www.google.com/maps/search/?api=1&query=Gasabo+Rusororo+Kigali+Rwanda",
};

/**
 * Photos. Put the files in /public/images and write the path here
 * (for example hero: ["/images/hero-1.jpg"]). While a path is empty the
 * site shows a plain navy panel in its place.
 */
export const IMAGES = {
  logo: "",
  hero: [ "/download (1).jpg",
    "/download (3).jpg",
    "/download (2).jpg",],
  banner: "",
  about: "/Our lesson 1.jpg",
  philosophy: "",
  history: "",
  academics: "",
  admissions: "",
  news: ["", "", "", ""],
  events: [
    ["/event 1.jpg", "/event 3.jpg", "/event 2.jpg", "/event 4.jpg"],
    ["", "", "", ""],
    ["", "", "", ""],
  ],
};
