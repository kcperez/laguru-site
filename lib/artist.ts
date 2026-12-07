export const SITE_URL = "https://lagurumusic.com";

export const ARTIST = {
  name: "La Guru",
  alternateNames: ["LA GURU", "La Gurú", "La Guru del Sabor"],
  description:
    "La Guru is a Colombian Latin hip-hop and R&B artist from Pereira, based in Miami. Over 13 years she has built her own sound, fusing Latin hip-hop, R&B and salsa. Karol G noticed her with \"Perra Melancólica\", she performed during the Mañana Será Bonito era, and she has worked with Maluma, Manuel Turizo and Anitta.",
  genres: ["Latin hip-hop", "R&B", "Latin urban", "Salsa"],
  image: "/images/laguru-crouch-new.jpg",
  email: "info@lagurumusic.com",
  sameAs: [
    "https://open.spotify.com/artist/5t4bsXVxbRW0nxuCPuNuxz",
    "https://music.apple.com/us/artist/la-guru/1498668188",
    "https://www.youtube.com/@lagurumusic",
    "https://www.instagram.com/laguru",
    "https://www.tiktok.com/@lagurumusic",
    "https://www.tiktok.com/@lagurudelsabor",
    "https://x.com/lagurudelsabor",
    "https://www.facebook.com/lagurudelsabor/",
  ],
};

export const ALBUM = {
  name: "Agítese Bien Antes de Usar",
  datePublished: "2026-06-18",
  url: "https://music.apple.com/us/album/6776343117",
  tracks: [
    "La Premiere",
    "FRENLY",
    "Estoy Bien (Interlude)",
    "Paro al Corazón",
    "Pereke",
    "Metale Moral",
    "KTB",
  ],
};

export function artistJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MusicGroup",
        "@id": `${SITE_URL}/#artist`,
        name: ARTIST.name,
        alternateName: ARTIST.alternateNames,
        url: SITE_URL,
        image: `${SITE_URL}${ARTIST.image}`,
        description: ARTIST.description,
        genre: ARTIST.genres,
        foundingLocation: { "@type": "Place", name: "Pereira, Colombia" },
        location: { "@type": "Place", name: "Miami, Florida" },
        email: ARTIST.email,
        sameAs: ARTIST.sameAs,
        album: { "@id": `${SITE_URL}/#album` },
      },
      {
        "@type": "MusicAlbum",
        "@id": `${SITE_URL}/#album`,
        name: ALBUM.name,
        datePublished: ALBUM.datePublished,
        byArtist: { "@id": `${SITE_URL}/#artist` },
        albumProductionType: "https://schema.org/StudioAlbum",
        numTracks: ALBUM.tracks.length,
        sameAs: [ALBUM.url],
        track: {
          "@type": "ItemList",
          numberOfItems: ALBUM.tracks.length,
          itemListElement: ALBUM.tracks.map((name, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "MusicRecording",
              name,
              byArtist: { "@id": `${SITE_URL}/#artist` },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "La Guru",
        inLanguage: ["en", "es"],
        publisher: { "@id": `${SITE_URL}/#artist` },
      },
    ],
  };
}
