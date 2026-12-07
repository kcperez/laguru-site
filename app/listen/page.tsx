import type { Metadata } from "next";
import ListenPage from "@/components/ListenPage";

export const metadata: Metadata = {
  title: "Listen",
  alternates: { canonical: "/listen" },
  description: "Stream La Guru on Spotify, Apple Music, YouTube Music, Tidal, Amazon Music and Deezer, including the album Agítese Bien Antes de Usar.",
};

export default function Listen() {
  return <ListenPage />;
}
