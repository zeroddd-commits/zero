import Guide, { type Chapter } from "../_Guide";
import { guides } from "../_dane";

const guide = guides[3];
export const metadata = {
  alternates: { canonical: "https://www.zeropluskiew.pl/poradnik/pluskwy-w-domu-co-robic" },
 title: guide.title, description: guide.lead };

const chapters: Chapter[] = [
  {
    "id": "pierwsze-dzialania",
    "title": "Pierwsze działania w mieszkaniu",
    "items": [
      [
        "Potwierdź obecność pluskiew",
        "Dokładnie obejrzyj szwy materaca, konstrukcję łóżka, zagłówek oraz pobliskie meble. Szukaj żywych owadów, ciemnych śladów odchodów, jasnych wylinek oraz niewielkich jaj. Jeżeli znajdziesz podejrzanego owada, wykonaj jego wyraźne zdjęcie."
      ],
      [
        "Ogranicz rozprzestrzenianie się owadów",
        "Nie przenoś niezabezpieczonych ubrań, pościeli, materaców ani mebli do innych pomieszczeń. Pluskwy mogą ukrywać się w tych przedmiotach, przez co nieprzemyślane działania mogą rozszerzyć problem na kolejne części mieszkania."
      ],
      [
        "Zabezpiecz odzież i pościel",
        "Przed transportem tekstyliów umieść je w szczelnie zamkniętych workach. Jeżeli materiał na to pozwala, wykorzystaj suszarkę bębnową ustawioną na wysoką temperaturę przez co najmniej 30 minut. Oczyszczone rzeczy przechowuj oddzielnie w zamkniętych workach."
      ],
      [
        "Nie wyrzucaj pochopnie wyposażenia",
        "Obecność pluskiew nie oznacza konieczności wymiany łóżka, materaca czy kanapy. W wielu przypadkach wyposażenie można poddać profesjonalnemu odpluskwianiu. Decyzję o jego usunięciu warto podjąć po ocenie sytuacji."
      ],
      [
        "Skonsultuj problem ze specjalistą",
        "Skontaktuj się z firmą specjalizującą się w zwalczaniu pluskiew. Ustal zakres niezbędnych działań, poznaj dostępne metody, koszt usługi oraz sposób przygotowania mieszkania do zabiegu."
      ]
    ],
    "photo": "kontrola",
    "note": ""
  },
  {
    "id": "najczestsze-bledy",
    "title": "Czego unikać?",
    "items": [
      [
        "Przenoszenie rzeczy do innych pomieszczeń",
        "Może spowodować przeniesienie owadów do miejsc, w których wcześniej nie występowały."
      ],
      [
        "Wyrzucanie niezabezpieczonych mebli",
        "Zwiększa ryzyko rozprzestrzeniania się pluskiew w mieszkaniu i częściach wspólnych budynku."
      ],
      [
        "Przypadkowe stosowanie preparatów",
        "Nieprawidłowo dobrane lub mieszane środki mogą być nieskuteczne i stwarzać zagrożenie dla domowników."
      ],
      [
        "Ignorowanie pierwszych oznak",
        "Odkładanie działań może sprzyjać dalszemu rozwojowi populacji pluskiew."
      ],
      [
        "Ocenianie problemu wyłącznie po ugryzieniach",
        "Zmiany skórne mogą mieć różne przyczyny. Warto potwierdzić obecność owadów lub śladów ich bytowania."
      ],
      [
        "Samodzielne nagrzewanie mieszkania",
        "Używanie przypadkowych urządzeń grzewczych w celu zwalczania pluskiew może być nieskuteczne i niebezpieczne."
      ]
    ],
    "photo": "",
    "note": ""
  },
  {
    "id": "domowe-sposoby",
    "title": "Czy domowe sposoby działają?",
    "items": [
      [
        "Tekstylia",
        "Jeżeli metka na to pozwala, użyj suszarki bębnowej na wysokiej temperaturze przez 30 minut. Czyste rzeczy przełóż do nowego, szczelnego worka."
      ],
      [
        "Meble i szczeliny",
        "Odkurzaj wąską końcówką wzdłuż szwów. Zawartość odkurzacza szczelnie zapakuj i wyrzuć na zewnątrz. Samo odkurzanie nie usuwa wszystkich jaj."
      ]
    ],
    "photo": "",
    "note": "Nie próbuj nagrzewać mieszkania grzejnikami ani piecykiem. Grozi to pożarem, a ciepło może nie dotrzeć do kryjówek owadów."
  },
  {
    "id": "przygotowanie",
    "title": "Jak przygotować mieszkanie?",
    "items": [
      [
        "Zapewnij dostęp do łóżka",
        "Uzgodnij z wykonawcą, które meble odsunąć i co spakować. Zostaw dostęp do ramy, listew i miejsc, w których widać ślady."
      ],
      [
        "Ustal czas powrotu",
        "Poinformuj wykonawcę o dzieciach i zwierzętach. Zapytaj, kiedy można wrócić i które powierzchnie można umyć."
      ]
    ],
    "photo": "",
    "note": ""
  },
  {
    "id": "profesjonalne-usuwanie",
    "title": "Profesjonalne odpluskwianie",
    "items": [
      [
        "Wizyta i kontrola",
        "Specjalista ogląda kryjówki, dobiera metodę i ustala, które pomieszczenia objąć zabiegiem. Poproś o zalecenia po wizycie i termin ponownej kontroli."
      ]
    ],
    "photo": "zabieg",
    "note": ""
  }
];

