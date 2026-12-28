import Guide, { type Chapter } from "../_Guide";
import { guides } from "../_dane";

const guide = guides[4];
export const metadata = {
  alternates: { canonical: "https://www.zeropluskiew.pl/poradnik/ugryzienia-pluskwy-jak-wygladaja" },
 title: guide.title, description: guide.lead };

const chapters: Chapter[] = [
  {
    "id": "wyglad-ugryzien",
    "title": "Jak wyglądają ukąszenia?",
    "items": [
      [
        "Czerwone lub różowe zmiany skórne",
        "Ugryzienia pluskiew mogą przypominać niewielkie, wypukłe grudki lub bąble. Ich wygląd zależy od indywidualnej reakcji organizmu oraz koloru skóry."
      ],
      [
        "Ugryzienia w linii lub skupiskach",
        "Ślady po ukąszeniach mogą występować pojedynczo, w grupach lub układać się w charakterystyczne linie. Nie jest to jednak jednoznaczny dowód obecności pluskiew."
      ],
      [
        "Swędzenie i obrzęk",
        "Zmianom skórnym może towarzyszyć intensywne swędzenie, zaczerwienienie oraz miejscowy obrzęk. Nasilenie objawów jest indywidualne."
      ],
      [
        "Opóźniona reakcja skóry",
        "Ślady po ugryzieniach nie zawsze pojawiają się bezpośrednio po ukąszeniu. U niektórych osób reakcja może wystąpić dopiero po kilku dniach."
      ]
    ],
    "photo": "",
    "note": ""
  },
  {
    "id": "miejsca-ugryzien",
    "title": "Gdzie pojawiają się ślady?",
    "items": [
      [
        "Odsłonięta skóra",
        "Najczęściej zauważysz zmiany na rękach, twarzy lub szyi. Na ciemniejszej skórze zaczerwienienie może być słabiej widoczne."
      ]
    ],
    "photo": "",
    "note": ""
  },
  {
    "id": "czas-reakcji",
    "title": "Kiedy pojawiają się zmiany?",
    "items": [
      [
        "Reakcja bywa opóźniona",
        "Ślady mogą wystąpić po kilku dniach, a czasem nawet po dwóch tygodniach. Jeśli wracasz z wyjazdu, uwzględnij też wcześniejsze noclegi."
      ]
    ],
    "photo": "",
    "note": ""
  },
  {
    "id": "porownanie",
    "title": "Pluskwa, komar czy pchła?",
    "items": [
      [
        "Podobne ślady",
        "Każdy z tych owadów może zostawić swędzące grudki. Nawet kilka zmian w jednej linii nie pozwala rozpoznać sprawcy."
      ],
      [
        "Dodatkowe wskazówki",
        "Sprawdź, czy w szwach materaca są ciemne kropki, wylinki lub owady. Przy podejrzeniu pcheł obejrzyj też legowisko zwierzęcia."
      ]
    ],
    "photo": "kontrola",
    "note": ""
  },
  {
    "id": "czas-gojenia",
    "title": "Jak długo utrzymują się ślady?",
    "items": [
      [
        "Przebieg gojenia",
        "U wielu osób zmiany łagodnieją w ciągu tygodnia. Jeśli utrzymują się lub nasilają, skonsultuj się z lekarzem."
      ]
    ],
    "photo": "",
    "note": ""
  },
  {
    "id": "lagodzenie-objawow",
    "title": "Jak złagodzić swędzenie?",
    "items": [
      [
        "Chłodny okład",
        "Przyłóż chłodną, czystą ściereczkę. Unikaj drapania i dbaj o czystość skóry. O dobór środka na świąd zapytaj farmaceutę."
      ],
      [
        "Kiedy zgłosić się do lekarza?",
        "Narastający ból, gorąca skóra, ropa lub powiększający się obrzęk wymagają konsultacji lekarskiej."
      ]
    ],
    "photo": "",
    "note": "W razie duszności lub nagłego obrzęku języka albo gardła dzwoń pod numer 112."
  },
  {
    "id": "rozpoznanie",
    "title": "Jak sprawdzić, czy to pluskwy?",
    "items": [
      [
        "Poszukaj owada",
        "Sprawdź szwy materaca i łączenia ramy. Jeśli znajdziesz owada, zrób ostre zdjęcie z bliska i drugie, na którym widać całe miejsce znalezienia."
      ]
    ],
    "photo": "materac",
    "note": ""
  },
  {
    "id": "odpluskwianie",
    "title": "Jak ograniczyć kolejne ukąszenia?",
    "items": [
      [
        "Sprawdź miejsce snu",
        "Zabezpiecz pościel przed przenoszeniem i skonsultuj znalezione ślady ze specjalistą. W sprawie zmian na skórze skontaktuj się z lekarzem."
      ]
    ],
    "photo": "",
    "note": ""
  }
];

