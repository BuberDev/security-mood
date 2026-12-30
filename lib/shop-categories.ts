import type { Locale } from "@/lib/i18n/config";
import { getProductById, type Product } from "@/lib/site-data";

export type ShopCategoryId =
  | "window-and-door-alarms"
  | "door-locks-and-barricades"
  | "cameras-and-hidden-camera-detectors"
  | "home-safes"
  | "personal-alarms";

type L = Record<Locale, string>;

export type ShopCategory = {
  id: ShopCategoryId;
  productIds: string[];
  title: L;
  h1: L;
  description: L;
  intro: L[];
  faq: { q: L; a: L }[];
  relatedArticleSlugs: string[];
};

const t = (pl: string, en: string): L => ({ pl, en });

export const shopCategories: ShopCategory[] = [
  {
    id: "window-and-door-alarms",
    productIds: ["window-alarm-kit", "door-wedge-alarm", "outdoor-motion-alarm"],
    title: t(
      "Alarm na okno i drzwi – czujniki otwarcia i alarmy wejścia",
      "Window and Door Alarms – Opening Sensors and Entry Alerts"
    ),
    h1: t("Alarmy na okno i drzwi", "Window and door alarms"),
    description: t(
      "Alarm na okno i drzwi, alarm z klinem oraz alarm na podjazd. Porównaj czujniki otwarcia do mieszkania, domu i wynajmu.",
      "Window and door alarms, door wedge alarms and driveway alerts. Compare opening sensors for apartments, homes and rentals."
    ),
    intro: [
      t(
        "Alarm na okno i drzwi to jeden z najprostszych sposobów, aby usłyszeć, że ktoś otwiera skrzydło, zanim zdążysz zareagować. W ofercie Security Mood są magnetyczne czujniki KERUI 90 dB, kliny alarmowe 125 dB oraz bezprzewodowy alarm na podjazd HTZSAFE.",
        "A window and door alarm is one of the simplest ways to hear that a sash is opening before you can react. Security Mood lists KERUI 90 dB magnetic sensors, 125 dB door wedge alarms and the HTZSAFE wireless driveway alarm."
      ),
      t(
        "Czujnik magnetyczny montuje się zwykle na taśmę, bez wiercenia, dlatego sprawdza się w mieszkaniu i wynajmie. Klin alarmowy działa od wewnątrz i nie zastępuje zamka. Alarm na podjazd ostrzega wcześniej, gdy ktoś pojawia się na posesji.",
        "Magnetic sensors usually attach with tape and need no drilling, so they suit apartments and rentals. A wedge alarm works from the inside and does not replace a lock. A driveway alarm gives earlier notice when someone enters the property."
      ),
      t(
        "Żaden z tych alarmów nie blokuje wejścia sam z siebie. Łącz je ze sprawnym zamkiem, oświetleniem i, jeśli trzeba, mechaniczną blokadą drzwi.",
        "None of these alarms blocks entry on its own. Combine them with a working lock, lighting and, if needed, a mechanical door barricade."
      ),
    ],
    faq: [
      {
        q: t("Jaki alarm na okno i drzwi wybrać do mieszkania?", "Which window and door alarm should I choose for an apartment?"),
        a: t(
          "Do mieszkania najczęściej wystarczy zestaw magnetycznych czujników otwarcia, które montuje się bez wiercenia. Jeśli drzwi otwierają się do wewnątrz, klin alarmowy daje dodatkową przeszkodę na noc.",
          "For an apartment, a set of magnetic opening sensors that mount without drilling is usually enough. If the door opens inward, a wedge alarm adds an extra overnight obstacle."
        ),
      },
      {
        q: t("Czy alarm na okno wymaga Wi-Fi?", "Does a window alarm need Wi-Fi?"),
        a: t(
          "Magnetyczny alarm KERUI z oferty działa lokalnie: po rozdzieleniu czujnika włącza sygnał dźwiękowy. Nie wysyła powiadomienia na telefon.",
          "The KERUI magnetic alarm in the store works locally: when the sensor parts separate, it sounds an alert. It does not send a phone notification."
        ),
      },
      {
        q: t("Czy alarm zastąpi blokadę drzwi?", "Can an alarm replace a door barricade?"),
        a: t(
          "Nie. Alarm informuje o otwarciu lub ruchu, a blokada utrudnia sforsowanie drzwi. Najczęściej łączy się obie warstwy.",
          "No. An alarm reports opening or motion, while a barricade makes forcing the door harder. The two layers are usually combined."
        ),
      },
    ],
    relatedArticleSlugs: [
      "best-window-alarm-kit-for-apartments",
      "best-home-security-upgrades-for-renters",
      "home-security-audit-checklist",
    ],
  },
  {
    id: "door-locks-and-barricades",
    productIds: ["door-security-bar", "door-wedge-alarm", "biometric-smart-lock", "smart-door-lock"],
    title: t(
      "Blokada drzwi antywłamaniowa, klin alarmowy i zamek smart",
      "Door Barricade Locks, Wedge Alarms and Smart Locks"
    ),
    h1: t("Blokady drzwi i zamki", "Door locks and barricades"),
    description: t(
      "Blokada drzwi antywłamaniowa, klin z alarmem oraz zamki smart. Sprawdź, co wzmacnia drzwi w mieszkaniu i domu.",
      "Anti-intrusion door bars, wedge alarms and smart locks. See what reinforces a door in an apartment or home."
    ),
    intro: [
      t(
        "Blokada drzwi antywłamaniowa to mechaniczna zapora ustawiana od wewnątrz. Utrudnia otwarcie drzwi nawet wtedy, gdy ktoś pokona zamek. W ofercie jest regulowana belka AceMining oraz klin alarmowy 125 dB w zestawie 2 sztuk.",
        "An anti-intrusion door barricade is a mechanical brace set from the inside. It makes opening the door harder even if someone defeats the lock. The catalog includes an adjustable AceMining bar and a 125 dB wedge alarm in a 2-pack."
      ),
      t(
        "Zamek smart Tuya z klamką pozwala otwierać drzwi odciskiem palca, kodem, kartą lub aplikacją. To wygodna kontrola dostępu, ale skuteczność zależy od drzwi, ościeżnicy i montażu. Najemcy powinni uzgodnić wymianę zamka z właścicielem.",
        "The Tuya smart lock with handle opens with a fingerprint, code, card or app. It is convenient access control, but effectiveness depends on the door, frame and installation. Renters should agree a lock change with the landlord."
      ),
      t(
        "Blokada i klin działają tylko wtedy, gdy ktoś jest w środku. Nie zastępują zamka na czas nieobecności i nie mogą blokować drogi ewakuacji.",
        "A bar or wedge works only while someone is inside. They do not replace a lock while you are away and must never block an escape route."
      ),
    ],
    faq: [
      {
        q: t("Czym różni się blokada drzwi od klina alarmowego?", "How is a door barricade different from a wedge alarm?"),
        a: t(
          "Belka opiera się o drzwi i podłogę, tworząc mechaniczną zaporę. Klin wsuwa się pod drzwi i przy nacisku włącza głośny sygnał. Oba rozwiązania działają od wewnątrz.",
          "A bar braces the door against the floor and creates a mechanical obstacle. A wedge slides under the door and sounds a loud alert under pressure. Both work from the inside."
        ),
      },
      {
        q: t("Czy blokada drzwi pasuje do drzwi balkonowych?", "Does a door bar fit balcony doors?"),
        a: t(
          "Wiele regulowanych blokad pasuje także do drzwi przesuwnych. Przed zakupem sprawdź wymiary i sposób otwierania swoich drzwi.",
          "Many adjustable bars also fit sliding doors. Check the dimensions and how your door opens before buying."
        ),
      },
      {
        q: t("Czy zamek smart Tuya wymaga Wi-Fi?", "Does the Tuya smart lock need Wi-Fi?"),
        a: t(
          "Zamek z oferty działa lokalnie na odcisk, kod, kartę i klucz. Aplikacja korzysta z Bluetooth. Zdalne sterowanie spoza zasięgu Bluetooth wymaga osobnej bramki Wi-Fi Tuya, której nie ma w zestawie.",
          "The lock in the store works locally with fingerprint, code, card and key. The app uses Bluetooth. Remote control beyond Bluetooth range needs a separate Tuya Wi-Fi gateway, which is not included."
        ),
      },
    ],
    relatedArticleSlugs: [
      "apartment-door-security-renters",
      "hotel-room-security-checklist",
      "best-home-security-upgrades-for-renters",
    ],
  },
  {
    id: "cameras-and-hidden-camera-detectors",
    productIds: ["mini-spy-camera-4k", "outdoor-security-camera", "hidden-camera-detector"],
    title: t(
      "Kamery do domu i detektor ukrytych kamer",
      "Home Cameras and Hidden Camera Detectors"
    ),
    h1: t("Kamery i detektory ukrytych kamer", "Cameras and hidden camera detectors"),
    description: t(
      "Mini kamera Wi-Fi 1080p, kamera wewnętrzna oraz detektor ukrytych kamer Baseus. Sprawdź monitoring domu i kontrolę prywatności w hotelu.",
      "1080p Wi-Fi mini camera, indoor camera and Baseus hidden camera detector. See home monitoring and hotel privacy checks."
    ),
    intro: [
      t(
        "Kamera do domu pozwala sprawdzić w telefonie, co dzieje się w mieszkaniu, przy zwierzęciu albo przy przesyłce. W sklepie Security Mood jest mini kamera Wi-Fi 1080p z uchwytem magnetycznym, trybem nocnym i wykrywaniem ruchu. Osobno zostaje kamera wewnętrzna TP-Link Tapo z oferty partnerskiej.",
        "A home camera lets you check a phone to see what is happening in the apartment, with a pet or at a delivery drop-off. The Security Mood store sells a 1080p Wi-Fi mini camera with a magnetic mount, night mode and motion detection. The TP-Link Tapo indoor camera remains an affiliate listing."
      ),
      t(
        "Detektor ukrytych kamer Baseus służy do sprawdzenia pokoju hotelowego, wynajmu lub przebieralni. Ma filtr optyczny, detekcję podczerwieni, latarkę LED i alarm wibracyjny na klamkę. To detektor optyczny, a nie wykrywacz sygnału radiowego RF.",
        "The Baseus hidden camera detector is for checking a hotel room, rental or changing room. It has an optical filter, infrared detection, an LED flashlight and a vibration alarm for a door handle. It is an optical detector, not an RF radio-signal finder."
      ),
      t(
        "Kamerę wolno stosować we własnej przestrzeni. Nie wolno nagrywać innych osób bez ich wiedzy tam, gdzie oczekują prywatności. Żaden detektor nie daje stuprocentowej pewności.",
        "Use a camera in your own space. Do not record other people without their knowledge where they expect privacy. No detector gives complete certainty."
      ),
    ],
    faq: [
      {
        q: t("Jak wykryć ukrytą kamerę w hotelu?", "How do I find a hidden camera in a hotel?"),
        a: t(
          "Obejrzyj czujniki dymu, ładowarki i inne przedmioty, poszukaj odblasku obiektywu i użyj detektora optycznego. W razie znalezienia kamery zgłoś to obsłudze i policji.",
          "Inspect smoke detectors, chargers and other objects, look for a lens reflection and use an optical detector. If you find a camera, report it to staff and the police."
        ),
      },
      {
        q: t("Czy mini kamera z oferty nagrywa w 4K?", "Does the store mini camera record in 4K?"),
        a: t(
          "Nie. Aktualna oferta sklepu to mini kamera Wi-Fi 1080p z uchwytem magnetycznym, trybem nocnym i wykrywaniem ruchu.",
          "No. The current store listing is a 1080p Wi-Fi mini camera with a magnetic mount, night mode and motion detection."
        ),
      },
      {
        q: t("Czy kamera zastąpi alarm na drzwi?", "Can a camera replace a door alarm?"),
        a: t(
          "Nie. Kamera pokazuje obraz, ale nie blokuje wejścia. Łącz ją z zamkiem, alarmem i oświetleniem.",
          "No. A camera shows an image but does not block entry. Combine it with a lock, alarm and lighting."
        ),
      },
    ],
    relatedArticleSlugs: [
      "how-to-use-a-hidden-camera-detector",
      "smart-camera-privacy-security",
      "hotel-room-security-checklist",
    ],
  },
  {
    id: "home-safes",
    productIds: ["portable-safe"],
    title: t("Sejf domowy i przenośna skrytka z linką", "Home Safe and Portable Lock Box with Cable"),
    h1: t("Sejfy domowe i skrytki przenośne", "Home safes and portable lock boxes"),
    description: t(
      "Przenośny sejf z linką stalową i zamkiem szyfrowym 4-cyfrowym. Sprawdź, jak przechować klucze, dokumenty i drobne rzeczy.",
      "Portable safe with a steel cable and 4-digit combination lock. See how to store keys, documents and small items."
    ),
    intro: [
      t(
        "Sejf domowy w tej kategorii to przenośna skrytka z zamkiem szyfrowym 4-cyfrowym i linką stalową około 50 cm. Mieści klucze, karty, telefon i dokumenty, gdy nie chcesz nosić ich przy sobie, na przykład w podróży, na kempingu albo przy rowerze.",
        "The home safe in this category is a portable lock box with a 4-digit combination lock and a steel cable of about 50 cm. It holds keys, cards, a phone and documents when you do not want to carry them, for example while travelling, camping or leaving a bicycle."
      ),
      t(
        "To lekka skrytka, a nie sejf antywłamaniowy do ściany. Chroni przed przypadkowym dostępem, ale nie zastępuje sejfu o klasie odporności na włamanie. Ustaw własny kod i nie zapisuj go na obudowie.",
        "This is a light lock box, not a wall burglary safe. It protects against casual access but does not replace a rated burglary-resistant safe. Set your own code and do not write it on the case."
      ),
      t(
        "Wymiary zewnętrzne wynoszą około 24 × 14 × 5,8 cm. Obudowa jest odporna na zachlapanie, więc nadaje się także do użytku na zewnątrz przy leżaku lub poręczy.",
        "External dimensions are about 24 × 14 × 5.8 cm. The case is splash-resistant, so it can also be used outdoors on a lounger or rail."
      ),
    ],
    faq: [
      {
        q: t("Czy to sejf antywłamaniowy do domu?", "Is this a burglary-resistant home safe?"),
        a: t(
          "Nie. To przenośna skrytka z linką. Chroni klucze i drobne przedmioty przed przypadkowym dostępem, ale nie zastępuje sejfu antywłamaniowego.",
          "No. It is a portable lock box with a cable. It protects keys and small items from casual access but does not replace a burglary-resistant safe."
        ),
      },
      {
        q: t("Jak otworzyć sejf, jeśli zapomnę kodu?", "How do I open the safe if I forget the code?"),
        a: t(
          "Zamek jest szyfrowy, 4-cyfrowy, bez klucza. Zapisz kod w bezpiecznym miejscu poza sejfem i sprawdź działanie przed pierwszym użyciem.",
          "The lock is a 4-digit combination lock with no key. Store the code somewhere safe outside the box and test it before first use."
        ),
      },
      {
        q: t("Czy sejf można przypiąć na zewnątrz?", "Can the safe be attached outdoors?"),
        a: t(
          "Tak, linka stalowa pozwala przypiąć skrytkę do stałego elementu. Obudowa jest odporna na zachlapanie, ale nie zostawiaj w środku bardzo wartościowych rzeczy bez nadzoru.",
          "Yes, the steel cable lets you attach the box to a fixed object. The case is splash-resistant, but do not leave high-value items inside unattended."
        ),
      },
    ],
    relatedArticleSlugs: ["hotel-room-security-checklist", "rfid-passport-wallet-travel-checklist"],
  },
  {
    id: "personal-alarms",
    productIds: ["personal-safety-alarm"],
    title: t("Alarm osobisty 130 dB – brelok z latarką LED", "130 dB Personal Alarm – Keychain with LED Light"),
    h1: t("Alarmy osobiste", "Personal alarms"),
    description: t(
      "Alarm osobisty 130 dB w kształcie pingwina, z latarką LED. Sprawdź, jak nosić brelok przy kluczach i kiedy go używać.",
      "130 dB personal alarm in a penguin shape, with an LED flashlight. See how to carry the keychain and when to use it."
    ),
    intro: [
      t(
        "Alarm osobisty to niewielkie urządzenie, które po wyciągnięciu zawleczki wydaje głośny sygnał. W ofercie Security Mood jest alarm około 130 dB w kształcie pingwina, z latarką LED, kółkiem i smyczą. Mieści się w dłoni i waży około 30 g.",
        "A personal alarm is a small device that sounds a loud alert when the pin is pulled. The Security Mood store sells an alarm of about 130 dB in a penguin shape, with an LED flashlight, ring and lanyard. It fits in the hand and weighs about 30 g."
      ),
      t(
        "Zadaniem alarmu jest zwrócenie uwagi otoczenia, a nie obezwładnienie kogokolwiek. Noś go w dłoni albo przypięty na zewnątrz torby, a nie na dnie plecaka. Przed wyjściem sprawdź, czy działa.",
        "The alarm is meant to draw attention, not to incapacitate anyone. Carry it in your hand or clipped to the outside of a bag, not at the bottom of a backpack. Check that it works before you leave."
      ),
      t(
        "W miejscu bez ludzi alarm może nie przyciągnąć pomocy. Łącz go z planowaniem trasy, kontaktem z bliskimi i wezwaniem pomocy pod numerem 112.",
        "In a place without people, an alarm may not attract help. Combine it with route planning, staying in touch with others and calling emergency services."
      ),
    ],
    faq: [
      {
        q: t("Jak głośny jest alarm osobisty z oferty?", "How loud is the personal alarm in the store?"),
        a: t(
          "Opis sklepu podaje sygnał około 130 dB po wyciągnięciu zawleczki. Dźwięk ma zwrócić uwagę osób w pobliżu.",
          "The store listing states an alert of about 130 dB when the pin is pulled. The sound is meant to attract people nearby."
        ),
      },
      {
        q: t("Czy alarm osobisty ma latarkę?", "Does the personal alarm include a flashlight?"),
        a: t(
          "Tak. Model z oferty ma wbudowaną latarkę LED, która pomaga znaleźć zamek po zmroku.",
          "Yes. The store model has a built-in LED flashlight that helps find a lock after dark."
        ),
      },
      {
        q: t("Czy alarm osobisty zastępuje inne środki ochrony?", "Does a personal alarm replace other protection?"),
        a: t(
          "Nie. To sygnał alarmowy, a nie środek obezwładniający. W zagrożeniu oddal się w bezpieczne miejsce i wezwij pomoc.",
          "No. It is an alert, not a defensive weapon. If threatened, move to a safe place and call for help."
        ),
      },
    ],
    relatedArticleSlugs: [
      "edc-essentials-solo-travelers",
      "location-sharing-family-safety",
      "phone-theft-response-plan",
    ],
  },
];

