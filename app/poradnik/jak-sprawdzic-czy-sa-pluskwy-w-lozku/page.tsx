import Guide, { type Chapter } from "../_Guide";
import { guides } from "../_dane";

const guide = guides[1];
export const metadata = {
  alternates: { canonical: "https://www.zeropluskiew.pl/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku" },
 title: guide.title, description: guide.lead };

const chapters: Chapter[] = [
  {
    "id": "kontrola",
    "title": "Jak sprawdzić łóżko krok po kroku?",
    "items": [
      [
        "Sprawdź materac i jego szwy",
        "Zdejmij pościel i przy użyciu latarki dokładnie obejrzyj krawędzie materaca, przeszycia, zakładki materiału oraz okolice metek. To jedne z najczęstszych kryjówek pluskiew domowych."
      ],
      [
        "Obejrzyj ramę i stelaż łóżka",
        "Skontroluj połączenia elementów konstrukcyjnych, otwory na śruby oraz szczeliny w drewnie. Pluskwy mogą ukrywać się również pod materacem i pomiędzy elementami stelaża."
      ],
      [
        "Sprawdź zagłówek i pobliskie meble",
        "Obejrzyj tylną część zagłówka, szafki nocne, szuflady oraz meble tapicerowane znajdujące się w pobliżu łóżka."
      ],
      [
        "Skontroluj najbliższe otoczenie łóżka",
        "Zwróć uwagę na listwy przypodłogowe, szczeliny ścian, krawędzie dywanów oraz inne dostępne zakamarki. Nie demontuj samodzielnie gniazdek elektrycznych."
      ]
    ],
    "photo": "rama",
    "note": ""
  },
  {
    "id": "slady",
    "title": "Jak wyglądają ślady na materacu?",
    "items": [
      [
        "Ciemne kropki na materacu",
        "Niewielkie, ciemne ślady mogą być odchodami pluskiew."
      ],
      [
        "Plamki krwi na pościeli",
        "Rdzawe lub czerwone zabrudzenia mogą powstawać po przypadkowym zgnieceniu owada."
      ],
      [
        "Jaja i wylinki pluskiew",
        "Drobne, jasne jaja oraz puste osłonki pozostawiane przez rozwijające się osobniki."
      ],
      [
        "Żywe osobniki",
        "Niewielkie, spłaszczone owady o owalnym kształcie i brązowym ubarwieniu."
      ]
    ],
    "photo": "materac",
    "note": ""
  },
  {
    "id": "znalezisko",
    "title": "Co zrobić po znalezieniu owada?",
    "items": [
      [
        "Zachowaj znalezisko",
        "Jeżeli możesz, zamknij owada w przezroczystym pojemniku. Zapisz datę i miejsce. Przy zdjęciu połóż obok linijkę dla pokazania skali."
      ],
      [
        "Zostaw materac na miejscu",
        "Nie wynoś łóżka na klatkę schodową. Obejrzyj też miejsce, gdzie zwykle odpoczywasz w ciągu dnia, np. sofę w salonie."
      ]
    ],
    "photo": "",
    "note": "Nie masz zdjęcia? Opisz miejsce znalezienia i wygląd śladów. Brak fotografii nie wyklucza pluskiew."
  }
];

const faq: [string, string][] = [
  [
    "Czy pluskwy można zobaczyć gołym okiem?",
    "Tak. Dorosłe pluskwy mają kilka milimetrów długości i są widoczne gołym okiem. Młode osobniki oraz jaja są znacznie mniejsze i trudniejsze do zauważenia."
  ],
  [
    "Czy pluskwy wychodzą z kryjówek w dzień?",
    "Pluskwy są aktywne głównie nocą, jednak mogą wychodzić z kryjówek również w ciągu dnia, szczególnie gdy poszukują pożywienia."
  ],
  [
    "Czy pluskwy występują tylko w materacu?",
    "Nie. Mogą ukrywać się również w konstrukcji łóżka, zagłówkach, kanapach, szafkach nocnych oraz szczelinach w otoczeniu miejsca snu."
  ],
  [
    "Czy jedna znaleziona pluskwa oznacza infestację?",
    "Pojedynczy znaleziony owad może być oznaką większego problemu, ale nie pozwala określić liczebności populacji. Warto dokładnie sprawdzić pozostałe kryjówki."
  ],
  [
    "Czy brak śladów na materacu wyklucza pluskwy?",
    "Nie. Przy niewielkiej liczbie owadów ich obecność może być trudna do wykrycia. Pluskwy mogą również ukrywać się poza materacem."
  ],
  [
    "Czy trzeba wyrzucić materac, jeżeli są w nim pluskwy?",
    "W wielu przypadkach nie jest to konieczne. Przed wyrzuceniem materaca warto skonsultować sytuację ze specjalistą i rozważyć profesjonalne odpluskwianie."
  ]
];

export default function Page() {
  return <Guide guide={guide} chapters={chapters} faq={faq} />;
}
