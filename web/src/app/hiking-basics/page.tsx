"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage, useLocalized } from "@/context/LanguageContext";
import {
  difficultyLevels,
  gradeExamples,
  clothingStrategies,
  layeringBasics,
  layeringExamples,
  backpackLoading,
  backpackFit,
  poleBenefits,
  poleUsage,
} from "./content";

export default function HikingBasicsPage() {
  const { locale } = useLanguage();
  const l = useLocalized();

  return (
    <div className="min-h-screen bg-[#0A0C10] text-white">
      <Header />
      <main className="py-24">
        <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-white/60">{l({ en: "Reference", de: "Ratgeber", hu: "Segédlet" })}</p>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            {l({ en: "Hiking Basic Knowledge", de: "Kleines Wander-Einmaleins", hu: "Túrázási alapismeretek" })}
          </h1>

          {/* Table of contents */}
          <nav className="mt-10 rounded-[28px] border border-white/10 bg-[#11131A] p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]/80">{l({ en: "Table of contents", de: "Inhalt", hu: "Tartalomjegyzék" })}</p>
            <ul className="mt-4 space-y-2 text-base text-white/80">
              <li><a href="#difficulty" className="hover:text-[#D4AF37]">{l({ en: "Difficulty levels", de: "Schwierigkeitsgrade", hu: "Nehézségi szintek" })}</a></li>
              <li><a href="#clothing" className="hover:text-[#D4AF37]">{l({ en: "Clothing", de: "Kleidung", hu: "Ruházat" })}</a></li>
              <li><a href="#backpack" className="hover:text-[#D4AF37]">{l({ en: "Packing and wearing your backpack", de: "Rucksack richtig packen und tragen", hu: "A hátizsák csomagolása és viselése" })}</a></li>
              <li><a href="#poles" className="hover:text-[#D4AF37]">{l({ en: "Using trekking poles", de: "Mit Wanderstöcken unterwegs", hu: "A túrabot helyes használata" })}</a></li>
            </ul>
          </nav>

          {/* Difficulty levels */}
          <h2 id="difficulty" className="mt-20 scroll-mt-28 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
            {l({ en: "Difficulty levels", de: "Schwierigkeitsgrade", hu: "Nehézségi szintek" })}
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/72">
            {l({ en: "Mountain and alpine hikes are commonly graded T1–T6, a scale describing trail condition, exposure and the experience required.", de: "Berg- und Alpinwanderungen werden meist nach der Skala T1–T6 bewertet. Sie beschreibt den Zustand des Weges, die Ausgesetztheit und die nötige Erfahrung.", hu: "A hegyi és alpesi túrákat általában T1–T6 skálán osztályozzák, amely az útvonal állapotát, az exponáltságot és a szükséges tapasztalatot írja le." })}
          </p>
          <div className="mt-8 space-y-6">
            {difficultyLevels[locale].map((level) => (
              <div key={level.grade} className="rounded-[28px] border border-white/10 bg-[#11131A] p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">{level.grade}</span>
                  <h3 className="text-xl font-semibold text-white">{level.title}</h3>
                  <span className="text-xs uppercase tracking-[0.2em] text-white/40">{l({ en: "Marker", de: "Markierung", hu: "Jelölés" })}: {level.marker}</span>
                </div>
                <p className="mt-3 text-base leading-7 text-white/72"><strong className="text-white">{l({ en: "Trail/terrain", de: "Weg/Gelände", hu: "Útvonal/terep" })}:</strong> {level.terrain}</p>
                <p className="mt-2 text-base leading-7 text-white/72"><strong className="text-white">{l({ en: "Requirements", de: "Anforderungen", hu: "Követelmények" })}:</strong> {level.requirements}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <p className="text-sm uppercase tracking-[0.3em] text-white/50">{l({ en: "Examples", de: "Beispiele", hu: "Példák" })}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7 text-white/72">
              {gradeExamples[locale].map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
          </div>

          {/* Clothing */}
          <h2 id="clothing" className="mt-20 scroll-mt-28 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
            {l({ en: "Clothing", de: "Kleidung", hu: "Ruházat" })}
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/72">
            {l({ en: "Keep these strategies in mind when putting together the ideal hiking outfit:", de: "Behalten Sie diese Grundsätze im Kopf, wenn Sie Ihr ideales Wanderoutfit zusammenstellen:", hu: "Tartsd szem előtt ezeket a stratégiákat az ideális túraöltözet összeállításakor:" })}
          </p>
          <div className="mt-6 space-y-6">
            {clothingStrategies[locale].map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-base leading-7 text-white/72">{item.text}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-12 text-xl font-semibold text-white">{l({ en: "Layering basics", de: "Das Schichtenprinzip", hu: "A rétegezés alapjai" })}</h3>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "To understand how to layer clothing for outdoor activities, it helps to know the function of each layer:", de: "Um bei Aktivitäten im Freien richtig zu schichten, hilft es zu wissen, was jede Schicht leistet:", hu: "Ahhoz, hogy megértsd, hogyan rétegezd a ruházatod szabadtéri tevékenységekhez, érdemes ismerni az egyes rétegek funkcióját:" })}
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-white/72">
            {layeringBasics[locale].map((layer) => (
              <li key={layer.name}><strong className="text-white">{layer.name}:</strong> {layer.text}</li>
            ))}
          </ul>
          <p className="mt-4 text-base leading-7 text-white/72">
            {l({ en: "Even if you don't wear all three layers at the start, it's worth bringing them along every time — you can take a layer off if you get warm, but you can't put on layers you didn't bring.", de: "Auch wenn Sie nicht mit allen drei Schichten starten, nehmen Sie sie immer mit – ausziehen können Sie eine, wenn Ihnen warm wird, aber anziehen können Sie nichts, was zu Hause liegt.", hu: "Még ha nem is veszed fel mind a három réteget indulásnál, érdemes mindig magaddal vinni őket — egy réteget levehetsz, ha melegebb lesz, de olyat, amit nem hoztál magaddal, nem tudsz felvenni." })}
          </p>

          <h3 className="mt-12 text-xl font-semibold text-white">{l({ en: "Layering examples for cold, rainy and hot weather", de: "Beispiele für kaltes, nasses und heißes Wetter", hu: "Rétegezési példák hideg, esős és meleg időre" })}</h3>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "We're often asked how to layer for specific weather conditions. Weather-based suggestions can ignore important factors like activity level and personal metabolism, but the examples below suit a hypothetical person who doesn't run especially hot or cold, heading out on a moderate half-day hike:", de: "Ich werde oft gefragt, wie man sich bei bestimmtem Wetter schichtweise anzieht. Empfehlungen nach Wetterlage übersehen leicht wichtige Faktoren wie Anstrengung und persönlichen Stoffwechsel. Die folgenden Beispiele passen aber zu einem gedachten Menschen, der weder besonders verfroren noch hitzig ist und zu einer mittelschweren Halbtageswanderung aufbricht:", hu: "Gyakran kérdezik tőlem, hogyan érdemes rétegezni adott időjárási körülmények között. Az időjárás alapú javaslatok figyelmen kívül hagyhatnak olyan fontos tényezőket, mint az aktivitási szint és a személyes anyagcsere, de az alábbi példák egy olyan hipotetikus személyre illenek, aki nem különösebben fázós, és nem is melegszik ki könnyen, és egy közepes nehézségű, félnapos gyalogtúrára indul:" })}
          </p>
          <ul className="mt-4 space-y-3 text-base leading-7 text-white/72">
            {layeringExamples[locale].map((example) => (
              <li key={example.weather}><strong className="text-white">{example.weather}:</strong> {example.text}</li>
            ))}
          </ul>
          <p className="mt-4 text-base leading-7 text-white/72">
            {l({ en: "For every layer you can choose from dozens of alternatives — the key is to pick options that best suit your destination, activity and budget. Take time to adjust your layers as conditions change: shed the shell once rain and wind stop, add a mid layer if the hiking itself isn't keeping you warm enough, and many people put on a mid and/or outer layer at rest stops to avoid cooling down.", de: "Für jede Schicht gibt es Dutzende Alternativen – entscheidend ist, was zu Ihrem Ziel, Ihrem Vorhaben und Ihrem Budget passt. Nehmen Sie sich Zeit, unterwegs nachzujustieren: Ziehen Sie die Hardshell aus, sobald Regen und Wind nachlassen, ziehen Sie eine Mittelschicht an, wenn das Gehen allein nicht warm genug hält, und viele streifen bei der Rast eine Mittel- und/oder Außenschicht über, um nicht auszukühlen.", hu: "Minden réteghez több tucat alternatíva közül választhatsz — a lényeg, hogy olyan opciókat válassz, amelyek leginkább illenek az úti célodhoz, a tevékenységedhez és a költségvetésedhez. Szánj időt a rétegek igazítására, ahogy a körülmények változnak: vedd le a héjréteget, amint eláll az eső és a szél, adj hozzá egy középréteget, ha maga a gyaloglás nem tart eléggé melegen, és sokan a pihenőknél vesznek fel egy közép- és/vagy külső réteget, hogy ne hűljenek le." })}
          </p>

          <h3 className="mt-12 text-xl font-semibold text-white">{l({ en: "Base layer: moisture management", de: "Basisschicht: Feuchtigkeit ableiten", hu: "Alsóréteg: nedvességkezelés" })}</h3>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "The base layer, worn directly against your skin, moves sweat away from your body — also called \"wicking\". In cool or cold weather, moisture-wicking base layers are essential to keep your skin dry, which helps prevent chills or, worse, hypothermia. Common fabrics include synthetics like polyester and nylon, or natural fibers like merino wool and silk; each differs slightly in wicking, drying speed, odor resistance and durability, so personal preference often decides. Weights typically range from lightweight to heavyweight (sometimes even \"ultralight\" or \"expedition weight\") — heavier fabrics tend to run warmer, though warmth isn't the base layer's primary job. In hot weather, long underwear may not sound appealing, but dry skin is more comfortable in any conditions; look for summer shirts that wick moisture, and note that cotton, best avoided in winter, can be fine on a super dry, hot summer day.", de: "Die Basisschicht liegt direkt auf der Haut und transportiert den Schweiß vom Körper weg – im Englischen „wicking“ genannt. Bei kühlem oder kaltem Wetter ist sie unverzichtbar, damit die Haut trocken bleibt; das schützt vor dem Frösteln und schlimmstenfalls vor Unterkühlung. Verbreitet sind Kunstfasern wie Polyester und Nylon oder Naturfasern wie Merinowolle und Seide. Sie unterscheiden sich ein wenig darin, wie sie Feuchtigkeit ableiten, wie schnell sie trocknen, wie geruchsarm und haltbar sie sind – oft entscheidet der Geschmack. Die Stoffstärke reicht meist von leicht bis schwer (manchmal bis „ultraleicht“ oder „Expedition“). Schwerere Stoffe halten in der Regel wärmer, auch wenn Wärmen nicht die Hauptaufgabe der Basisschicht ist. Lange Unterwäsche klingt im Sommer wenig verlockend, doch trockene Haut ist immer angenehmer. Suchen Sie nach Sommershirts, die Feuchtigkeit ableiten – und die im Winter verpönte Baumwolle kann an einem knochentrockenen, heißen Sommertag durchaus in Ordnung sein.", hu: "Az alsóréteg, amelyet közvetlenül a bőrödön viselsz, elvezeti a verejtéket a testedről — ezt hívjuk „wickingnek”. Hűvös vagy hideg időben a nedvességelvezető alsóréteg elengedhetetlen ahhoz, hogy a bőröd száraz maradjon, ami segít megelőzni a lehűlést vagy rosszabb esetben a hipotermiát. Gyakori anyagok a szintetikus poliészter és nejlon, vagy a természetes szálak, mint a merinógyapjú és a selyem; mindegyik kicsit másképp teljesít nedvességelvezetésben, száradási sebességben, szagállóságban és tartósságban, így gyakran a személyes preferencia dönt. A súlyuk jellemzően könnyűtől nehézig terjed (néha „ultralight” vagy „expedíciós” súlyig) — a nehezebb anyagok általában melegebbek, bár a melegen tartás nem az alsóréteg elsődleges feladata. Meleg időben a hosszú alsónemű nem hangzik vonzónak, de a száraz bőr bármilyen körülmények között kényelmesebb; keress nedvességelvezető nyári pólókat, és vedd figyelembe, hogy a télen kerülendő pamut egy szuperszáraz, meleg nyári napon megfelelő lehet." })}
          </p>

          <h3 className="mt-12 text-xl font-semibold text-white">{l({ en: "Mid layer: insulation", de: "Mittelschicht: Isolation", hu: "Középréteg: szigetelés" })}</h3>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "The insulating mid layer helps retain the heat your body generates — the more effectively it traps that heat, the warmer you'll be. As with base layers, there's a wide range of synthetic and natural materials; thicker or puffier layers are generally warmer, though the efficiency of the insulation matters too. Common choices include polyester fleece (light, mid and heavyweight — often marketed as 100, 200 and 300 weight), which stays warm even when wet and dries quickly and breathes well, though wind can cut through it, so a shell layer is needed on top; down jackets, which compress well for easy packing and offer the best warmth-to-weight ratio (rated by fill power, roughly 450–900), though down loses its insulating power when wet; and synthetic insulated jackets, which don't compress as well as down but keep insulating even when wet, making them a popular choice in rainy conditions.", de: "Die wärmende Mittelschicht hält die Wärme fest, die Ihr Körper erzeugt – je besser ihr das gelingt, desto wärmer haben Sie es. Wie bei der Basisschicht gibt es eine große Auswahl an Kunst- und Naturmaterialien. Dickere, bauschigere Schichten sind meist wärmer, doch auch die Güte der Isolation zählt. Beliebt ist Polyesterfleece (leicht, mittel und schwer – oft als 100er, 200er und 300er vermarktet): Es wärmt auch nass, trocknet schnell und atmet gut, lässt aber den Wind durch, weshalb eine Außenschicht darüber gehört. Daunenjacken lassen sich klein verpacken und bieten das beste Verhältnis von Wärme zu Gewicht (angegeben als Bauschkraft, etwa 450–900), verlieren allerdings nass ihre Isolation. Jacken mit Kunstfaserfüllung lassen sich nicht ganz so klein packen, wärmen aber auch feucht und sind deshalb bei Regenwetter eine gute Wahl.", hu: "A szigetelő középréteg segít megtartani a tested által termelt hőt — minél hatékonyabban zárja be azt a hőt, annál melegebbed lesz. Az alsórétegekhez hasonlóan itt is széles a szintetikus és természetes anyagok választéka; a vastagabb vagy pihésebb rétegek általában melegebbek, bár a szigetelés hatékonysága is számít. Gyakori választás a poliészter polár (könnyű, közepes és nehéz súlyú — gyakran 100-as, 200-as és 300-as súlyként hirdetve), amely nedvesen is melegen tart, gyorsan szárad és jól szellőzik, bár a szél átfújhat rajta, ezért felette héjrétegre van szükség; a pehelydzsekik, amelyek jól összenyomhatók könnyű csomagolás céljából, és a legjobb melegség/súly arányt nyújtják (a kitöltési erő, azaz fill power alapján, nagyjából 450–900 között), bár a pehely nedvesen elveszíti szigetelőképességét; és a szintetikus szigetelésű dzsekik, amelyek nem nyomhatók össze olyan jól, mint a pehely, de nedvesen is szigetelnek, ezért esős körülmények között népszerű választás." })}
          </p>

          <h3 className="mt-12 text-xl font-semibold text-white">{l({ en: "Outer layer: rain and wind protection", de: "Außenschicht: Schutz vor Regen und Wind", hu: "Külső réteg: eső- és szélvédelem" })}</h3>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "The outer layer (or shell) protects you from wind, rain and snow, ranging from high-performance mountaineering jackets to simple windbreakers. Most allow at least some sweat to evaporate and carry a durable water-repellent (DWR) coating that beads water off the fabric surface. The shell is critical in stormy weather, since wind and water reaching your inner layers can quickly cause serious chilling. Shells generally fall into a few categories: waterproof/breathable jackets, the most functional (and most expensive) choice, best for stormy conditions, with pricier models usually keeping you drier and lasting longer; water-resistant/breathable jackets, better suited to drizzle, wind and high activity levels, cheaper and typically made from tightly-woven nylon or polyester that blocks light wind and rain; softshell jackets, which prioritize breathability, often combining stretch fabrics with light rain and wind protection plus mild insulation, effectively merging two layers into one; and waterproof/non-breathable shells, basic shells suited to rainy days with little or no activity (e.g. fishing or sightseeing), typically coated nylon that's water- and windproof but will leave your inner layers damp with sweat if you exert yourself while wearing one.", de: "Die Außenschicht (oder Shell) schützt vor Wind, Regen und Schnee – von der Hochleistungs-Bergjacke bis zur einfachen Windjacke. Die meisten lassen zumindest etwas Schweiß entweichen und haben eine dauerhaft wasserabweisende Imprägnierung (DWR), von der das Wasser abperlt. Bei Sturm ist sie entscheidend, denn Wind und Nässe, die bis zu den inneren Schichten vordringen, kühlen rasch gefährlich aus. Grob gibt es vier Arten: wasserdichte, atmungsaktive Jacken, die vielseitigste (und teuerste) Wahl für stürmische Bedingungen, wobei hochwertige Modelle meist trockener halten und länger leben; wasserabweisende, atmungsaktive Jacken für Nieselregen, Wind und schweißtreibende Aktivitäten, günstiger und meist aus dicht gewebtem Nylon oder Polyester, das leichten Wind und Regen abhält; Softshells, bei denen die Atmungsaktivität im Vordergrund steht, oft aus dehnbarem Material mit leichtem Wetterschutz und etwas Isolation – zwei Schichten in einer; und wasserdichte, nicht atmungsaktive Jacken für Regentage mit wenig Bewegung (etwa beim Angeln oder Stadtbummel), meist aus beschichtetem Nylon, das Wasser und Wind abhält, unter dem Sie aber bei Anstrengung im eigenen Schweiß stehen.", hu: "A külső réteg (vagy héj) véd a széltől, esőtől és hótól, a nagy teljesítményű hegymászódzsekiktől az egyszerű szélkabátokig terjedő skálán. A legtöbb legalább némi verejték elpárolgását engedi, és tartós vízlepergető (DWR) bevonattal rendelkezik, amely lepergeti a vizet a felületről. A héj kritikus fontosságú viharos időben, mivel a belső rétegeidet érő szél és víz gyorsan komoly lehűlést okozhat. A héjak jellemzően néhány kategóriába sorolhatók: vízálló/lélegző dzsekik, a legfunkcionálisabb (és legdrágább) választás, viharos körülményekhez a legjobb, a drágább modellek általában szárazabban tartanak és tovább kitartanak; vízlepergető/lélegző dzsekik, amelyek inkább szitáló esőhöz, szélhez és magas aktivitási szinthez illenek, olcsóbbak, jellemzően szorosan szőtt nejlonból vagy poliészterből készülnek, amely blokkolja az enyhe szelet és esőt; softshell dzsekik, amelyek a lélegzőképességet helyezik előtérbe, gyakran rugalmas anyagokat kombinálva enyhe eső- és szélvédelemmel, valamint némi szigeteléssel, két réteget egyesítve egybe; és vízálló/nem lélegző héjak, alapvető héjak esős, kevés mozgással járó napokra (pl. horgászat vagy városnézés), jellemzően bevonatos nejlonból, amely víz- és szélálló, de ha megerőlteted magad benne, a belső rétegeid nedvesek maradnak a verejtéktől." })}
          </p>

          {/* Backpack */}
          <h2 id="backpack" className="mt-20 scroll-mt-28 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
            {l({ en: "Packing and wearing your backpack", de: "Rucksack richtig packen und tragen", hu: "A hátizsák csomagolása és viselése" })}
          </h2>
          <h3 className="mt-6 text-xl font-semibold text-white">{l({ en: "Pack smart", de: "Klug packen", hu: "Csomagolj okosan" })}</h3>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "There are really two important rules when packing a backpack:", de: "Beim Rucksackpacken gibt es eigentlich nur zwei wichtige Regeln:", hu: "Valójában két fontos szabály van a hátizsák csomagolásakor:" })}
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-7 text-white/72">
            <li>{l({ en: "Keep the heaviest items closest to the center of your back.", de: "Das Schwerste gehört möglichst nah an die Mitte Ihres Rückens.", hu: "A legnehezebb tárgyakat tartsd a hátad közepéhez legközelebb." })}</li>
            <li>{l({ en: "Keep items you'll need urgently during the hike within easy reach.", de: "Was Sie unterwegs dringend brauchen könnten, muss griffbereit sein.", hu: "A túra közben sürgősen szükséges tárgyakat tartsd könnyen elérhető helyen." })}</li>
          </ol>
          <p className="mt-4 text-base leading-7 text-white/72">
            {l({ en: "Why does this matter? A poorly packed backpack distributes weight badly: the pack's center of gravity (wherever the heaviest items sit) ends up far from your body's center of gravity (the middle of your back). This constantly pulls you off balance, causing extra fatigue — and a tired body losing its balance on dangerous terrain can turn into a genuinely life-threatening situation.", de: "Warum ist das so wichtig? Ein schlecht gepackter Rucksack verteilt das Gewicht ungünstig: Sein Schwerpunkt (dort, wo die schwersten Dinge liegen) rückt weit weg von Ihrem eigenen (der Mitte Ihres Rückens). Das zieht Sie ständig aus der Balance und kostet Kraft – und wenn ein erschöpfter Körper in gefährlichem Gelände das Gleichgewicht verliert, kann das wirklich lebensbedrohlich werden.", hu: "Miért számít ez? Egy rosszul csomagolt hátizsák egyenetlenül osztja el a súlyt: a hátizsák súlypontja (bárhol is vannak a legnehezebb tárgyak) messze kerül a tested súlypontjától (a hátad közepétől). Ez folyamatosan kibillent az egyensúlyból, extra fáradtságot okozva — és ha egy fáradt ember veszélyes terepen veszíti el az egyensúlyát, az valóban életveszélyes lehet." })}
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-white/72">
            {backpackLoading[locale].map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>

          <h3 className="mt-12 text-xl font-semibold text-white">{l({ en: "So many straps and buckles — what are they for?", de: "All die Riemen und Schnallen – wozu sind sie gut?", hu: "Ennyi pánt és csat — mire valók?" })}</h3>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "Beginner hikers often get tangled in all the straps, or try to ignore them, assuming any backpack will fit well enough and that adjusting it isn't worth the effort for a short walk. Experienced hikers know that a properly fitted and adjusted backpack saves a lot of unnecessary fatigue. A typical modern hiking backpack has 2 pairs of straps and 2 pairs of adjustable buckles:", de: "Wer mit dem Wandern beginnt, verheddert sich oft in all den Riemen oder ignoriert sie einfach, in der Annahme, jeder Rucksack sitze schon irgendwie und für eine kurze Runde lohne das Einstellen nicht. Erfahrene wissen: Ein gut sitzender, richtig eingestellter Rucksack erspart viel unnötige Mühe. Ein typischer moderner Wanderrucksack hat 2 Paar Gurte und 2 Paar verstellbare Schnallen:", hu: "A kezdő túrázók gyakran belegabalyodnak az összes pántba, vagy megpróbálják figyelmen kívül hagyni őket, feltételezve, hogy bármelyik hátizsák elég jól illeszkedik, és hogy egy rövid sétához nem éri meg beállítani. A tapasztalt túrázók tudják, hogy egy megfelelően illesztett és beállított hátizsák sok felesleges fáradtságtól kímél meg. Egy tipikus modern túrahátizsáknak 2 pár pántja és 2 pár állítható csatja van:" })}
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-7 text-white/72">
            {backpackFit[locale].map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>

          {/* Trekking poles */}
          <h2 id="poles" className="mt-20 scroll-mt-28 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
            {l({ en: "Using trekking poles correctly", de: "Mit Wanderstöcken richtig unterwegs", hu: "A túrabot helyes használata" })}
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/72">{l({ en: "A trekking pole is a helpful companion in several ways — it:", de: "Ein Wanderstock ist in vielerlei Hinsicht ein treuer Begleiter – er:", hu: "A túrabot sokféleképpen hasznos társ — a bot:" })}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-white/72">
            {poleBenefits[locale].map((benefit, i) => (
              <li key={i}>{benefit}</li>
            ))}
          </ul>

          <h3 className="mt-10 text-xl font-semibold text-white">{l({ en: "Adjusting the length", de: "Die richtige Länge", hu: "A hossz beállítása" })}</h3>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "Grip the pole with your shoulder relaxed and your elbow at a right angle — that's the ideal hand height, so adjust the pole length to match. Some poles have a fixed length (mostly ski and orienteering poles); if so, buy one already at the right length, though these are less suited to hiking and trekking.", de: "Halten Sie den Stock mit lockerer Schulter und rechtwinklig gebeugtem Ellbogen – das ist die ideale Griffhöhe, darauf stellen Sie die Länge ein. Manche Stöcke haben eine feste Länge (vor allem Ski- und Orientierungslaufstöcke). Dann kaufen Sie gleich die passende, wobei sie sich fürs Wandern und Trekking weniger eignen.", hu: "Fogd meg a botot ellazított vállal és derékszögben behajlított könyökkel — ez az ideális kézmagasság, ehhez igazítsd a bot hosszát. Néhány botnak fix hossza van (főleg a sí- és tájfutóbotoknak); ha ilyet választasz, vegyél olyat, amely eleve a megfelelő hosszúságú, bár ezek kevésbé alkalmasak gyalog- és trekkingtúrákhoz." })}
          </p>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "Pole materials are typically traditional wood, aluminum, or carbon (carbon-fiber epoxy composite). Traditional wood poles are fairly heavy and not very practical, but better than nothing in a pinch. Aluminum poles are affordably priced and perfectly fine for the average hiker. Carbon poles are an investment in the hobby — lighter and better at absorbing vibration, but you'll need to dig deeper into your pocket at the shop.", de: "Stöcke bestehen meist aus Holz, Aluminium oder Carbon (kohlenstofffaserverstärktem Kunststoff). Der klassische Holzstock ist recht schwer und wenig praktisch, im Notfall aber besser als nichts. Aluminiumstöcke sind erschwinglich und für die meisten völlig ausreichend. Carbonstöcke sind eine Investition ins Hobby – leichter und vibrationsdämpfender, doch an der Kasse greifen Sie tiefer in die Tasche.", hu: "A botok anyaga jellemzően hagyományos fa, alumínium vagy karbon (karbonszálas epoxi kompozit). A hagyományos fa botok elég nehezek és nem túl praktikusak, de szükség esetén jobbak a semminél. Az alumínium botok megfizethető árúak, és tökéletesen megfelelnek az átlagos túrázónak. A karbon botok befektetést jelentenek a hobbiba — könnyebbek és jobban elnyelik a rezgést, de mélyebben a zsebedbe kell nyúlnod az üzletben." })}
          </p>
          <p className="mt-3 text-base leading-7 text-white/72">
            {l({ en: "Beyond fixed-length poles, there are also folding and telescopic versions: telescopic poles handle load better, while folding poles pack smaller — really a matter of personal preference.", de: "Neben Stöcken mit fester Länge gibt es Falt- und Teleskopstöcke: Teleskopstöcke sind belastbarer, Faltstöcke kleiner zu verpacken – am Ende reine Geschmackssache.", hu: "A fix hosszúságú botokon kívül léteznek összecsukható és teleszkópos változatok is: a teleszkópos botok jobban bírják a terhelést, míg az összecsukhatók kisebbre pakolhatók — igazából ízlés kérdése." })}
          </p>

          <h3 className="mt-10 text-xl font-semibold text-white">{l({ en: "How to use it on the trail", de: "So setzen Sie ihn unterwegs ein", hu: "Hogyan használd az ösvényen" })}</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-white/72">
            {poleUsage[locale].map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>

          <p className="mt-12 text-sm text-white/40">
            {l({ en: "Source for the clothing chapters: Rei.com", de: "Quelle der Kapitel zur Kleidung: Rei.com", hu: "Forrás a ruházati fejezetekhez: Rei.com" })}
          </p>

          <div className="mt-16 flex justify-center">
            <Link
              href="/photo-tours"
              className="rounded-2xl bg-[#D4AF37] px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#0A0C10] transition hover:bg-[#e2c15a]"
            >
              {l({ en: "Back to Photo Tours", de: "Zurück zu den Fototouren", hu: "Vissza a fotós túrákhoz" })}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