export function isShopCategoryId(value: string): value is ShopCategoryId {
  return shopCategories.some((category) => category.id === value);
}

export function getShopCategoryById(id: string) {
  return shopCategories.find((category) => category.id === id);
}

export function getShopCategoryProducts(category: ShopCategory): Product[] {
  return category.productIds
    .map((id) => getProductById(id))
    .filter((product): product is Product => Boolean(product));
}

export function getShopCategoriesForProduct(productId: string) {
  return shopCategories.filter((category) => category.productIds.includes(productId));
}

const SITE_CATEGORY_TO_SHOP: Record<string, ShopCategoryId[]> = {
  "home-security": ["window-and-door-alarms", "door-locks-and-barricades", "cameras-and-hidden-camera-detectors", "home-safes"],
  "personal-safety": ["personal-alarms", "home-safes"],
  "cyber-shield": ["cameras-and-hidden-camera-detectors"],
  "emergency-prep": ["home-safes"],
};

export function getShopCategoriesForArticle(input: {
  categoryId?: string;
  productIds?: string[];
  slug?: string;
}) {
  const matched = new Map<ShopCategoryId, ShopCategory>();

  for (const productId of input.productIds ?? []) {
    for (const category of getShopCategoriesForProduct(productId)) {
      matched.set(category.id, category);
    }
  }

  if (input.slug) {
    for (const category of shopCategories) {
      if (category.relatedArticleSlugs.includes(input.slug)) {
        matched.set(category.id, category);
      }
    }
  }

  if (matched.size === 0 && input.categoryId) {
    for (const id of SITE_CATEGORY_TO_SHOP[input.categoryId] ?? []) {
      const category = getShopCategoryById(id);
      if (category) matched.set(category.id, category);
    }
  }

  return [...matched.values()].slice(0, 3);
}
