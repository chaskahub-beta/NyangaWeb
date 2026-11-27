/* ============================================================
   Configuración visual del sitio. Los soins, precios y la agenda
   vienen del servidor (/api/catalog y /api/availability).
   ============================================================ */

window.NYANGA = {
  // WhatsApp de la empresa: dudas, cambios, anulaciones, reembolsos, presupuestos
  whatsapp: "33664297767",

  // Historias de la página de inicio (filtran la lista de soins)
  stories: [
    { cat: "massages", fr: "Massages", en: "Massages", img: "img/story-massages.webp" },
    { cat: "headspa", fr: "Head Spa", en: "Head Spa", img: "img/story-headspa.webp" },
    { cat: "corps", fr: "Hammam", en: "Hammam", img: "img/story-hammam.webp" },
    { cat: "rituels", fr: "Rituels", en: "Rituals", img: "img/story-rituels.webp" },
    { cat: "coiffure", fr: "Tresses", en: "Braids", img: "img/story-tresses.webp" },
    { cat: "perruques", fr: "Perruques", en: "Wigs", img: "img/story-perruques.webp" }
  ],

  // Galerie de l'institut (inicio): cabina, instalaciones y soins
  gallery: [
    { img: "img/inst-1.webp", fr: "Le fauteuil de head spa et sa lumière bleue", en: "The head spa chair and its blue light" },
    { img: "img/inst-4.webp", fr: "Lynn en cabine, soin du visage", en: "Lynn in the treatment room, facial" },
    { img: "img/inst-2.webp", fr: "La cabine de soins", en: "The treatment room" },
    { img: "img/inst-3.webp", fr: "Le bac de head spa", en: "The head spa basin" },
    { img: "img/inst-7.webp", fr: "Head spa : soin du cuir chevelu", en: "Head spa: scalp treatment" },
    { img: "img/inst-5.webp", fr: "L'espace head spa", en: "The head spa area" },
    { img: "img/inst-6.webp", fr: "Bienvenue chez Nyanga", en: "Welcome to Nyanga" },
    { img: "img/inst-8.webp", fr: "Le rituel pieds", en: "The foot ritual" },
    { img: "img/inst-9.webp", fr: "Décoration de l'institut", en: "Inside the institute" }
  ],

  // Avis clientes (copiados de la ficha Google: actualizar aquí)
  google: {
    url: "https://maps.google.com/?cid=9663794880328130232",
    rating: "5,0",
    count: 28
  },
  reviews: [
    { name: "Salama B.", text: "J’ai passé un très bon moment lors de mon Head Spa. C’était un vrai moment de détente ! Le massage était très agréable et bien réalisé, et le fauteuil massant apporte vraiment un gros plus à l’expérience. On ressort complètement relaxé." },
    { name: "Mina", text: "Franchement, une expérience incroyable ! J’ai fait une séance de lipocavitation et j’ai adoré du début à la fin. Une personne très professionnelle, agréable et à l’écoute. Je recommande à 100 % sans hésitation." },
    { name: "Rachel B.", text: "Un pur moment de détente, de relaxation et de lâcher-prise. Grâce à tout cet enveloppement bienveillant on ne peut que se laisser aller. Merci, et à renouveler sans modération !" },
    { name: "Emma S.", text: "Le massage sportif et le head spa découverte étaient vraiment top, j'ai passé un super moment de détente, et Lynn offre une superbe expérience." },
    { name: "Roxane C.", text: "Quelle belle expérience dans le salon de Lynn ! Bien que je sois venue pour une lipocavitation découverte, c’est avec beaucoup de professionnalisme que Lynn s’est occupée de moi." }
  ],

  // Soins destacados en la página de inicio
  featured: ["signature", "headspa-voyage", "hammam"],

  // Foto de cada soin destacado
  photos: {
    "signature": "img/post-signature.webp",
    "headspa-voyage": "img/post-headspa.webp",
    "hammam": "img/post-hammam.webp"
  }
};