const faq: [string, string][] = [
  [
    "Czy ugryzienia pluskiew zawsze swędzą?",
    "Nie. Reakcja organizmu na ugryzienia pluskiew jest indywidualna. U części osób występuje intensywne swędzenie, natomiast inne mogą nie zauważyć żadnych widocznych zmian skórnych."
  ],
  [
    "Czy pluskwy zawsze gryzą po trzy razy?",
    "Nie. Ugryzienia pluskiew mogą występować pojedynczo, w skupiskach lub w liniach. Popularna teoria o trzech ugryzieniach nie stanowi wiarygodnej metody rozpoznawania obecności owadów."
  ],
  [
    "Po jakim czasie pojawiają się ugryzienia pluskiew?",
    "Zmiany skórne mogą pojawić się po kilku godzinach lub dniach od ukąszenia. U niektórych osób reakcja występuje nawet po około 14 dniach, dlatego moment pojawienia się śladów nie zawsze wskazuje dokładny czas ugryzienia."
  ],
  [
    "Czy pluskwy mogą gryźć tylko jedną osobę w łóżku?",
    "Może się wydawać, że pluskwy gryzą tylko jednego domownika. Poszczególne osoby mogą jednak reagować na ukąszenia w różny sposób, a u niektórych nie pojawiają się żadne zauważalne ślady."
  ],
  [
    "Czy pluskwy gryzą przez ubranie?",
    "Pluskwy zazwyczaj żerują na dostępnych fragmentach skóry. Mogą przedostawać się pod luźną odzież, dlatego ubranie nie zapewnia pełnej ochrony przed ukąszeniami."
  ],
  [
    "Jak długo utrzymują się ślady po ugryzieniach pluskiew?",
    "U wielu osób zmiany ustępują samoistnie w ciągu około tygodnia. Czas ich utrzymywania się zależy od reakcji organizmu. Drapanie może prowadzić do podrażnień i wtórnych zakażeń skóry."
  ],
  [
    "Czy pluskwy przenoszą choroby?",
    "Obecnie nie ma potwierdzonych dowodów, że pluskwy domowe przenoszą choroby zakaźne na ludzi. Ich obecność może jednak powodować reakcje skórne, zaburzenia snu oraz znaczny dyskomfort psychiczny."
  ],
  [
    "Czy pluskwy żyją na skórze człowieka?",
    "Pluskwy nie bytują stale na skórze człowieka. Po pobraniu pokarmu zazwyczaj wracają do swoich kryjówek, znajdujących się między innymi w łóżkach, materacach i szczelinach mebli."
  ],
  [
    "Czy brak ugryzień oznacza, że nie ma pluskiew?",
    "Nie. Nie każda osoba reaguje widocznymi zmianami skórnymi na ugryzienia pluskiew. Obecność owadów najlepiej potwierdzać na podstawie znalezionych osobników, jaj, wylinek oraz śladów ich bytowania."
  ],
  [
    "Co zrobić, jeśli podejrzewam ugryzienia pluskiew?",
    "Sprawdź okolice łóżka, szwy materaca i pobliskie meble. Poszukaj owadów oraz charakterystycznych śladów. W przypadku problemów skórnych skonsultuj się z lekarzem, a w przypadku podejrzenia obecności pluskiew skorzystaj z pomocy specjalisty od odpluskwiania."
  ]
];

export default function Page() {
  return <Guide guide={guide} chapters={chapters} faq={faq} />;
}
