export interface Project {
  id: number;
  title: string;
  url: string;
  video: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "MELISSA GUERRERO",
    url: "https://www.meliguerrero.com",
    video: "/videos/meliguerrero.mp4",
  },
  {
    id: 2,
    title: "Kevin Rosales",
    url: "https://www.kevrosales.com",
    video: "/videos/kevrosales.mp4",
  },
  {
    id: 3,
    title: "SEBASTIAN BLANCO",
    url: "https://www.sebastianblanco.com",
    video: "/videos/sebastianblanco.mp4",
  },
  {
    id: 4,
    title: "SEBAS COTO",
    url: "https://www.sebascoto.com",
    video: "/videos/sebascoto.mp4",
  },
  {
    id: 5,
    title: "Maria Huerta",
    url: "https://www.mariahuerta.com",
    video: "/videos/mariahuerta.mp4",
  },
];

export const about = {
  name: "Alejandro Guerrero",
  bio: "Web Developer from San Jose, Costa Rica. Photographer, Musician and sometimes Barista.",
  email: "alegue17@gmail.com",
  instagram: {
    handle: "@alejandroguerreroag",
    url: "https://instagram.com/alejandroguerreroag",
  },
};
