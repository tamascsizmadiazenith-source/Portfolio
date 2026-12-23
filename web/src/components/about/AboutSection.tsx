"use client";

import Image from "next/image";
import EditionNotice from "@/components/commerce/EditionNotice";
import { useLanguage, useLocalized } from "@/context/LanguageContext";

export default function AboutSection() {
  const { locale } = useLanguage();
  const hu = locale === "hu";
  const l = useLocalized();

  return (
    <section id="about" className="bg-[#0A0C10] py-24 text-white">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
        <div className="rounded-[36px] border border-white/10 bg-[#11131A] px-6 py-8 shadow-[0_30px_70px_rgba(0,0,0,0.32)] sm:px-8 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-white/60">
              {l({ en: "About the Artist", de: "Über den Künstler", hu: "A művészről" })}
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {l({ en: "Passion for alpine light and adventure.", de: "Leidenschaft für Alpenlicht und Abenteuer.", hu: "Szenvedély az alpesi fényért és a kalandért." })}
            </h2>
            <div className="mt-10 space-y-12 text-lg leading-8 text-white/72">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                <div className="space-y-6">
                  <div className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]/80">{l({ en: "Origins", de: "Wurzeln", hu: "Kezdetek" })}</div>
                  {locale === "de" ? (
                    <>
                      <p>
                        Ich bin <strong>Tamás Csizmadia</strong>, Berufsfotograf aus Ungarn – getragen von der Überzeugung <strong>„Klasse statt Masse“</strong> und dem steten Drang, mein Handwerk zu vollenden.
                      </p>
                      <p>
                        Mein Weg begann in der Informatik, wo ich tief in die Welt der Bildverarbeitung und der digitalen Bearbeitung eintauchte. 2013 wurde die Fotografie zu meiner Leidenschaft, und mit der ersten Spiegelreflexkamera 2014 gab es kein Zurück mehr: Ich lernte aus Büchern, in der Praxis, aus meinen Fehlern und von erfahrenen Profis.
                      </p>
                    </>
                  ) : hu ? (
                    <>
                      <p>
                        <strong>Csizmadia Tamás</strong> vagyok, magyar hivatásos fotográfus, akit a <strong>„minőség mindenekfelett”</strong> elve és a szakmai tudásom folyamatos csiszolása hajt.
                      </p>
                      <p>
                        Az utam a mérnökinformatikus szakmában kezdődött, ahol mély betekintést nyertem a képfeldolgozásba és a digitális szerkesztésbe. A fotózás 2013-ban vált szenvedélyemmé, majd a 2014-ben megvásárolt első DSLR-emmel teljesen elmerültem a hobbimban — könyvekből, gyakorlatból, hibáimból és tapasztalt szakemberek útmutatásából tanultam folyamatosan.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        I’m <strong>Tamás Csizmadia</strong>, a professional photographer from Hungary, driven by a strong belief in <strong>"quality over quantity"</strong> and a constant pursuit of mastery in my craft.
                      </p>
                      <p>
                        My journey began in computer engineering, where I developed a deep understanding of image processing and digital editing. Photography became my passion in 2013, and after purchasing my first DSLR in 2014, I fully immersed myself in learning the art through books, hands-on practice, mistakes, and guidance from experienced professionals.
                      </p>
                    </>
                  )}
                </div>
                <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0F1218] p-3 shadow-[0_25px_50px_rgba(0,0,0,0.24)]">
                  <div className="relative overflow-hidden rounded-[24px]">
                    <Image
                      src="/photos-web/about/TapovanTrek_25-09-23_2386.jpg"
                      alt="Artist portrait in the mountains"
                      width={3230}
                      height={4845}
                      className="h-full w-full object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
                <div className="order-2 space-y-6 lg:order-1">
                  <div className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]/80">{l({ en: "Mountain Practice", de: "Am Berg", hu: "Hegyi tapasztalat" })}</div>
                  {locale === "de" ? (
                    <>
                      <p>
                        Mein Herz schlägt für die Outdoor-Fotografie: dem Licht in den Bergen nachjagen, die raue Schönheit der Landschaft festhalten und Geschichten in den gewaltigsten Momenten der Natur erzählen. Ebenso reizt es mich, Menschen in extremer Umgebung und beim Actionsport zu porträtieren – beim Skateboarden, Klettern, Bouldern, auf dem Klettersteig oder auf dem Gletscher.
                      </p>
                      <p>
                        Um im Hochgebirge sicherer und souveräner zu arbeiten, habe ich 2022 in Grindelwald die Grundlagen des Bergsteigens erlernt und bin später dem Schweizer Alpen-Club beigetreten.
                      </p>
                      <p>
                        Meine Bilder spüren der stillen Spannung zwischen Gipfeln und Tälern nach – mit feinem Gespür für Licht, Struktur und verborgene alpine Landschaften.
                      </p>
                    </>
                  ) : hu ? (
                    <>
                      <p>
                        Legnagyobb szenvedélyem a szabadtéri/outdoor fotózás: a fény üldözése a hegyekben, a táj nyers szépségének megörökítése és történetek elmesélése a természet legelképesztőbb pillanatain keresztül. A tájak mellett ugyanúgy vonzanak az extrém környezetben és akciódús sportok közben — gördeszkázás, mászás, bouldering, via ferrata és gleccsertúrázás — készült portrék is.
                      </p>
                      <p>
                        Hogy magabiztosabban és biztonságosabban dolgozhassak alpesi környezetben, 2022-ben Grindelwaldban alapfokú hegymászóképzésen vettem részt, majd csatlakoztam a Svájci Alpesi Klubhoz.
                      </p>
                      <p>
                        Fotóim a magasságok és a völgyek közötti csendes feszültséget ragadják meg, erős hangsúlyt fektetve a fényre, a textúrára és a rejtett alpesi tájakra.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        My greatest passion lies in outdoor photography: chasing light in the mountains, capturing the raw beauty of landscapes, and telling stories through nature’s most spectacular moments. Alongside landscapes, I’m equally drawn to photographing people in extreme environments and action-driven sports such as skateboarding, climbing, bouldering, via ferrata, and glacier trekking.
                      </p>
                      <p>
                        To work more confidently and safely in alpine environments, I trained in basic mountaineering skills in 2022 in Grindelwald and later joined the Swiss Alpine Club.
                      </p>
                      <p>
                        My photography captures the quiet tension between heights and valleys, with a strong emphasis on light, texture, and hidden alpine landscapes.
                      </p>
                    </>
                  )}
                </div>
                <div className="order-1 overflow-hidden rounded-[30px] border border-white/10 bg-[#0F1218] p-3 shadow-[0_25px_50px_rgba(0,0,0,0.24)] lg:order-2 lg:mt-10">
                  <div className="relative overflow-hidden rounded-[24px]">
                    <Image
                      src="/photos-web/about/Spitzmeilen_18-08-25_1737-DxO_DeepPRIME XD2s aff.jpg"
                      alt="Artist portrait on alpine terrain"
                      width={4160}
                      height={6240}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6 border-t border-white/10 pt-10">
                <div className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]/80">{l({ en: "Recognition", de: "Auszeichnungen", hu: "Elismerések" })}</div>
                <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0F1218] p-3 shadow-[0_25px_50px_rgba(0,0,0,0.24)]">
                  <div className="relative overflow-hidden rounded-[24px]">
                    <Image
                      src="/photos-web/about/f1d00caca85e4b575f9e5bf8ef9b4b0a.JPEG"
                      alt="Alpine landscape from an award-winning shoot"
                      width={3071}
                      height={2048}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                {locale === "de" ? (
                  <>
                    <p>
                      Meine Arbeit wurde international ausgezeichnet. 2023 erhielt ich beim 5. Internationalen Fotosalon Sopianae in der Kategorie Open Color die <strong>FIAP-Goldmedaille</strong> für <em>„The Guardian of the Stars“</em> – ein Milchstraßenpanorama, entstanden auf 2.800 Metern über den Gletscherfeldern des Steingletschers in den Schweizer Alpen. Im selben Jahr erfüllte ich mir einen Lebenstraum: Ich reiste zum ersten Mal in den Himalaya und stand auf meinem ersten Alpengipfel, dem Piz Kesch.
                    </p>
                    <p>
                      2026 wurde mir der angesehene Ehrentitel <strong>AFIAP</strong> verliehen – seither darf ich mich offiziell Künstler der Fédération Internationale de l’Art Photographique nennen. Im selben Jahr brachte mir mein Milchstraßenbild <em>„The Citadel of Night“</em> den <strong>3. Platz</strong> unter den besten Fotografen Baden-Württembergs 2026 ein, und beim 14. Fotogipfel-Fotofestival gewann ich mit <em>„Towards into the Unknown“</em>, aufgenommen auf einer Gratüberschreitung am Piz Medel, den <strong>1. Preis</strong> in der DVF-Kategorie Abenteuer.
                    </p>
                    <p className="text-white/64">
                      Meine Werke richten sich an Sammler, Ausstellungen und Fine-Art-Räume, die starke Bildgeschichten und zeitlose Qualität suchen. Fotografie ist für mich mehr als das Erschaffen von Bildern – sie ist Abenteuer, Gefühl und das Band zwischen Mensch und Wildnis.
                    </p>
                  </>
                ) : hu ? (
                  <>
                    <p>
                      Munkásságomat nemzetközileg is elismerték. 2023-ban <strong>FIAP-aranyérmet</strong> nyertem az Open Color kategóriában az 5. Sopianae Nemzetközi Fotószalonon a <em>„The Guardian of the Stars”</em> című képemért — egy Tejút-panorámáért, amelyet 2800 méter magasan, a svájci Alpok Steingletscher gleccsermezői felett készítettem. Ugyanebben az évben valóra váltottam régi álmomat: először jártam a Himalájában, és megmásztam első alpesi csúcsomat, a Piz Keschet.
                    </p>
                    <p>
                      2026-ban elnyertem a rangos <strong>AFIAP</strong> címet, hivatalosan is a Nemzetközi Fotóművészeti Szövetség művészévé válva. Ugyanebben az évben <em>„The Citadel of Night”</em> című Tejút-fotómmal a <strong>3. helyezést</strong> értem el Baden-Württemberg 2026-os legjobb fotósai között, és <strong>1. helyezést</strong> értem el a DVF Abenteuer kategóriában a 14. Fotogipfel Fotófesztiválon a Piz Medel gerinctúráján készült <em>„Towards into the Unknown”</em> című fotómmal.
                    </p>
                    <p className="text-white/64">
                      Munkáimat gyűjtők, kiállítások és olyan fine art terek számára válogatom, amelyek erős vizuális történeteket és időtálló minőséget keresnek. Számomra a fotózás több, mint képek alkotása — kaland, érzelem, és az emberi tapasztalat és a vadon közötti kapcsolat.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      My work has been internationally recognized. In 2023, I was awarded the <strong>FIAP Gold Medal</strong> in the Open Color category at the 5th Sopianae International Photo Salon for my image <em>“The Guardian of the Stars”</em> — a Milky Way panorama captured at 2,800 meters above the Steingletscher glacier fields in the Swiss Alps. That same year, I fulfilled a lifelong dream by visiting the Himalayas for the first time and summiting my first Alpine peak, Piz Kesch.
                    </p>
                    <p>
                      In 2026, I earned the prestigious <strong>AFIAP</strong> distinction, officially becoming an Artist of the International Federation of Photographic Art. That same year, my Milky Way photograph <em>“The Citadel of Night”</em> earned me <strong>3rd place</strong> among Baden-Württemberg’s best photographers of 2026, and I won <strong>1st Prize</strong> in the DVF Abenteuer category at the 14th Fotogipfel Photo Festival with my photograph <em>“Towards into the Unknown”</em>, created during an alpine ridge traverse on Piz Medel.
                    </p>
                    <p className="text-white/64">
                      The work is curated for collectors, exhibitions, and fine art spaces that seek strong visual stories and timeless quality. For me, photography is more than creating images — it is about adventure, emotion, and the connection between human experience and the wild.
                    </p>
                  </>
                )}
                <EditionNotice />
                <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0F1218] p-3 shadow-[0_25px_50px_rgba(0,0,0,0.24)]">
                  <div className="relative overflow-hidden rounded-[24px]">
                    <Image
                      src="/photos-web/about/medal_3rd_place.jpg"
                      alt={l({ en: "3rd place medal — Baden-Württemberg's best photographers 2026", de: "Medaille für den 3. Platz – Baden-Württembergs beste Fotografen 2026", hu: "3. helyezés érme — Baden-Württemberg legjobb fotósai 2026" })}
                      width={2400}
                      height={1800}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
