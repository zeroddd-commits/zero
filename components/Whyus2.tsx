import React from "react";
import Image from "next/image";

export default function Whyus() {
  return (
    <section className="mt-10 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* LEWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Czym jest <strong>usuwanie pluskiew</strong>?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                <strong>Usuwanie pluskiew</strong> to profesjonalna usługa polegająca na całkowitym zwalczaniu pluskiew domowych z mieszkań, domów, hoteli, akademików oraz innych obiektów.
                Pluskwy są wyjątkowo uciążliwymi pasożytami żywiącymi się ludzką krwią.
                Ukrywają się w łóżkach, materacach, ramach łóżek, listwach przypodłogowych, meblach oraz szczelinach ścian, dlatego ich samodzielne usunięcie jest niezwykle trudne.
              </p>

              <p>
                Skuteczna <strong>dezynsekcja pluskiew</strong> wymaga zastosowania profesjonalnych metod, takich jak opryski ciśnieniowe, zamgławianie ULV czy zwalczanie wysoką temperaturą.
                Odpowiednio dobrane preparaty pozwalają zlikwidować zarówno dorosłe osobniki, jak i larwy oraz jaja, dzięki temu skutecznie zwalczamy pluskwy i ograniczamy ryzyko ponownego pojawienia się problemu.
              </p>

              <p>
                Profesjonalne <strong>usuwanie pluskiew</strong> to gwarancja bezpieczeństwa domowników, szybkiej eliminacji szkodników oraz ograniczenia ryzyka ponownej infestacji.
                Im szybciej zostanie przeprowadzona dezynsekcja, tym łatwiej zatrzymać rozwój kolonii i uniknąć rozprzestrzenienia się owadów na kolejne pomieszczenia.
              </p>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Objawy obecności <strong>pluskiew</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Pierwszym sygnałem obecności <strong>pluskiew</strong> są najczęściej swędzące ugryzienia, pojawiające się rano na rękach, nogach, plecach lub szyi.
                Charakterystyczne są także niewielkie czerwone ślady ułożone w linii lub skupiskach.
              </p>

              <p>
                O obecności pasożytów mogą świadczyć również drobne czarne kropki będące odchodami pluskiew, plamki krwi na pościeli oraz wylinki pozostawione przez rozwijające się owady.
              </p>

              <p>
                Pluskwy najczęściej ukrywają się w materacach, łóżkach, tapicerowanych meblach, listwach przypodłogowych i szczelinach ścian.
                Z czasem populacja szybko się zwiększa, a problem staje się coraz trudniejszy do opanowania.
              </p>

              <p>
                Dlatego po zauważeniu pierwszych objawów warto jak najszybciej zamówić profesjonalne zwalczanie pluskiew, które pozwala skutecznie usunąć wszystkie stadia rozwoju owadów.
              </p>

              <p>
                Szybka reakcja oraz fachowa <strong>dezynsekcja pluskiew</strong> to najskuteczniejszy sposób na pozbycie się pasożytów.
              </p>

            </div>
          </div>

        </div>

{/* ZDJĘCIA POD SPODEM */}
<div className="mt-16 grid gap-6 md:grid-cols-3">

  {/* ZDJĘCIE 1 */}
  <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
    <Image
      src="/images/odpluskwianie-mieszkania.png"
      alt="Technik podczas odpluskwiania mieszkania"
      fill
      sizes="(max-width: 767px) 100vw, (max-width: 1280px) 33vw, 390px"
      className="object-cover"
    />
  </div>

  {/* ZDJĘCIE 2 */}
  <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
    <Image
      src="/images/zamglawianie-lozka-na-pluskwy.png"
      alt="Zamgławianie wnętrza łóżka podczas zwalczania pluskiew domowych"
      fill
      sizes="(max-width: 767px) 100vw, (max-width: 1280px) 33vw, 390px"
      className="object-cover"
    />
  </div>

  {/* ZDJĘCIE 3 */}
  <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
    <Image
      src="/images/metody-zwalczania-pluskiew.png"
      alt="Oprysk pod łóżkiem, ślady pluskiew na materacu oraz zamgławianie łóżka"
      fill
      sizes="(max-width: 767px) 100vw, (max-width: 1280px) 33vw, 390px"
      className="object-cover"
    />
  </div>

</div>

      </div>
    </section>
  );
}