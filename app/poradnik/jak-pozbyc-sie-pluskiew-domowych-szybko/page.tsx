import Guide, { type Chapter } from "../_Guide";
import { guides } from "../_dane";

const guide = guides[0];
export const metadata = {
  alternates: { canonical: "https://www.zeropluskiew.pl/poradnik/jak-pozbyc-sie-pluskiew-domowych-szybko" },
 title: guide.title, description: guide.lead };

const chapters: Chapter[] = [
  {
    "id": "plan",
    "title": "Co możesz zrobić jeszcze dziś?",
    "items": [
      [
        "Sprawdź miejsce snu",
        "Sprawdź szwy materaca i łączenia ramy. Jeśli znajdziesz owada, zrób ostre zdjęcie z bliska i drugie, na którym widać całe miejsce znalezienia."
      ],
      [
        "Oddziel tekstylia",
        "Zamknij pościel w worku jeszcze w sypialni. Otwórz go dopiero przy pralce. Jeżeli metka na to pozwala, użyj suszarki bębnowej na wysokiej temperaturze przez 30 minut. Czyste rzeczy przełóż do nowego, szczelnego worka."
      ],
      [
        "Ustal zakres problemu",
        "Zapisz, w których pokojach widać ślady. W budynku wielorodzinnym poinformuj zarządcę, jeśli podejrzewasz, że problem dotyczy kilku mieszkań."
      ]
    ],
    "photo": "kontrola",
    "note": ""
  },
  {
    "id": "oznaki",
    "title": "Jak rozpoznać pluskwy w mieszkaniu?",
    "items": [
      [
        "Jak wyglądają pluskwy domowe?",
        "Dorosłe pluskwy domowe (Cimex lectularius) to niewielkie, bezskrzydłe owady o owalnym, spłaszczonym ciele. Mają zazwyczaj od 4 do 7 mm długości i brązowe lub czerwonobrązowe ubarwienie. Po pobraniu krwi ich ciało staje się bardziej wydłużone i wypukłe."
      ],
      [
        "Jak wyglądają ugryzienia pluskwy?",
        "Ugryzienia pluskiew mogą powodować zaczerwienienie, obrzęk i intensywne swędzenie skóry. Zmiany często występują na rękach, nogach, szyi oraz innych odsłoniętych częściach ciała. Mogą układać się w linie lub skupiska, jednak sam wygląd ugryzień nie potwierdza obecności pluskiew."
      ],
      [
        "Ślady pluskiew na materacu i pościeli",
        "Charakterystycznymi oznakami obecności pluskiew są niewielkie ciemne punkty będące ich odchodami, rdzawe plamki na pościeli, jasne wylinki oraz drobne, białawe jaja. Szczególnie dokładnie warto sprawdzić szwy materaca, zagłówki oraz konstrukcję łóżka."
      ],
      [
        "Gdzie najczęściej ukrywają się pluskwy?",
        "Pluskwy wybierają przede wszystkim miejsca znajdujące się w pobliżu śpiącego człowieka. Ukrywają się w materacach, ramach łóżek, kanapach, zagłówkach i szczelinach mebli. Przy większej infestacji mogą występować również za listwami przypodłogowymi, tapetami i w innych zakamarkach pomieszczeń."
      ]
    ],
    "photo": "rama",
    "note": ""
  },
  {
    "id": "przyczyny",
    "title": "Skąd biorą się pluskwy?",
    "items": [
      [
        "Po podróży",
        "Owady mogą przyjechać w szwach walizki lub w odzieży. Obejrzyj kieszenie i zamki bagażu, zanim schowasz go do szafy."
      ],
      [
        "Z używanymi meblami",
        "Przyjrzyj się spodowi kanapy, szwom tapicerki i otworom na śruby. Pluskwy mogą trafić także do bardzo czystego mieszkania."
      ]
    ],
    "photo": "",
    "note": ""
  },
  {
    "id": "metody",
    "title": "Kiedy potrzebny jest zabieg?",
    "items": [
      [
        "Domowe działania",
        "Odkurzanie szczelin i suszenie tkanin pomagają ograniczyć liczbę owadów. Po odkurzaniu szczelnie zapakuj zawartość odkurzacza i wyrzuć ją do zewnętrznego pojemnika."
      ],
      [
        "Pomoc specjalisty",
        "Gdy znajdujesz żywe owady lub kolejne ślady, omów ze specjalistą metodę termiczną, chemiczną lub łączoną. Podaj, jakich środków już użyto."
      ],
      [
        "Kontrola po zabiegu",
        "Ustal datę kontroli. Regularnie oglądaj te same miejsca i zapisuj nowe obserwacje. Z jaj mogą wykluć się kolejne owady."
      ]
    ],
    "photo": "",
    "note": "Nie próbuj nagrzewać mieszkania grzejnikami ani piecykiem. Grozi to pożarem, a ciepło może nie dotrzeć do kryjówek owadów."
  }
];

const faq: [string, string][] = [
  [
    "Czy da się usunąć pluskwy w jeden dzień?",
    "Pierwsze działania możesz podjąć od razu. Pełne usunięcie problemu może wymagać kilku wizyt i kontroli po zabiegu."
  ],
  [
    "Czy wystarczy wymiana łóżka?",
    "Owady mogą kryć się także przy listwach, w szafkach lub kanapie. Przed zakupem nowego łóżka sprawdź otoczenie."
  ],
  [
    "Co przygotować do wyceny?",
    "Podaj miejscowość, metraż, liczbę pokoi ze śladami i termin pierwszej obserwacji. Zdjęcie jest opcjonalne."
  ]
];

export default function Page() {
  return <Guide guide={guide} chapters={chapters} faq={faq} />;
}
