export interface Project {
  id: number;
  title: string;
  url: string;
  video: string;
  videos?: string[];
  mobileVideos?: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "MELISSA GUERRERO",
    url: "https://www.meliguerrero.com",
    video: "/videos/meliguerrero.mp4",
    videos: [
      "/videos/meliguerrero/meliguerrero-1.webm",
      "/videos/meliguerrero/meliguerrero-2.webm",
      "/videos/meliguerrero/meliguerrero-3.webm",
    ],
    mobileVideos: [
      "/videos/meliguerrero/mobile/meliguerrero-mobile-1.webm",
      "/videos/meliguerrero/mobile/meliguerrero-mobile-2.webm",
      "/videos/meliguerrero/mobile/meliguerrero-mobile-3.webm",
    ],
  },
  {
    id: 2,
    title: "Kevin Rosales",
    url: "https://www.kevrosales.com",
    video: "/videos/kevrosales.mp4",
    videos: [
      "/videos/kevrosales/kevrosales-1.webm",
      "/videos/kevrosales/kevrosales-2.webm",
      "/videos/kevrosales/kevrosales-3.webm",
    ],
    mobileVideos: [
      "/videos/kevrosales/mobile/kevrosales-mobile-1.webm",
      "/videos/kevrosales/mobile/kevrosales-mobile-2.webm",
      "/videos/kevrosales/mobile/kevrosales-mobile-3.webm",
    ],
  },
  {
    id: 3,
    title: "SEBASTIAN BLANCO",
    url: "https://www.sebastianblanco.com",
    video: "/videos/sebastianblanco.mp4",
    videos: [
      "/videos/sebastianblanco/sebastianblanco-1.webm",
      "/videos/sebastianblanco/sebastianblanco-2.webm",
      "/videos/sebastianblanco/sebastianblanco-3.webm",
      "/videos/sebastianblanco/sebastianblanco-4.webm",
    ],
    mobileVideos: [
      "/videos/sebastianblanco/mobile/sebastianblanco-mobile-1.webm",
      "/videos/sebastianblanco/mobile/sebastianblanco-mobile-2.webm",
      "/videos/sebastianblanco/mobile/sebastianblanco-mobile-3.webm",
    ],
  },
  {
    id: 4,
    title: "SEBAS COTO",
    url: "https://www.sebascoto.com",
    video: "/videos/sebascoto.mp4",
    videos: [
      "/videos/sebascoto/sebascoto-1.webm",
      "/videos/sebascoto/sebascoto-2.webm",
      "/videos/sebascoto/sebascoto-3.webm",
      "/videos/sebascoto/sebascoto-4.webm",
      "/videos/sebascoto/sebascoto-5.webm",
    ],
    mobileVideos: [
      "/videos/sebascoto/mobile/sebascoto-mobile-1.webm",
      "/videos/sebascoto/mobile/sebascoto-mobile-2.webm",
      "/videos/sebascoto/mobile/sebascoto-mobile-3.webm",
      "/videos/sebascoto/mobile/sebascoto-mobile-4.webm",
    ],
  },
  {
    id: 5,
    title: "Maria Huerta",
    url: "https://www.mariahuerta.com",
    video: "/videos/mariahuerta.mp4",
    videos: [
      "/videos/mariahuerta/mariahuerta-1.webm",
      "/videos/mariahuerta/mariahuerta-2.webm",
      "/videos/mariahuerta/mariahuerta-3.webm",
      "/videos/mariahuerta/mariahuerta-4.webm",
    ],
    mobileVideos: [
      "/videos/mariahuerta/mobile/mariahuerta-mobile-1.webm",
      "/videos/mariahuerta/mobile/mariahuerta-mobile-2.webm",
    ],
  },
];

export const about = {
  name: "Alejandro Guerrero",
  bio: "Alejandro Guerrero (b.1998) is a web developer from San Jose, Costa Rica. With experience working with big companies in multiple businesses, including financing, marketing, healthcare and gaming, I understand how stuff works behind-the-scenes during planning, development and deploying software. In the last years I've been developing websites for clients through Mexico, Costa Rica, Guatemala and United States, where they are part of the creative industry, working for fashion, music, commercial, narrative and film industries. I'm also a photographer, where I've learned about composition and framing subjects, telling stories and appreciating art through the eye. I apply my photography knowledge and web development skills through my websites during the design and development of each project to tell a story and show the world who the client is. I'm also a big music enjoyer, a car enthusiast and a true coffee lover, if you mind taking me to a coffee and listen to music or just to watch cars. :)",
  email: "alegue17@gmail.com",
  instagram: {
    handle: "@alejandroguerreroag",
    url: "https://instagram.com/alejandroguerreroag",
  },
};
