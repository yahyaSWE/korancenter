export type Teacher = {
  name: string;
  title: string;
  bio: string;
  /** Kort sammanfattning för startsidan */
  summary: string;
  specialties: string[];
  initials: string;
};

export const teachers: Teacher[] = [
  {
    name: "Nabila",
    title: "Koranläsning, Hifdh & Tajwid",
    bio: "Nabila är en erfaren koranlärare som har memorerat hela Koranen och har sanad, en autentisk kunskapskedja som går tillbaka till Profeten Muhammad ﷺ. Hon har ijaza i tilawa, hifdh, tajwid och Qaida Noorania och har undervisat elever i olika åldrar och nivåer i över 8 år. Nabila brinner för att hjälpa sina elever utveckla korrekt recitation och en stark relation till Koranen.",
    summary: "Har memorerat hela Koranen och har sanad – en obruten kunskapskedja tillbaka till Profeten ﷺ. Ijaza i tilawa, hifdh, tajwid och Qaida Noorania, och över 8 års erfarenhet av att undervisa.",
    specialties: ["Tilawa", "Hifdh", "Tajwid", "Qaida Noorania", "Sanad & Ijaza"],
    initials: "NA",
  },
  {
    name: "Memona",
    title: "Koranläsning & Tilawah",
    bio: "Memona är en erfaren koranlärare med lång erfarenhet av att undervisa elever i olika nivåer. Hon har sanad i tilawah och har även studerat i Medina, där hon fördjupat sina kunskaper inom koranstudier. Med sitt engagemang hjälper hon elever att utveckla korrekt recitation och en starkare förståelse för Koranen.",
    summary: "Har sanad i tilawah och har studerat koranstudier i Medina. Lång erfarenhet av att undervisa elever på alla nivåer, från första bokstaven till flytande recitation.",
    specialties: ["Tilawah", "Sanad", "Koranstudier", "Medina-utbildad"],
    initials: "ME",
  },
];
