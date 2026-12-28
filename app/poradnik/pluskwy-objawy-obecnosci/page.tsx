import Guide, { type Chapter } from "../_Guide";
import { guides } from "../_dane";

const guide = guides[2];
export const metadata = {
  alternates: { canonical: "https://www.zeropluskiew.pl/poradnik/pluskwy-objawy-obecnosci" },
 title: guide.title, description: guide.lead };

const chapters: Chapter[] = [
  {
    "id": "oznaki",
    "title": "Sześć oznak obecności pluskiew",
    "items": [
      [
        "Swędzące ugryzienia na skórze",
        "Zmiany skórne mogą pojawiać się na rękach, nogach, szyi oraz innych dostępnych fragmentach ciała. Niekiedy występują w skupiskach lub liniach. Same ugryzienia nie potwierdzają jednak obecności pluskiew."
      ],
      [
        "Ciemne kropki na materacu",
        "Niewielkie czarne lub ciemnobrązowe punkty mogą być odchodami pluskiew. Najczęściej występują w szwach materaca, na konstrukcji łóżka oraz w szczelinach mebli."
      ],
      [
        "Plamki krwi na pościeli",
        "Drobne czerwone lub rdzawe zabrudzenia na prześcieradle i pościeli mogą powstawać w wyniku przypadkowego zgniecenia pluskwy."
      ],
      [
        "Jaja i wylinki pluskiew",
        "W kryjówkach owadów można znaleźć niewielkie, białawe jaja oraz jasne osłonki pozostawiane przez nimfy podczas kolejnych etapów rozwoju."
      ],
      [
        "Żywe pluskwy domowe",
        "Dorosłe osobniki mają owalne, spłaszczone ciało i brązowe ubarwienie. Ich długość wynosi zazwyczaj kilka milimetrów. Najłatwiej znaleźć je w pobliżu miejsc snu."
      ],
      [
        "Charakterystyczny zapach",
        "Przy licznej populacji pluskiew może pojawić się specyficzny, słodkawy lub stęchły zapach. Jego brak nie wyklucza jednak obecności owadów."
      ]
    ],
    "photo": "",
    "note": ""
  },
  {
    "id": "kryjowki",
    "title": "Gdzie szukać śladów?",
    "items": [
      [
        "W sypialni",
        "Sprawdź szwy materaca i łączenia ramy. Jeśli znajdziesz owada, zrób ostre zdjęcie z bliska i drugie, na którym widać całe miejsce znalezienia."
      ],
      [
        "W salonie",
        "Oświetl szczeliny między siedziskiem a oparciem. Sprawdź lamówki i dolną krawędź tapicerki."
      ],
      [
        "Przy łóżku",
        "Obejrzyj szafkę nocną, tył zagłówka i szczeliny przy listwach przypodłogowych."
      ]
    ],
    "photo": "tapicerka",
    "note": ""
  },
  {
    "id": "ocena",
    "title": "Jak ocenić skalę problemu?",
    "items": [
      [
        "Pojedynczy ślad",
        "Zrób zdjęcie i zaznacz miejsce, aby móc porównać je przy kolejnej kontroli. Sama plamka krwi albo zapach nie pozwalają rozpoznać owada."
      ],
      [
        "Ślady w kilku miejscach",
        "Zapisz, gdzie pojawiają się nowe punkty, wylinki lub żywe owady. Nie przenoś pościeli między pokojami. Przekaż listę miejsc osobie wykonującej kontrolę."
      ]
    ],
    "photo": "",
    "note": "Domownicy mogą różnie reagować na ukąszenia. Brak zmian skórnych u jednej osoby nie wyklucza obecności pluskiew."
  }
];

const faq: [string, string][] = [
  [
    "Jakie są pierwsze objawy obecności pluskiew?",
    "Pierwszymi sygnałami mogą być podejrzane zmiany skórne, pojedyncze ciemne punkty na materacu, wylinki lub znalezienie żywego owada. Przy niewielkiej populacji oznaki mogą być trudne do zauważenia."
  ],
  [
    "Czy można mieć pluskwy i nie mieć ugryzień?",
    "Tak. Nie każdy organizm reaguje widocznymi zmianami skórnymi na ukąszenia pluskiew. Brak śladów na skórze nie wyklucza ich obecności w mieszkaniu."
  ],
  [
    "Czy pluskwy są widoczne gołym okiem?",
    "Tak, dorosłe pluskwy są widoczne gołym okiem. Młode osobniki oraz jaja są znacznie mniejsze, dlatego podczas poszukiwań warto użyć latarki."
  ],
  [
    "Czy pluskwy zawsze pozostawiają ślady na pościeli?",
    "Nie. Przy niewielkiej populacji widoczne ślady mogą być nieliczne lub znajdować się wyłącznie w ukrytych miejscach, takich jak szczeliny konstrukcji łóżka."
  ],
  [
    "Czy pluskwy występują w czystych mieszkaniach?",
    "Tak. Obecność pluskiew nie świadczy o braku higieny. Owady mogą zostać przypadkowo przyniesione wraz z bagażem, odzieżą lub używanymi meblami."
  ],
  [
    "Co zrobić po zauważeniu objawów obecności pluskiew?",
    "Warto dokładnie sprawdzić miejsca odpoczynku, zabezpieczyć znalezionego owada lub wykonać jego zdjęcie. Nie należy przenosić niezabezpieczonych rzeczy do innych pomieszczeń. W przypadku potwierdzenia problemu warto skonsultować dalsze działania ze specjalistą."
  ]
];

export default function Page() {
  return <Guide guide={guide} chapters={chapters} faq={faq} />;
}
