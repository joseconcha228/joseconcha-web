import { sceneDataUri } from "./visuals.js";

export function demoSeedRsvps() {
  return [
    {
      id: "rsvp-seed-1",
      nombre: "Camila Riquelme",
      asistencia: "iglesia-fiesta",
      acompanantes: 1,
      menu: "Menú normal",
      alergias: "",
      createdAt: "2027-02-01T15:00:00.000Z",
    },
    {
      id: "rsvp-seed-2",
      nombre: "Andrés Paredes",
      asistencia: "solo-iglesia",
      acompanantes: 0,
      menu: "Vegetariano",
      alergias: "Sin mariscos",
      createdAt: "2027-02-02T18:20:00.000Z",
    },
    {
      id: "rsvp-seed-3",
      nombre: "Familia Soto",
      asistencia: "no-puedo",
      acompanantes: 2,
      menu: "Menú normal",
      alergias: "",
      createdAt: "2027-02-03T12:10:00.000Z",
    },
    {
      id: "rsvp-seed-4",
      nombre: "Valentina Muñoz",
      asistencia: "iglesia-fiesta",
      acompanantes: 0,
      menu: "Vegano",
      alergias: "Sin gluten",
      createdAt: "2027-02-04T09:40:00.000Z",
    },
  ];
}

export function demoSeedPosts() {
  const entries = [
    ["invitacion", "Josefa A.", "Llegó el sobre dorado. ¡Nos vemos en marzo!", 28],
    ["invitacion", "Tía Rosa", "La invitación más linda que he recibido.", 19],
    ["iglesia", "Pedro L.", "San José se ve preciosa esta mañana.", 41],
    ["iglesia", "Mami de María", "Entrando con el corazón lleno.", 36],
    ["novios", "Ignacio V.", "La foto oficial con los novios. Qué emoción.", 64],
    ["novios", "Cata", "María brillaba. José no paraba de sonreír.", 52],
    ["fiesta", "DJ invitado", "Los Canelos ya está encendido.", 33],
    ["mesa", "Mesa 4", "Todos juntos antes del brindis.", 47],
    ["mesa", "Benja", "El centro de mesa quedó soñado.", 22],
    ["baile", "Fran", "Primera canción y nadie se quedó sentado.", 58],
    ["baile", "Pili", "La pista no da más.", 39],
    ["dj", "Nico", "Foto con el DJ, desafío cumplido.", 31],
    ["dj", "Los primos", "Sube el volumen, Concepción.", 27],
  ];

  return entries.map(([challengeId, guest, caption, likes], index) => ({
    id: `demo-post-${index + 1}`,
    guest,
    caption,
    challengeId,
    mediaType: "image",
    src: sceneDataUri(challengeId),
    likes,
    status: "approved",
    createdAt: new Date(Date.UTC(2027, 2, 14, 15, index * 7)).toISOString(),
    demoArt: true,
  }));
}

export function demoSeedComments() {
  return {
    "maria-y-jose:demo-post-5": [
      { id: "c1", guest: "María", text: "¡Los amo! Gracias por venir.", createdAt: "2027-03-14T18:00:00.000Z" },
      { id: "c2", guest: "José", text: "Esta foto va al álbum.", createdAt: "2027-03-14T18:04:00.000Z" },
    ],
    "maria-y-jose:demo-post-10": [
      { id: "c3", guest: "Cata", text: "Qué baile, por favor.", createdAt: "2027-03-14T23:10:00.000Z" },
    ],
  };
}