const faq: [string, string][] = [
  [
    "Czy jedna pluskwa oznacza większy problem?",
    "Znalezienie jednej pluskwy nie pozwala określić liczebności całej populacji. Może być to pojedynczy zawleczony osobnik, ale również oznaka większego problemu. Warto dokładnie sprawdzić miejsca snu i odpoczynku oraz skonsultować sytuację ze specjalistą."
  ],
  [
    "Czy pluskwy świadczą o brudzie w mieszkaniu?",
    "Nie. Pluskwy mogą występować zarówno w bardzo czystych mieszkaniach, jak i w zaniedbanych lokalach. Najczęściej są przenoszone wraz z bagażem, używanymi meblami, odzieżą lub innymi przedmiotami. Ich obecność nie świadczy o braku higieny."
  ],
  [
    "Czy samo pranie pościeli wystarczy?",
    "Samo pranie pościeli zazwyczaj nie rozwiązuje całego problemu, ponieważ pluskwy mogą ukrywać się w konstrukcji łóżka, materacu oraz innych szczelinach. Obróbka termiczna tekstyliów może być pomocna, ale należy uwzględnić również pozostałe miejsca bytowania owadów."
  ],
  [
    "Czy muszę wyrzucić materac i łóżko?",
    "Nie zawsze. W wielu przypadkach materac, łóżko i inne meble można poddać odpowiedniemu zabiegowi. Przed podjęciem decyzji o wyrzuceniu wyposażenia warto skonsultować się ze specjalistą."
  ],
  [
    "Czy pluskwy mogą przejść do sąsiedniego mieszkania?",
    "Tak. W budynkach wielorodzinnych pluskwy mogą przemieszczać się pomiędzy lokalami przez szczeliny konstrukcyjne lub wraz z przenoszonymi przedmiotami. W przypadku podejrzenia problemu obejmującego kilka mieszkań warto poinformować administratora budynku."
  ],
  [
    "Czy można pozbyć się pluskiew bez pomocy specjalisty?",
    "Samodzielne zwalczanie pluskiew jest możliwe, ale bywa czasochłonne i wymaga systematycznego działania. Trudność polega przede wszystkim na odnalezieniu wszystkich kryjówek, zwalczeniu jaj oraz monitorowaniu efektów. Przy rozległym lub nawracającym problemie warto rozważyć profesjonalną pomoc."
  ],
  [
    "Ile kosztuje profesjonalne odpluskwianie?",
    "Koszt zależy od metrażu mieszkania, liczby pomieszczeń, stopnia rozprzestrzenienia się pluskiew oraz zastosowanej metody. Oferujemy bezpłatną wycenę telefoniczną. Orientacyjne ceny poszczególnych metod znajdują się w naszym cenniku."
  ],
  [
    "Jak szybko możecie przyjechać?",
    "Termin realizacji ustalamy indywidualnie, uwzględniając lokalizację klienta oraz dostępność techników. W wielu przypadkach możliwa jest interwencja \tjeszcze w dniu zgłoszenia. Kontakt telefoniczny jest dostępny przez całą dobę."
  ]
];

export default function Page() {
  return <Guide guide={guide} chapters={chapters} faq={faq} />;
}
