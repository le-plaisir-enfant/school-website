
/** Facts about the school that are the same in every language. */
export const SITE = {
  name: "Le Plaisir d’enfant",
  phone: "+250 787 387 827",
  whatsapp: "https://wa.me/250787387827",
  email: "leplaisireab@gmail.com",
  address: "Gasabo-Rusororo, Kigali, Rwanda",
  map: "https://www.google.com/maps/search/?api=1&query=Gasabo+Rusororo+Kigali+Rwanda",
  /* Social media pages, shown as icons in the footer. The Super Admin sets the school's own
     addresses in the MIS (Website/CMS → Social Media Links); an empty one shows no icon. */
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  x: "https://x.com/",
  youtube: "https://www.youtube.com/",
  tiktok: "",
};

/** The fee structure published by the school, as a PDF and as a picture of the same page. */
export const FEES_PDF = "/fee-structure-2026-2027.pdf";
export const FEES_IMAGE = "/fee-structure-2026-2027.png";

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
  banner: "/students 1.jpg",
  about: "/Our lesson 1.jpg",
  philosophy: "/our lesson 2.JPG.jpeg",
  history: "/our lesson 4.JPG.jpeg",
  academics: "/event 3.jpg",
  admissions: "/event 3.jpg",
  news: ["/event 1.jpg", "/sport&dance 1.jpg", "", "/students 1.jpg"],
  events: [
    ["/event 1.jpg", "/event 3.jpg", "/event 2.jpg", "/event 4.jpg"],
    ["/Our lesson 1.jpg", "/our lesson 2.JPG.jpeg", "/our lesson 3.JPG.jpeg", "/our lesson 4.JPG.jpeg"],
    ["/students 2.jpg", "/graduation 1.jpg", "/graduation 2.jpg", "/graduation 3.jpg"],
  ],
};
