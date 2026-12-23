"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLocalized } from "@/context/LanguageContext";

const tours = [
  {
    slug: "lienzer-dolomiten-2027",
    banner: "/workshop/2027070104/banner.jpg",
    title: "Lienzer Dolomiten 01-04.07.2027.",
  },
];

export default function PhotoToursPage() {
  const l = useLocalized();

  return (
    <div className="min-h-screen bg-[#0A0C10] text-white">
      <Header />
      <main className="py-24">
        <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-white/60">{l({ en: "Photo Tours", de: "Fototouren", hu: "Fotótúrák" })}</p>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            {l({ en: "My Photo Hiking Tours", de: "Meine Foto-Wandertouren", hu: "Fotós gyalogtúráim" })}
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/72">
            {l({ en: "Join me on one of my public mountain adventures. I don't do workshops, I don't visit usually famous places, and I don't shoot 5 minutes distance from my car. If you come with me, you may explore places they are not very often in Instagram, but similar amazing, and you can hang your artwork on the wall at home. In the end you will watch your photos and think, how much you have worked for it, how difficult it was to reach the scenix spot, or how much you have fought with the weather, sleeping in public, hiking some intermediate elevation gain. I will never tell you what and how to shoot it, but I will always give hints about light, nature, composition and technique. If you need help, we'll always help each other taking off weight, setting your camera, lending you filter or tripod, like a big family.", de: "Kommen Sie mit auf eines meiner offenen Bergabenteuer. Ich halte keine Workshops ab, besuche in der Regel nicht die berühmten Spots und fotografiere auch nicht fünf Minuten vom Auto entfernt. Wenn Sie mit mir gehen, entdecken Sie vielleicht Orte, die auf Instagram selten auftauchen und doch genauso überwältigend sind – und am Ende hängt Ihr eigenes Kunstwerk bei Ihnen zu Hause an der Wand. Wenn Sie später Ihre Bilder ansehen, wissen Sie, wie viel Sie dafür gegeben haben: wie schwer der Weg zu diesem Aussichtspunkt war, wie Sie mit dem Wetter gerungen, im Lager geschlafen und die Höhenmeter bezwungen haben. Ich werde Ihnen nie vorschreiben, was und wie Sie fotografieren sollen, aber Tipps zu Licht, Natur, Komposition und Technik bekommen Sie immer. Und wenn Sie Hilfe brauchen, packen wir gemeinsam an: Wir nehmen einander Gewicht ab, helfen beim Einstellen der Kamera und leihen uns Filter oder Stativ – wie eine große Familie.", hu: "Csatlakozz hozzám egy-egy nyílt hegyi kalandra. Nem tartok workshopokat, általában nem a szokásos híres helyeket látogatom, és nem a kocsimtól 5 percnyire fotózom. Ha velem tartasz, olyan helyeket fedezhetsz fel, amelyek ritkán bukkannak fel az Instagramon, mégis ugyanolyan lenyűgözőek, és otthon a falra akaszthatod az alkotásodat. A végén a fotóidat nézve arra gondolsz majd, mennyit dolgoztál értük, milyen nehéz volt eljutni a látványos helyszínre, mennyit küzdöttél az időjárással, hogyan aludtál közös szálláson, és hogyan győzted le a közepes szintemelkedést. Sosem mondom meg, mit és hogyan fotózz, de mindig adok tippeket fényről, természetről, kompozícióról és technikáról. Ha segítségre van szükséged, mindig segítünk egymásnak a teher könnyítésében és a fényképezőgép beállításában, és kölcsönadjuk egymásnak a szűrőt vagy az állványt — mint egy nagy család." })}
          </p>

          <h2 className="mt-16 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
            {l({ en: "Upcoming Photo Hiking Tours:", de: "Die nächsten Foto-Wandertouren:", hu: "Következő fotós gyalogtúrák:" })}
          </h2>
        </div>

        <div className="mt-8 space-y-8">
          {tours.map((tour) => (
            <Link
              key={tour.slug}
              href={`/photo-tours/${tour.slug}`}
              className="group relative block aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]"
            >
              <Image
                src={tour.banner}
                alt={tour.title}
                fill
                priority
                sizes="100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/45" />
              <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                <h3 className="text-3xl font-bold uppercase tracking-[0.05em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-6xl">
                  {tour.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
