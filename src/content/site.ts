/** Facts about the school that are the same in every language. */
export const SITE = {
  name: "Le Plaisir d’enfant",
  phone: "+250 787 387 827",
  whatsapp: "https://wa.me/250787387827",
  email: "leplaisireab@gmail.com",
  address: "Gasabo-Rusororo, Kigali, Rwanda",
  map: "https://www.google.com/maps/search/?api=1&query=Gasabo+Rusororo+Kigali+Rwanda",
  misUrl: process.env.NEXT_PUBLIC_MIS_URL ?? "http://localhost:3000/login",
};

/**
 * Photos. Put the files in /public/images and write the path here
 * (for example hero: ["/images/hero-1.jpg"]). While a path is empty the
 * site shows a plain navy panel in its place.
 */
export const IMAGES = {
  logo: "",
  hero: ["", "", ""],
  banner: "",
  about: "",
  philosophy: "",
  history: "",
  academics: "",
  admissions: "",
  news: ["", "", "", ""],
  events: [
    ["", "", "", ""],
    ["", "", "", ""],
    ["", "", "", ""],
  ],
};
