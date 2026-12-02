/* ==========================================================
   ✏️  MODIFIE CE FICHIER (profile.js) POUR CHANGER LE PROFIL
   Textes en 3 langues: { en:"...", fr:"...", ar:"..." }
   Laisse "" ou [] pour masquer une partie.
   ========================================================== */
const PROFILE = {
  defaultLang: "en",                         // "en" | "fr" | "ar"
  firstName: "Badis",
  lastName:  "Bouallegui",
  title:    { en: "Personal Trainer | Gym Floor Coach", fr: "Coach sportif | Coach de salle", ar: "مدرب شخصي | مدرب قاعة رياضة" },
  tagline:  { en: "Science-based training, in person and online.", fr: "Un entraînement basé sur la science, en présentiel et en ligne.", ar: "تدريب مبني على العلم، حضوريًا وعن بُعد." },
  location: { en: "Djerba, Tunisia", fr: "Djerba, Tunisie", ar: "جربة، تونس" },
  languages: "AR · EN · FR · DE",

  photo: "images/photo.jpg",                 // ta photo (rectangulaire, 800x700 conseillé)
  cv:    "cv.pdf",                           // ton CV: mets le fichier cv.pdf à la racine (le bouton n'apparaît que s'il existe)
  phone:    "+21655226699",                  // appel + contact enregistré
  whatsapp: "21629669418",                   // sans le +

  about: { en: "Gym floor coach at Oxygene Sport. Coaching since 2024, in person and online.",
           fr: "Coach de salle chez Oxygene Sport. J'entraîne depuis 2024, en présentiel et en ligne.",
           ar: "مدرب قاعة في Oxygene Sport. أدرّب منذ 2024، حضوريًا وعن بُعد." },

  qualifications: [
    { title: { en: "Personal Trainer course", fr: "Formation Personal Trainer", ar: "دورة مدرب شخصي" },
      sub:   { en: "MennoHenselmans.com · exams Feb 2027", fr: "MennoHenselmans.com · examens fév. 2027", ar: "MennoHenselmans.com · الامتحانات فيفري 2027" } },
    { title: { en: "Fitness Coach Training", fr: "Formation Coach Fitness", ar: "تكوين مدرب لياقة" },
      sub:   "ITECH Skills Academy · 2024–25" },
    { title: { en: "First Aid", fr: "Premiers secours", ar: "الإسعافات الأولية" },
      sub:   { en: "Red Crescent · 11/2024", fr: "Croissant-Rouge · 11/2024", ar: "الهلال الأحمر · 11/2024" } }
  ],
  skills: [
    { en: "GX instructor", fr: "Instructeur GX", ar: "مدرب GX" },
    { en: "Sports nutrition", fr: "Nutrition sportive", ar: "تغذية رياضية" },
    { en: "Muscle building", fr: "Musculation", ar: "بناء العضلات" }
  ],
  certificates: [],                          // ex: ["images/cert-1.jpg", "cert-first-aid.pdf"]

  services: [
    { title: { en: "Personal training", fr: "Coaching personnel", ar: "تدريب شخصي" },
      desc:  { en: "For adults and athletes", fr: "Pour adultes et athlètes", ar: "للبالغين والرياضيين" } },
    { title: { en: "Online coaching", fr: "Coaching en ligne", ar: "تدريب عن بُعد" },
      desc:  { en: "Programme and nutrition plan", fr: "Programme et plan nutritionnel", ar: "برنامج تدريبي وخطة تغذية" } },
    { title: "Draft: unconfirmed service", draft: true }   // draft:true = masqué
  ],

  // Avant / Après (une seule paire): glisse la ligne au milieu
  transformations: [
    { before: "images/before-1.jpg", after: "images/after-1.jpg" }
  ],

  // Photos du coach (elles défilent en glissant)
  portfolio: ["images/coach-1.jpg", "images/coach-2.jpg", "images/coach-3.jpg"],

  bookText: { en: "A short chat about your goals and the best way to work together.",
              fr: "Un court échange sur vos objectifs et la meilleure façon de travailler ensemble.",
              ar: "حديث قصير عن أهدافك وأفضل طريقة للعمل معًا." },

  social: {
    instagram: "https://www.instagram.com/coach_badis",
    threads: "", facebook: "", linkedin: "", tiktok: "", youtube: "", x: "", snapchat: "", telegram: ""
  }
};

/* (ne pas toucher) */
if (typeof module !== "undefined") module.exports = PROFILE;
