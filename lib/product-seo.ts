import type { Locale } from "@/lib/i18n/config";

export type L = Record<Locale, string>;

export type ProductSeoEntry = {
  /** Manufacturer / product brand for structured data (not the shop name). */
  brand: string;
  /** <title> without the " | Security Mood" suffix. */
  title: L;
  description: L;
  /** Visible H1. */
  h1: L;
  /** Short product name used on cards, breadcrumbs and lists. */
  name: L;
  imageAlt: L;
  /** Answer-first summary shown under the H1 area. */
  summary: L;
  bestFor: L;
  howToUse: L[];
  limitations: L;
  faqs: { q: L; a: L }[];
  guides: string[];
};

const t = (pl: string, en: string): L => ({ pl, en });

export const productSeo: Record<string, ProductSeoEntry> = {
  "biometric-smart-lock": {
    brand: "Fortress",
    title: t("Biometryczny zamek smart do drzwi – odcisk palca i aplikacja", "Biometric Smart Lock for Front Doors – Fingerprint & App"),
    description: t(
      "Biometryczny zamek smart Fortress do drzwi wejściowych: czytnik linii papilarnych, sterowanie z aplikacji i korpus ze stopu cynku. Sprawdź, dla kogo się sprawdzi i jakie ma ograniczenia.",
      "Fortress biometric smart lock for your front door: fingerprint reader, app-based control and a zinc-alloy body. See who it suits, how to set it up and its limitations."
    ),
    h1: t("Biometryczny zamek smart Fortress do drzwi wejściowych", "Fortress biometric smart lock for your front door"),
    name: t("Biometryczny zamek smart Fortress", "Fortress Biometric Smart Lock"),
    imageAlt: t("Biometryczny zamek smart zamontowany na drewnianych drzwiach", "Biometric smart lock installed on a wooden door"),
    summary: t(
      "Zamek biometryczny zastępuje tradycyjny klucz odciskiem palca i sterowaniem z telefonu. To wygodne rozwiązanie dla domowników, którzy często gubią klucze albo chcą otwierać drzwi bez szukania ich w torbie.",
      "A biometric lock replaces a traditional key with a fingerprint and phone control. It suits households that often misplace keys or want to open the door without digging through a bag."
    ),
    bestFor: t("Domy i mieszkania, w których liczy się wejście bez klucza i kontrola dostępu z aplikacji.", "Homes and apartments where keyless entry and app-based access control matter."),
    howToUse: [
      t("Zamontuj zamek zgodnie z instrukcją producenta i sprawdź, czy drzwi zamykają się płynnie.", "Install the lock according to the manufacturer's instructions and check that the door closes smoothly."),
      t("Dodaj odciski palców domowników i ustaw zapasowy kod PIN.", "Enroll household members' fingerprints and set a backup PIN."),
      t("Przetestuj otwieranie z aplikacji, zanim zaczniesz polegać na zamku na co dzień.", "Test unlocking from the app before relying on the lock every day."),
    ],
    limitations: t(
      "Zamek elektroniczny wymaga zasilania, a jego skuteczność zależy też od drzwi, ościeżnicy i montażu. Przed zakupem sprawdź zgodność z Twoimi drzwiami i zasady montażu, jeśli wynajmujesz mieszkanie.",
      "An electronic lock needs power, and its effectiveness also depends on the door, frame and installation. Check compatibility with your door before buying, and ask your landlord if you rent."
    ),
    faqs: [
      { q: t("Co się stanie, gdy rozładuje się bateria?", "What happens if the battery runs out?"), a: t("Przed zakupem sprawdź w specyfikacji producenta, jak zamek sygnalizuje niski poziom baterii i jakie przewiduje awaryjne otwieranie. Zapasowy sposób wejścia warto ustalić wcześniej.", "Check the manufacturer's specifications for low-battery warnings and the emergency opening method before buying. Agree on a backup way to get in ahead of time.") },
      { q: t("Czy najemca może zamontować zamek smart?", "Can a renter install a smart lock?"), a: t("Zwykle wymaga to zgody właściciela, bo montaż oznacza ingerencję w drzwi. Zapytaj o to przed zakupem.", "It usually requires the landlord's consent because installation modifies the door. Ask before buying.") },
    ],
    guides: ["apartment-door-security-renters", "home-security-audit-checklist"],
  },
  "mini-spy-camera-4k": {
    brand: "InvisiGuard",
    title: t("Mini kamera 4K do domu – monitoring zwierząt i przesyłek", "4K Mini Camera for Home – Pet & Delivery Monitoring"),
    description: t(
      "Kompaktowa mini kamera 4K InvisiGuard z wykrywaniem ruchu i trybem nocnym, z podglądem na żywo w telefonie. Do obserwacji zwierząt, przesyłek lub dodatkowego pokoju – zgodnie z prawem.",
      "Compact InvisiGuard 4K mini camera with motion detection and night mode, streaming live to your phone. For watching pets, deliveries or a spare room, used lawfully."
    ),
    h1: t("Mini kamera 4K InvisiGuard do monitoringu w domu", "InvisiGuard 4K mini camera for home monitoring"),
    name: t("Mini kamera 4K InvisiGuard", "InvisiGuard 4K Mini Camera"),
    imageAlt: t("Mała kamera mini 4K ustawiona na ciemnej powierzchni", "Small 4K mini camera placed on a dark surface"),
    summary: t(
      "Mini kamera 4K pozwala sprawdzić w telefonie, co dzieje się w domu, np. jak radzi sobie pies albo czy kurier zostawił paczkę. Kamerę wolno stosować we własnym domu, ale nie wolno nagrywać osób bez ich wiedzy w miejscach, gdzie oczekują prywatności.",
      "A 4K mini camera lets you check your phone to see what is happening at home, for example how a dog is doing or whether a courier left a parcel. Use it in your own home and never record people without their knowledge where they expect privacy."
    ),
    bestFor: t("Podgląd zwierząt, wejścia z przesyłkami i dodatkowych pomieszczeń we własnym domu.", "Watching pets, delivery drop-off spots and spare rooms in your own home."),
    howToUse: [
      t("Ustaw kamerę tak, aby obejmowała interesujący Cię obszar, i podłącz ją do aplikacji.", "Position the camera to cover the area you care about and connect it to the app."),
      t("Włącz powiadomienia o wykryciu ruchu i sprawdź jakość obrazu w nocy.", "Turn on motion alerts and check image quality at night."),
      t("Zabezpiecz konto w aplikacji silnym, unikalnym hasłem.", "Protect the app account with a strong, unique password."),
    ],
    limitations: t(
      "Kamera nie zastępuje zabezpieczeń drzwi i okien. Ukryte nagrywanie innych osób może naruszać prawo i prywatność, dlatego informuj domowników i gości o monitoringu.",
      "A camera does not replace door and window security. Covertly recording other people can violate privacy laws, so tell household members and guests about monitoring."
    ),
    faqs: [
      { q: t("Czy mogę używać kamery w wynajmowanym mieszkaniu?", "Can I use the camera in a rental?"), a: t("Tak, do monitorowania własnej przestrzeni, o ile nie nagrywasz miejsc wspólnych ani innych osób bez ich wiedzy.", "Yes, to monitor your own space, as long as you do not record shared areas or other people without their knowledge.") },
      { q: t("Jak zabezpieczyć kamerę przed przejęciem?", "How do I protect the camera from being taken over?"), a: t("Ustaw silne hasło, włącz uwierzytelnianie dwuskładnikowe, jeśli aplikacja je obsługuje, i regularnie aktualizuj oprogramowanie.", "Set a strong password, enable two-factor authentication if the app supports it, and keep the firmware updated.") },
    ],
    guides: ["smart-camera-privacy-security"],
  },
  "anti-theft-smart-backpack": {
    brand: "UrbanSafe",
    title: t("Plecak antykradzieżowy z kieszenią RFID i ukrytymi zamkami", "Anti-Theft Backpack with RFID Pocket & Hidden Zippers"),
    description: t(
      "Plecak antykradzieżowy UrbanSafe: ukryte zamki, kieszeń blokująca RFID, port USB i materiał odporny na przecięcie. Sprawdź, jak korzystać z niego w podróży i w mieście.",
      "UrbanSafe anti-theft backpack: hidden zippers, an RFID-blocking pocket, a USB port and cut-resistant material. See how to use it while travelling and commuting."
    ),
    h1: t("Plecak antykradzieżowy UrbanSafe z ukrytymi zamkami", "UrbanSafe anti-theft backpack with hidden zippers"),
    name: t("Plecak antykradzieżowy UrbanSafe", "UrbanSafe Anti-Theft Backpack"),
    imageAlt: t("Osoba z czarnym plecakiem antykradzieżowym na plecach", "Person wearing a black anti-theft backpack"),
    summary: t(
      "Plecak antykradzieżowy utrudnia szybkie otwarcie torby w tłumie dzięki ukrytym zamkom i materiałowi odpornemu na przecięcie. Kieszeń RFID ogranicza ryzyko nieautoryzowanego odczytu kart zbliżeniowych.",
      "An anti-theft backpack makes it harder to open a bag quickly in a crowd, thanks to hidden zippers and cut-resistant material. The RFID pocket reduces the risk of unauthorised reading of contactless cards."
    ),
    bestFor: t("Komunikację miejską, dworce, lotniska i podróże, podczas których nosisz laptop lub dokumenty.", "Public transport, stations, airports and trips where you carry a laptop or documents."),
    howToUse: [
      t("Chowaj zamki po stronie pleców, gdy poruszasz się w tłumie.", "Keep the zippers on the back side when moving through crowds."),
      t("Karty i paszport trzymaj w kieszeni RFID.", "Keep cards and passport in the RFID pocket."),
      t("W kawiarni lub pociągu trzymaj plecak w zasięgu wzroku.", "Keep the backpack within sight in cafés or on trains."),
    ],
    limitations: t(
      "Plecak utrudnia kradzież, ale jej nie wyklucza. Nadal pilnuj rzeczy i nie zostawiaj plecaka bez nadzoru.",
      "A backpack makes theft harder but does not rule it out. Keep watching your belongings and never leave the backpack unattended."
    ),
    faqs: [
      { q: t("Czy plecak antykradzieżowy chroni przed kieszonkowcami?", "Does an anti-theft backpack protect against pickpockets?"), a: t("Utrudnia dostęp do zawartości, bo zamki są ukryte, a materiał trudniej przeciąć. Nie zastępuje jednak uwagi w tłumie.", "It makes access harder because the zippers are hidden and the fabric is harder to cut. It does not replace attention in crowds.") },
      { q: t("Czy port USB ma wbudowany powerbank?", "Does the USB port include a power bank?"), a: t("Port służy do podłączenia własnego powerbanka w środku plecaka. Sprawdź w ofercie sprzedawcy, czy powerbank jest w zestawie.", "The port lets you connect your own power bank inside the backpack. Check the seller's listing to see whether a power bank is included.") },
    ],
    guides: ["phone-theft-response-plan"],
  },
  "outdoor-security-camera": {
    brand: "TP-Link",
    title: t("Kamera wewnętrzna TP-Link Tapo – podgląd domu w telefonie", "TP-Link Tapo Indoor Camera – Watch Your Home on Your Phone"),
    description: t(
      "Kamera wewnętrzna TP-Link Tapo z noktowizją, wykrywaniem ruchu i dwukierunkowym dźwiękiem. Sprawdź, gdzie ją ustawić, jak zabezpieczyć konto i czego kamera nie zastąpi.",
      "TP-Link Tapo indoor camera with night vision, motion detection and two-way audio. See where to place it, how to secure the account and what a camera cannot replace."
    ),
    h1: t("Kamera wewnętrzna TP-Link Tapo do monitoringu domu", "TP-Link Tapo indoor camera for home monitoring"),
    name: t("Kamera wewnętrzna TP-Link Tapo", "TP-Link Tapo Indoor Camera"),
    imageAlt: t("Kamera wewnętrzna TP-Link Tapo obok ekranu aplikacji", "TP-Link Tapo indoor camera next to the app screen"),
    summary: t(
      "Kamera wewnętrzna pozwala sprawdzić w telefonie, co dzieje się w domu, i otrzymywać powiadomienia o ruchu. Najlepiej działa jako uzupełnienie zamków, alarmów i dobrego oświetlenia.",
      "An indoor camera lets you check your phone to see what is happening at home and receive motion alerts. It works best as a complement to locks, alarms and good lighting."
    ),
    bestFor: t("Podgląd mieszkania, dziecka lub zwierzęcia, gdy jesteś poza domem.", "Checking on your home, child or pet while you are away."),
    howToUse: [
      t("Ustaw kamerę tak, aby obejmowała wejście lub główne pomieszczenie.", "Place the camera so it covers the entrance or main room."),
      t("Zmień domyślne hasło i włącz uwierzytelnianie dwuskładnikowe, jeśli jest dostępne.", "Change the default password and enable two-factor authentication if available."),
      t("Regularnie aktualizuj oprogramowanie kamery i aplikacji.", "Keep the camera firmware and app updated."),
    ],
    limitations: t(
      "Kamera wymaga zasilania i sieci Wi-Fi, więc podczas awarii prądu lub internetu może nie działać. Szanuj prywatność domowników i gości.",
      "A camera needs power and Wi-Fi, so it may not work during a power or internet outage. Respect the privacy of household members and guests."
    ),
    faqs: [
      { q: t("Czy kamera działa w nocy?", "Does the camera work at night?"), a: t("Tak, model ma noktowizję. Zasięg zależy od oświetlenia i ustawienia kamery.", "Yes, the model has night vision. The range depends on lighting and camera placement.") },
      { q: t("Czy kamera zastąpi alarm?", "Can a camera replace an alarm?"), a: t("Nie. Kamera pozwala zobaczyć, co się dzieje, ale nie blokuje wejścia. Łącz ją z zabezpieczeniami mechanicznymi i alarmami.", "No. A camera lets you see what is happening but does not block entry. Combine it with mechanical security and alarms.") },
    ],
    guides: ["smart-camera-privacy-security", "home-security-audit-checklist"],
  },
  "personal-safety-alarm": {
    brand: "Birdie",
    title: t("Alarm osobisty 130 dB Birdie z lampą stroboskopową", "Birdie 130 dB Personal Safety Alarm with Strobe Light"),
    description: t(
      "Alarm osobisty Birdie z syreną 130 dB i lampą stroboskopową: mały brelok, który zwraca uwagę otoczenia w niebezpiecznej sytuacji. Sprawdź, jak go nosić i kiedy używać.",
      "Birdie personal safety alarm with a 130 dB siren and strobe light: a small keychain device that draws attention in a dangerous situation. See how to carry and use it."
    ),
    h1: t("Alarm osobisty 130 dB Birdie – głośna syrena i stroboskop", "Birdie 130 dB personal safety alarm with siren and strobe"),
    name: t("Alarm osobisty 130 dB Birdie", "Birdie 130 dB Personal Safety Alarm"),
    imageAlt: t("Grafitowy alarm osobisty Birdie z brelokiem", "Charcoal grey Birdie personal safety alarm with keychain"),
    summary: t(
      "Alarm osobisty to niewielkie urządzenie, które po pociągnięciu zawleczki wydaje bardzo głośny dźwięk. Jego zadaniem jest zwrócenie uwagi przechodniów i zniechęcenie napastnika, a nie obezwładnienie kogokolwiek.",
      "A personal safety alarm is a small device that emits a very loud sound when the pin is pulled. Its purpose is to draw the attention of passers-by and discourage an attacker, not to incapacitate anyone."
    ),
    bestFor: t("Wieczorne powroty, bieganie, komunikację miejską i samotne podróże.", "Evening walks home, running, public transport and solo travel."),
    howToUse: [
      t("Noś alarm w dłoni lub przypięty na zewnątrz torby, a nie na dnie plecaka.", "Carry the alarm in your hand or clipped to the outside of a bag, not at the bottom of a backpack."),
      t("Sprawdź działanie i baterie przed wyjściem.", "Check that it works and check the batteries before you leave."),
      t("W zagrożeniu uruchom alarm, oddal się w bezpieczne miejsce i wezwij pomoc pod numerem 112.", "If threatened, activate the alarm, move to a safe place and call 112 for help."),
    ],
    limitations: t(
      "Alarm nie jest środkiem obezwładniającym. W miejscach bez ludzi może nie przyciągnąć pomocy, dlatego łącz go z planowaniem trasy i kontaktem z bliskimi.",
      "An alarm is not a defensive weapon. In places without people it may not attract help, so combine it with route planning and staying in touch with others."
    ),
    faqs: [
      { q: t("Jak głośny jest alarm osobisty Birdie?", "How loud is the Birdie personal safety alarm?"), a: t("Producent podaje głośność 130 dB. To dźwięk, który ma zwrócić uwagę osób w pobliżu.", "The manufacturer states 130 dB. The sound is meant to attract the attention of people nearby.") },
      { q: t("Czy alarm osobisty można zabrać do samolotu?", "Can I take a personal safety alarm on a plane?"), a: t("Producent opisuje go jako dopuszczony przez TSA. Przed lotem sprawdź aktualne zasady przewoźnika i lotniska.", "The manufacturer describes it as TSA-approved. Before flying, check the current rules of your airline and airport.") },
    ],
    guides: ["location-sharing-family-safety", "edc-essentials-solo-travelers"],
  },
  "hardware-security-key": {
    brand: "Yubico",
    title: t("Klucz bezpieczeństwa YubiKey 5C NFC – sprzętowe 2FA", "YubiKey 5C NFC Security Key – Hardware Two-Factor Authentication"),
    description: t(
      "Klucz sprzętowy YubiKey 5C NFC do logowania dwuskładnikowego odpornego na phishing. Sprawdź, jak działa, do jakich kont go użyć i dlaczego warto mieć klucz zapasowy.",
      "YubiKey 5C NFC hardware key for phishing-resistant two-factor login. See how it works, which accounts to protect and why you should keep a backup key."
    ),
    h1: t("Klucz bezpieczeństwa YubiKey 5C NFC", "YubiKey 5C NFC hardware security key"),
    name: t("Klucz bezpieczeństwa YubiKey 5C NFC", "YubiKey 5C NFC Security Key"),
    imageAlt: t("Klucz sprzętowy YubiKey 5C NFC leżący na biurku", "YubiKey 5C NFC hardware security key lying on a desk"),
    summary: t(
      "Klucz sprzętowy to fizyczne urządzenie, które potwierdza logowanie przez USB-C lub NFC. W przeciwieństwie do kodów SMS jest odporny na typowe strony phishingowe, bo sprawdza, z jaką witryną się łączy.",
      "A hardware key is a physical device that confirms a login over USB-C or NFC. Unlike SMS codes, it resists typical phishing pages because it checks which website it is connecting to."
    ),
    bestFor: t("Ochronę poczty, kont bankowych, menedżerów haseł i kont firmowych.", "Protecting email, banking, password managers and business accounts."),
    howToUse: [
      t("Zarejestruj klucz w ustawieniach bezpieczeństwa najważniejszego konta, np. poczty.", "Register the key in the security settings of your most important account, such as email."),
      t("Dodaj drugi, zapasowy klucz i przechowuj go w innym miejscu.", "Add a second backup key and store it somewhere else."),
      t("Zapisz kody odzyskiwania i sprawdź, czy logowanie kluczem działa.", "Save recovery codes and verify that logging in with the key works."),
    ],
    limitations: t(
      "Klucz chroni tylko te konta, do których go przypiszesz. Zgubienie jedynego klucza bez zapasowej metody może utrudnić odzyskanie dostępu.",
      "A key protects only the accounts you register it with. Losing your only key without a backup method can make account recovery difficult."
    ),
    faqs: [
      { q: t("Czy YubiKey 5C NFC działa z telefonem?", "Does the YubiKey 5C NFC work with a phone?"), a: t("Tak, przez NFC z telefonami obsługującymi tę funkcję lub przez złącze USB-C.", "Yes, over NFC with phones that support it, or through the USB-C connector.") },
      { q: t("Czym klucz sprzętowy różni się od kodów SMS?", "How is a hardware key different from SMS codes?"), a: t("Kod SMS można przechwycić lub wyłudzić, a klucz sprzętowy wymaga fizycznej obecności i weryfikuje adres strony logowania.", "An SMS code can be intercepted or phished, while a hardware key requires physical presence and verifies the login site's address.") },
    ],
    guides: ["passkeys-vs-hardware-security-keys", "sim-swap-account-takeover-response", "phishing-resistant-mfa-small-business"],
  },
  "solar-emergency-radio": {
    brand: "Security Mood",
    title: t("Radio awaryjne NOAA z korbką, panelem solarnym i powerbankiem", "NOAA Emergency Radio with Hand Crank, Solar Panel & Power Bank"),
    description: t(
      "Radio awaryjne zasilane na 5 sposobów: panel solarny, korbka, USB, baterie AAA i akumulator. Odbiór komunikatów, latarka LED i ładowanie telefonu podczas przerwy w dostawie prądu.",
      "Emergency radio powered five ways: solar panel, hand crank, USB, AAA batteries and internal battery. Alerts, an LED flashlight and phone charging during a power outage."
    ),
    h1: t("Radio awaryjne z korbką i panelem solarnym", "Emergency radio with hand crank and solar panel"),
    name: t("Radio awaryjne z korbką i panelem solarnym", "Emergency Radio with Hand Crank and Solar Panel"),
    imageAlt: t("Pomarańczowe radio awaryjne z panelem solarnym i korbką", "Orange emergency radio with solar panel and hand crank"),
    summary: t(
      "Radio awaryjne pozwala słuchać komunikatów, gdy nie działa internet lub prąd. Kilka źródeł zasilania – korbka, panel solarny, USB i baterie – sprawia, że radio można uruchomić także podczas dłuższej awarii.",
      "An emergency radio lets you hear announcements when the internet or power is down. Several power sources – hand crank, solar panel, USB and batteries – mean it can run even during a longer outage."
    ),
    bestFor: t("Zestaw awaryjny w domu, torbę ewakuacyjną i samochód.", "A home emergency kit, evacuation bag and car."),
    howToUse: [
      t("Naładuj akumulator i sprawdź odbiór stacji radiowych w swojej okolicy.", "Charge the battery and check reception of radio stations in your area."),
      t("Podczas awarii rozłóż antenę i wyszukaj stacje nadające komunikaty.", "During an outage, extend the antenna and look for stations broadcasting announcements."),
      t("Korbkę i panel solarny traktuj jako zasilanie awaryjne, gdy nie ma innej możliwości.", "Treat the crank and solar panel as backup power when nothing else is available."),
    ],
    limitations: t(
      "Funkcja alertów pogodowych NOAA działa w USA. W Polsce korzystaj z lokalnych stacji radiowych i komunikatów RCB. Ładowanie korbką jest powolne.",
      "NOAA weather alerts work in the US. Elsewhere, rely on local radio stations and official alerts. Crank charging is slow."
    ),
    faqs: [
      { q: t("Czy radio odbiera alerty RCB?", "Does the radio receive Polish emergency alerts?"), a: t("Radio odbiera zwykłe stacje FM/AM, więc komunikaty usłyszysz w programach radiowych. Alerty RCB są wysyłane SMS-em na telefony.", "The radio receives regular FM/AM stations, so you can hear announcements on radio programmes. Polish RCB alerts are sent by SMS to phones.") },
      { q: t("Czy radiem można naładować telefon?", "Can the radio charge a phone?"), a: t("Ma wbudowany akumulator i port do ładowania małych urządzeń. Traktuj to jako awaryjne doładowanie, a nie pełne ładowanie.", "It has a built-in battery and a port for charging small devices. Treat it as an emergency top-up, not a full charge.") },
    ],
    guides: ["backup-power-home-emergency", "household-communications-plan-outage", "winter-storm-power-outage-home-safety"],
  },
  "smart-door-lock": {
    brand: "Wyze",
    title: t("Zamek smart Wyze Auto-Lock Bolt v2 – odcisk palca i Wi-Fi", "Wyze Auto-Lock Bolt v2 Smart Lock – Fingerprint & Wi-Fi"),
    description: t(
      "Zamek smart Wyze Auto-Lock Bolt v2 z czytnikiem linii papilarnych i sterowaniem przez Wi-Fi. Sprawdź, jak działa automatyczne zamykanie i na co zwrócić uwagę przed montażem.",
      "Wyze Auto-Lock Bolt v2 smart lock with a fingerprint reader and Wi-Fi control. See how auto-locking works and what to check before installation."
    ),
    h1: t("Zamek smart Wyze Auto-Lock Bolt v2", "Wyze Auto-Lock Bolt v2 smart lock"),
    name: t("Zamek smart Wyze Auto-Lock Bolt v2", "Wyze Auto-Lock Bolt v2"),
    imageAlt: t("Zamek smart Wyze Auto-Lock Bolt z czytnikiem linii papilarnych", "Wyze Auto-Lock Bolt smart lock with fingerprint reader"),
    summary: t(
      "Zamek smart pozwala otwierać drzwi odciskiem palca i sprawdzać stan zamka w aplikacji. Automatyczne zamykanie pomaga uniknąć sytuacji, w której drzwi zostają niezamknięte.",
      "A smart lock lets you open the door with a fingerprint and check the lock status in the app. Auto-locking helps avoid leaving the door unlocked."
    ),
    bestFor: t("Drzwi wejściowe w domu lub mieszkaniu, gdzie chcesz wchodzić bez klucza.", "Front doors at home or in an apartment where you want keyless entry."),
    howToUse: [
      t("Sprawdź wymiary i typ drzwi przed zakupem.", "Check the door dimensions and type before buying."),
      t("Dodaj odciski domowników i ustaw kod zapasowy.", "Enroll household fingerprints and set a backup code."),
      t("Włącz automatyczne zamykanie i przetestuj je kilka razy.", "Enable auto-lock and test it several times."),
    ],
    limitations: t(
      "Zamek wymaga baterii, a funkcje zdalne – połączenia z siecią. Najemcy powinni uzgodnić montaż z właścicielem.",
      "The lock needs batteries, and remote features need a network connection. Renters should agree installation with the landlord."
    ),
    faqs: [
      { q: t("Czy zamek sam się zamyka?", "Does the lock lock itself?"), a: t("Model ma funkcję automatycznego zamykania, którą można skonfigurować w aplikacji.", "The model has an auto-lock feature that can be configured in the app.") },
      { q: t("Czy zamek smart wystarczy do zabezpieczenia drzwi?", "Is a smart lock enough to secure a door?"), a: t("Nie zawsze. Liczy się też stan drzwi i ościeżnicy, dlatego warto połączyć go z dodatkową blokadą lub alarmem.", "Not always. The condition of the door and frame also matters, so consider combining it with an extra lock or alarm.") },
    ],
    guides: ["apartment-door-security-renters"],
  },
  "tactical-pen": {
    brand: "Clip-and-Carry",
    title: t("Pochwa Kydex na multitool – etui do noszenia przy pasku", "Kydex Multitool Sheath – Belt Carry Holster"),
    description: t(
      "Pochwa Kydex Clip-and-Carry do noszenia multitoola przy pasku: szybki dostęp i stabilne mocowanie. Sprawdź, jak dopasować ją do swojego narzędzia i jak nosić ją wygodnie.",
      "Clip-and-Carry Kydex sheath for carrying a multitool on your belt: quick access and a secure fit. See how to match it to your tool and carry it comfortably."
    ),
    h1: t("Pochwa Kydex Clip-and-Carry na multitool", "Clip-and-Carry Kydex multitool sheath"),
    name: t("Pochwa Kydex na multitool", "Kydex Multitool Sheath"),
    imageAlt: t("Pochwa Kydex na multitool z klipsem do paska", "Kydex multitool sheath with belt clip"),
    summary: t(
      "Pochwa Kydex pozwala nosić multitool przy pasku, dzięki czemu narzędzie jest zawsze pod ręką i nie gubi się w torbie. To praktyczny element codziennego wyposażenia EDC.",
      "A Kydex sheath lets you carry a multitool on your belt, so the tool is always at hand and does not get lost in a bag. It is a practical part of everyday carry (EDC)."
    ),
    bestFor: t("Osoby, które często korzystają z multitoola w pracy, w podróży lub na wyjeździe.", "People who often use a multitool at work, while travelling or outdoors."),
    howToUse: [
      t("Sprawdź, czy pochwa pasuje do modelu Twojego multitoola.", "Check that the sheath fits your multitool model."),
      t("Przypnij ją do paska w miejscu, z którego łatwo wyjmiesz narzędzie.", "Clip it to your belt where you can easily draw the tool."),
      t("Przed podróżą sprawdź zasady przewozu narzędzi.", "Before travelling, check the rules for carrying tools."),
    ],
    limitations: t(
      "Pochwa nie zawiera multitoola. W samolotach i niektórych obiektach narzędzia wielofunkcyjne mogą być niedozwolone.",
      "The sheath does not include a multitool. Multi-tools may not be allowed on planes or in some venues."
    ),
    faqs: [
      { q: t("Czy w zestawie jest multitool?", "Is a multitool included?"), a: t("Nie, to sama pochwa. Multitool trzeba mieć osobno.", "No, this is the sheath only. You need a multitool separately.") },
      { q: t("Czy pochwa pasuje do każdego multitoola?", "Does the sheath fit every multitool?"), a: t("Nie. Pochwy Kydex są zwykle formowane pod konkretne modele, więc sprawdź zgodność w ofercie sprzedawcy.", "No. Kydex sheaths are usually moulded for specific models, so check compatibility in the seller's listing.") },
    ],
    guides: ["edc-essentials-solo-travelers"],
  },
  "pepper-spray-gel": {
    brand: "SABRE",
    title: t("Gaz pieprzowy SABRE w breloku – ochrona osobista", "SABRE Keychain Pepper Spray – Personal Protection"),
    description: t(
      "Gaz pieprzowy SABRE w breloku z klapką szybkiego otwarcia: kompaktowy środek ochrony osobistej do noszenia przy kluczach. Sprawdź zasady bezpiecznego przechowywania i przepisy.",
      "SABRE keychain pepper spray with a fast flip top: a compact personal protection item carried on your keys. See safe storage tips and check local rules."
    ),
    h1: t("Gaz pieprzowy SABRE w breloku do kluczy", "SABRE pepper spray on a keychain"),
    name: t("Gaz pieprzowy SABRE w breloku", "SABRE Keychain Pepper Spray"),
    imageAlt: t("Gaz pieprzowy SABRE w breloku z klipsem", "SABRE pepper spray keychain with clip"),
    summary: t(
      "Gaz pieprzowy w breloku to środek ochrony osobistej, który można nosić przy kluczach. W Polsce posiadanie gazu pieprzowego przez osoby pełnoletnie jest co do zasady dozwolone, ale używać go wolno wyłącznie w obronie koniecznej.",
      "Keychain pepper spray is a personal protection item that can be carried on your keys. Rules on carrying and using pepper spray differ by country, so check local law before buying or travelling with it."
    ),
    bestFor: t("Osoby dorosłe, które chcą mieć przy sobie środek ochrony podczas wieczornych powrotów lub podróży.", "Adults who want a protection item on hand during evening walks or travel."),
    howToUse: [
      t("Przypnij brelok do kluczy, aby zawsze był w tym samym miejscu.", "Attach the keychain to your keys so it is always in the same place."),
      t("Przeczytaj instrukcję producenta i sprawdź datę ważności.", "Read the manufacturer's instructions and check the expiry date."),
      t("Przechowuj poza zasięgiem dzieci i z dala od wysokiej temperatury.", "Keep it out of children's reach and away from high temperatures."),
    ],
    limitations: t(
      "Gaz pieprzowy nie gwarantuje bezpieczeństwa i może być użyty tylko zgodnie z prawem, w obronie koniecznej. Nie przewoź go w bagażu podręcznym w samolocie.",
      "Pepper spray does not guarantee safety and may only be used lawfully, in self-defence. Do not carry it in aircraft cabin baggage."
    ),
    faqs: [
      { q: t("Czy gaz pieprzowy jest legalny w Polsce?", "Is pepper spray legal in Poland?"), a: t("Osoby pełnoletnie mogą w Polsce posiadać ręczny miotacz gazu. Użycie jest dopuszczalne tylko w granicach obrony koniecznej. Przed wyjazdem za granicę sprawdź przepisy danego kraju.", "Rules vary by country and sometimes by region. Check local law before buying, carrying or travelling with pepper spray.") },
      { q: t("Czy można zabrać gaz pieprzowy do samolotu?", "Can I take pepper spray on a plane?"), a: t("Zwykle nie jest on dozwolony w bagażu podręcznym. Sprawdź zasady przewoźnika przed lotem.", "It is usually not allowed in cabin baggage. Check your airline's rules before flying.") },
    ],
    guides: ["edc-essentials-solo-travelers", "solo-travel-edc-safety"],
  },
  "door-security-bar": {
    brand: "AceMining",
    title: t("Blokada drzwi AceMining – regulowana zapora zabezpieczająca", "AceMining Door Security Bar – Adjustable Door Jammer"),
    description: t(
      "Regulowana blokada drzwi AceMining do domu i mieszkania: mechaniczna zapora, która utrudnia otwarcie drzwi od zewnątrz. Sprawdź, do jakich drzwi pasuje i jak jej używać.",
      "Adjustable AceMining door security bar for homes and apartments: a mechanical brace that makes it harder to open a door from outside. See which doors it fits and how to use it."
    ),
    h1: t("Blokada drzwi AceMining – regulowana zapora do drzwi", "AceMining adjustable door security bar"),
    name: t("Blokada drzwi AceMining", "AceMining Door Security Bar"),
    imageAlt: t("Regulowana blokada drzwi oparta o drzwi wejściowe", "Adjustable door security bar braced against an entrance door"),
    summary: t(
      "Blokada drzwi to regulowana belka, którą opiera się o drzwi od wewnątrz. Dodaje mechaniczną przeszkodę, która utrudnia otwarcie drzwi nawet wtedy, gdy ktoś pokona zamek.",
      "A door security bar is an adjustable brace placed against the inside of a door. It adds a mechanical obstacle that makes opening the door harder even if someone defeats the lock."
    ),
    bestFor: t("Mieszkania, domy i wynajmowane lokale z drzwiami otwieranymi do wewnątrz.", "Apartments, houses and rentals with inward-opening doors."),
    howToUse: [
      t("Dopasuj długość blokady do drzwi.", "Adjust the bar length to fit the door."),
      t("Oprzyj dolny koniec stabilnie o podłogę.", "Rest the lower end firmly on the floor."),
      t("Zdejmij blokadę przed wyjściem i nie zastawiaj drogi ewakuacji.", "Remove the bar before leaving and never block an escape route."),
    ],
    limitations: t(
      "Blokada działa od wewnątrz, więc nie zabezpiecza mieszkania, gdy nikogo nie ma. Skuteczność zależy od rodzaju drzwi i podłogi.",
      "The bar works from the inside, so it does not secure a home when nobody is there. Effectiveness depends on the door and floor type."
    ),
    faqs: [
      { q: t("Czy blokada pasuje do drzwi balkonowych?", "Does the bar fit balcony doors?"), a: t("Wiele regulowanych blokad pasuje także do drzwi przesuwnych. Sprawdź wymiary w ofercie sprzedawcy.", "Many adjustable bars also fit sliding doors. Check the dimensions in the seller's listing.") },
      { q: t("Czy najemca może używać blokady drzwi?", "Can a renter use a door security bar?"), a: t("Tak, blokada nie wymaga wiercenia ani trwałych zmian, więc łatwo ją zabrać przy wyprowadzce.", "Yes, the bar needs no drilling or permanent changes, so it is easy to take with you when you move out.") },
    ],
    guides: ["apartment-door-security-renters", "hotel-room-security-checklist"],
  },
  "water-filtration-straw": {
    brand: "LifeStraw",
    title: t("Filtr do wody LifeStraw – słomka filtrująca na awarie", "LifeStraw Personal Water Filter – Filter Straw for Emergencies"),
    description: t(
      "Osobisty filtr do wody LifeStraw w formie słomki: pozwala pić wodę z naturalnych źródeł w sytuacji awaryjnej. Sprawdź, co filtruje, jak go używać i gdzie go przechowywać.",
      "LifeStraw personal water filter straw: lets you drink from natural sources in an emergency. See what it filters, how to use it and where to store it."
    ),
    h1: t("Filtr do wody LifeStraw – osobista słomka filtrująca", "LifeStraw personal water filter straw"),
    name: t("Filtr do wody LifeStraw", "LifeStraw Personal Water Filter"),
    imageAlt: t("Filtr do wody LifeStraw w kształcie słomki", "LifeStraw water filter shaped like a straw"),
    summary: t(
      "Słomka filtrująca pozwala pić bezpośrednio z jeziora, strumienia lub innego źródła, zatrzymując część zanieczyszczeń. To lekki element zestawu awaryjnego i torby ewakuacyjnej.",
      "A filter straw lets you drink directly from a lake, stream or other source while trapping some contaminants. It is a lightweight part of an emergency kit or evacuation bag."
    ),
    bestFor: t("Zestaw awaryjny, ewakuację, wędrówki i sytuacje, gdy nie ma dostępu do bezpiecznej wody.", "Emergency kits, evacuation, hiking and situations without safe water."),
    howToUse: [
      t("Przed pierwszym użyciem przygotuj filtr zgodnie z instrukcją producenta.", "Prepare the filter according to the manufacturer's instructions before first use."),
      t("Pij bezpośrednio przez słomkę z dostępnego źródła.", "Drink directly through the straw from an available source."),
      t("Po użyciu przedmuchaj filtr i wysusz go zgodnie z instrukcją.", "After use, blow through the filter and dry it as instructed."),
    ],
    limitations: t(
      "Filtr nie usuwa wszystkich rodzajów zanieczyszczeń, np. chemicznych czy wirusów, jeśli producent tego nie deklaruje. Stosuj się do komunikatów służb o jakości wody.",
      "A filter does not remove every type of contaminant, such as chemicals or viruses, unless the manufacturer says so. Follow official water-quality advisories."
    ),
    faqs: [
      { q: t("Czy filtr zastąpi zapas wody w domu?", "Can a filter replace stored water at home?"), a: t("Nie. Podstawą jest zapas wody pitnej, a filtr jest uzupełnieniem na wypadek, gdy zapas się skończy.", "No. Stored drinking water is the basis, and a filter is a supplement in case the supply runs out.") },
      { q: t("Jak długo działa filtr?", "How long does the filter last?"), a: t("Żywotność zależy od modelu i jakości wody. Sprawdź dane producenta.", "Lifespan depends on the model and water quality. Check the manufacturer's data.") },
    ],
    guides: ["safe-water-after-emergency-advisory", "emergency-water-storage-home"],
  },
  "faraday-bag": {
    brand: "Mission Darkness",
    title: t("Torba Faradaya na telefon – blokada sygnału Mission Darkness", "Faraday Bag for Phones – Mission Darkness Signal Blocking"),
    description: t(
      "Torba Faradaya Mission Darkness bez okienka blokuje sygnał telefonu i kluczyka zbliżeniowego. Sprawdź, do czego służy worek Faradaya, jak go używać i jak przetestować szczelność.",
      "Mission Darkness non-window Faraday bag blocks phone and key fob signals. See what a Faraday bag is for, how to use it and how to test that it seals properly."
    ),
    h1: t("Torba Faradaya na telefon Mission Darkness", "Mission Darkness Faraday bag for phones"),
    name: t("Torba Faradaya na telefon", "Faraday Bag for Phones"),
    imageAlt: t("Czarna torba Faradaya Mission Darkness na telefon", "Black Mission Darkness Faraday bag for phones"),
    summary: t(
      "Torba Faradaya to pokrowiec z materiału ekranującego, który odcina telefon lub kluczyk samochodowy od sygnałów radiowych: sieci komórkowej, Wi-Fi, Bluetooth i GPS. Przydaje się, gdy chcesz ograniczyć śledzenie lokalizacji urządzenia albo zabezpieczyć kluczyk zbliżeniowy.",
      "A Faraday bag is a pouch made of shielding material that cuts a phone or car key fob off from radio signals: mobile network, Wi-Fi, Bluetooth and GPS. It is useful when you want to limit location tracking or protect a keyless car fob."
    ),
    bestFor: t("Ochronę kluczyków zbliżeniowych przed kradzieżą na tzw. walizkę oraz prywatność telefonu w podróży.", "Protecting keyless car fobs from relay theft and keeping a phone private while travelling."),
    howToUse: [
      t("Włóż telefon lub kluczyk do środka i dokładnie zamknij zamknięcie.", "Put the phone or key fob inside and close the seal completely."),
      t("Zadzwoń na schowany telefon – jeśli nie dzwoni, torba blokuje sygnał.", "Call the stored phone – if it does not ring, the bag is blocking the signal."),
      t("Regularnie powtarzaj test, bo materiał może się zużywać.", "Repeat the test regularly, because the material can wear out."),
    ],
    limitations: t(
      "Telefon w torbie nie odbiera połączeń ani powiadomień. Torba nie chroni danych na urządzeniu ani nie zastępuje blokady ekranu.",
      "A phone inside the bag cannot receive calls or notifications. The bag does not protect data on the device or replace a screen lock."
    ),
    faqs: [
      { q: t("Czy torba Faradaya blokuje GPS?", "Does a Faraday bag block GPS?"), a: t("Tak, prawidłowo zamknięta torba odcina sygnały radiowe, w tym GPS, sieć komórkową, Wi-Fi i Bluetooth.", "Yes, a properly closed bag blocks radio signals, including GPS, mobile network, Wi-Fi and Bluetooth.") },
      { q: t("Czy torba Faradaya chroni kluczyk samochodowy?", "Does a Faraday bag protect a car key fob?"), a: t("Tak, kluczyk w szczelnej torbie nie wysyła sygnału, który złodzieje mogą wzmocnić przy kradzieży na tzw. walizkę.", "Yes, a fob inside a sealed bag does not emit the signal that thieves can relay in a relay attack.") },
      { q: t("Jak sprawdzić, czy torba działa?", "How do I check if the bag works?"), a: t("Włóż telefon, zamknij torbę i zadzwoń na ten numer. Brak sygnału oznacza, że torba działa.", "Put a phone inside, close the bag and call that number. If it does not ring, the bag works.") },
    ],
    guides: ["digital-privacy-cyber-shield-guide", "travel-privacy-kit"],
  },
  "emergency-food-supply": {
    brand: "Security Mood",
    title: t("Prepper's Long-Term Survival Guide – książka o przygotowaniu", "Prepper's Long-Term Survival Guide – Preparedness Book"),
    description: t(
      "Książka Prepper's Long-Term Survival Guide o długoterminowym przygotowaniu, życiu bez dostępu do sieci i bezpieczeństwie żywnościowym. Sprawdź, dla kogo będzie przydatna.",
      "Prepper's Long-Term Survival Guide book on long-term preparedness, off-grid living and food security. See who it is useful for."
    ),
    h1: t("Prepper's Long-Term Survival Guide – poradnik przygotowania", "Prepper's Long-Term Survival Guide – preparedness book"),
    name: t("Książka Prepper's Long-Term Survival Guide", "Prepper's Long-Term Survival Guide (Book)"),
    imageAlt: t("Okładka książki Prepper's Long-Term Survival Guide", "Cover of the book Prepper's Long-Term Survival Guide"),
    summary: t(
      "To książka, a nie zapas żywności. Opisuje długoterminowe przygotowanie na sytuacje kryzysowe, w tym zapasy, wodę i samodzielność. Najlepiej traktować ją jako uzupełnienie praktycznego zestawu awaryjnego.",
      "This is a book, not a food supply. It covers long-term emergency preparedness, including supplies, water and self-reliance. Treat it as a complement to a practical emergency kit."
    ),
    bestFor: t("Osoby, które chcą pogłębić wiedzę o długoterminowym przygotowaniu.", "People who want to learn more about long-term preparedness."),
    howToUse: [
      t("Przeczytaj książkę i wypisz działania pasujące do Twojej sytuacji.", "Read the book and list the actions that fit your situation."),
      t("Porównaj zalecenia z oficjalnymi poradnikami, np. RCB lub Ready.gov.", "Compare the advice with official guides such as Ready.gov."),
      t("Zacznij od podstaw: woda, żywność, światło i łączność na 72 godziny.", "Start with the basics: water, food, light and communication for 72 hours."),
    ],
    limitations: t(
      "Książka jest w języku angielskim i opisuje głównie realia amerykańskie. Nie zastępuje oficjalnych zaleceń dla Twojego regionu.",
      "The book mainly describes US conditions. It does not replace official advice for your region."
    ),
    faqs: [
      { q: t("Czy to zestaw żywności awaryjnej?", "Is this an emergency food supply?"), a: t("Nie, to poradnik w formie książki. Żywność długoterminową trzeba kupić osobno.", "No, it is a guidebook. Long-term food has to be bought separately.") },
      { q: t("W jakim języku jest książka?", "What language is the book in?"), a: t("W języku angielskim.", "English.") },
    ],
    guides: ["ultimate-survival-kit-checklist-2026", "emergency-water-storage-home"],
  },
  "portable-safe": {
    brand: "Security Mood",
    title: t("Przenośny sejf z linką – skrytka na klucze i dokumenty", "Portable Lock Box Safe – Secure Storage for Keys & Documents"),
    description: t(
      "Przenośny sejf zamykany na szyfr, do użytku w domu i w podróży. Sprawdź, jak zabezpieczyć klucze, dokumenty i drobne wartościowe rzeczy w hotelu lub wynajmie.",
      "Portable combination lock box for home and travel. See how to secure keys, documents and small valuables in a hotel or rental."
    ),
    h1: t("Przenośny sejf – skrytka na klucze i drobne wartościowe rzeczy", "Portable lock box safe for keys and small valuables"),
    name: t("Przenośny sejf z linką", "Portable Lock Box Safe"),
    imageAlt: t("Przenośny sejf z linką zabezpieczającą", "Portable safe with security cable"),
    summary: t(
      "Przenośny sejf to niewielka skrytka zamykana na kod, którą można przymocować linką do stałego elementu. Sprawdza się na klucze zapasowe, dokumenty i drobne przedmioty.",
      "A portable safe is a small combination lock box that can be attached with a cable to a fixed object. It works well for spare keys, documents and small items."
    ),
    bestFor: t("Podróże, wynajem krótkoterminowy, przechowalnie i dom.", "Travel, short-term rentals, storage areas and home."),
    howToUse: [
      t("Ustaw własny kod i sprawdź, czy działa.", "Set your own code and check that it works."),
      t("Przymocuj sejf linką do stabilnego elementu.", "Attach the safe with its cable to a stable object."),
      t("Nie zapisuj kodu na sejfie ani obok niego.", "Do not write the code on or near the safe."),
    ],
    limitations: t(
      "Mały sejf chroni przed przypadkowym dostępem, ale nie zastępuje sejfu antywłamaniowego.",
      "A small lock box protects against casual access but does not replace a burglary-resistant safe."
    ),
    faqs: [
      { q: t("Czy sejf można zostawić na zewnątrz?", "Can the safe be left outdoors?"), a: t("Sprawdź w specyfikacji producenta, czy model jest odporny na warunki atmosferyczne.", "Check the manufacturer's specifications to see whether the model is weather-resistant.") },
      { q: t("Co można w nim przechowywać?", "What can I store in it?"), a: t("Klucze, karty, dokumenty i drobne przedmioty, które mieszczą się w środku.", "Keys, cards, documents and small items that fit inside.") },
    ],
    guides: ["hotel-room-security-checklist"],
  },
  "webcam-covers": {
    brand: "CloudValley",
    title: t("Zaślepka na kamerę laptopa CloudValley – zestaw 2 szt.", "CloudValley Webcam Cover Slide – 2-Pack Laptop Camera Cover"),
    description: t(
      "Ultracienkie zaślepki CloudValley na kamerę laptopa, tabletu lub telefonu, 2 sztuki. Prosty sposób na fizyczne zasłonięcie obiektywu, gdy z kamery nie korzystasz.",
      "Ultra-thin CloudValley covers for laptop, tablet or phone cameras, 2 pack. A simple way to physically cover the lens when you are not using the camera."
    ),
    h1: t("Zaślepki na kamerę CloudValley – zestaw 2 szt.", "CloudValley webcam covers – 2 pack"),
    name: t("Zaślepki na kamerę CloudValley (2 szt.)", "CloudValley Webcam Covers (2 Pack)"),
    imageAlt: t("Cienka zaślepka na kamerę laptopa", "Thin laptop webcam cover"),
    summary: t(
      "Zaślepka na kamerę to fizyczna przesłona, która zakrywa obiektyw, gdy nie prowadzisz rozmowy wideo. Daje pewność, że kamera nie pokaże obrazu, nawet jeśli aplikacja uzyska do niej dostęp.",
      "A webcam cover is a physical slider that covers the lens when you are not on a video call. It ensures the camera cannot show an image even if an app gains access to it."
    ),
    bestFor: t("Pracę zdalną, naukę online i każdego, kto chce mieć kontrolę nad kamerą.", "Remote work, online learning and anyone who wants control over the camera."),
    howToUse: [
      t("Przyklej zaślepkę nad obiektywem, nie zasłaniając czujników.", "Stick the cover over the lens without blocking sensors."),
      t("Zasuwaj ją zawsze, gdy nie korzystasz z kamery.", "Slide it closed whenever you are not using the camera."),
      t("Sprawdź, czy nie przeszkadza w zamykaniu laptopa.", "Check that it does not interfere with closing the laptop."),
    ],
    limitations: t(
      "Zaślepka nie blokuje mikrofonu. Grubsze zaślepki mogą przeszkadzać w zamknięciu niektórych laptopów.",
      "A cover does not block the microphone. Thicker covers may interfere with closing some laptops."
    ),
    faqs: [
      { q: t("Czy zaślepka chroni przed podsłuchem?", "Does a webcam cover protect against eavesdropping?"), a: t("Nie, blokuje tylko obraz z kamery. Mikrofon działa niezależnie.", "No, it only blocks the camera image. The microphone works independently.") },
      { q: t("Czy zaślepka pasuje do telefonu?", "Does the cover fit a phone?"), a: t("Można jej używać na kamerach laptopów, tabletów i telefonów, o ile jest miejsce na przyklejenie.", "It can be used on laptop, tablet and phone cameras as long as there is room to attach it.") },
    ],
    guides: ["secure-your-smart-home-guide", "digital-privacy-cyber-shield-guide"],
  },
  "rfid-wallet": {
    brand: "Ridge",
    title: t("Portfel RFID Ridge – ochrona kart zbliżeniowych", "Ridge RFID Wallet – Protection for Contactless Cards"),
    description: t(
      "Minimalistyczny portfel RFID Ridge blokuje nieautoryzowany odczyt kart zbliżeniowych. Sprawdź, jak działa ochrona RFID, co zmieści portfel i kiedy ma sens.",
      "Minimalist Ridge RFID wallet blocks unauthorised reading of contactless cards. See how RFID protection works, what the wallet holds and when it makes sense."
    ),
    h1: t("Portfel RFID Ridge – minimalistyczny portfel z ochroną kart", "Ridge RFID wallet – minimalist wallet with card protection"),
    name: t("Portfel RFID Ridge", "Ridge RFID Wallet"),
    imageAlt: t("Minimalistyczny portfel Ridge z kartami", "Minimalist Ridge wallet with cards"),
    summary: t(
      "Portfel RFID ma warstwę ekranującą, która utrudnia odczyt kart zbliżeniowych i dokumentów z chipem RFID przez osoby postronne. Jest smukły, więc mieści się w kieszeni.",
      "An RFID wallet has a shielding layer that makes it harder for others to read contactless cards and RFID-enabled documents. It is slim, so it fits in a pocket."
    ),
    bestFor: t("Codzienne noszenie kart i podróże komunikacją miejską.", "Everyday card carry and travelling on public transport."),
    howToUse: [
      t("Włóż karty do przegródki portfela.", "Put your cards in the wallet's slot."),
      t("Trzymaj portfel zamknięty, gdy go nie używasz.", "Keep the wallet closed when not in use."),
      t("Regularnie sprawdzaj historię transakcji na koncie.", "Check your account transaction history regularly."),
    ],
    limitations: t(
      "Ochrona RFID nie zabezpiecza przed phishingiem ani kradzieżą danych karty w internecie. Karty płatnicze mają też własne zabezpieczenia transakcji zbliżeniowych.",
      "RFID protection does not guard against phishing or online card data theft. Payment cards also have their own protections for contactless transactions."
    ),
    faqs: [
      { q: t("Czy portfel RFID jest potrzebny?", "Do I need an RFID wallet?"), a: t("To dodatkowa warstwa ochrony. Największe znaczenie ma dla osób, które często przebywają w tłumie lub podróżują.", "It is an extra layer of protection. It matters most for people who often spend time in crowds or travel.") },
      { q: t("Ile kart mieści portfel Ridge?", "How many cards does the Ridge wallet hold?"), a: t("Liczba zależy od wersji. Sprawdź szczegóły w ofercie sprzedawcy.", "The number depends on the version. Check the seller's listing for details.") },
    ],
    guides: ["rfid-passport-wallet-travel-checklist", "digital-privacy-cyber-shield-guide"],
  },
  "privacy-screen": {
    brand: "Kensington",
    title: t("Filtr prywatyzujący Kensington na ekran laptopa", "Kensington Magnetic Privacy Screen for Laptops"),
    description: t(
      "Magnetyczny filtr prywatyzujący Kensington ogranicza widoczność ekranu z boku. Sprawdź, jak chronić dane na laptopie w pociągu, samolocie i kawiarni.",
      "Kensington magnetic privacy screen limits side viewing of your display. See how to protect laptop data on trains, planes and in cafés."
    ),
    h1: t("Filtr prywatyzujący Kensington na ekran", "Kensington magnetic privacy screen"),
    name: t("Filtr prywatyzujący Kensington", "Kensington Magnetic Privacy Screen"),
    imageAlt: t("Laptop z magnetycznym filtrem prywatyzującym na ekranie", "Laptop with a magnetic privacy screen on the display"),
    summary: t(
      "Filtr prywatyzujący przyciemnia obraz widziany pod kątem, więc osoby siedzące obok widzą ciemny ekran. Przydaje się podczas pracy z poufnymi danymi w miejscach publicznych.",
      "A privacy screen darkens the image seen from an angle, so people sitting next to you see a dark display. It helps when working with confidential data in public places."
    ),
    bestFor: t("Pracę zdalną w podróży, pociągi, samoloty i przestrzenie coworkingowe.", "Remote work while travelling, trains, planes and coworking spaces."),
    howToUse: [
      t("Dobierz filtr do rozmiaru i proporcji ekranu.", "Choose a filter that matches your screen size and aspect ratio."),
      t("Zamocuj go magnetycznie lub zgodnie z instrukcją.", "Attach it magnetically or as instructed."),
      t("Zdejmij filtr, gdy chcesz pokazać ekran innym osobom.", "Remove the filter when you want to show the screen to others."),
    ],
    limitations: t(
      "Filtr zmniejsza jasność ekranu i nie chroni przed złośliwym oprogramowaniem.",
      "The filter reduces screen brightness and does not protect against malware."
    ),
    faqs: [
      { q: t("Czy filtr pasuje do każdego laptopa?", "Does the filter fit every laptop?"), a: t("Nie, trzeba dobrać rozmiar do przekątnej i proporcji ekranu.", "No, you need to match the size to your screen diagonal and aspect ratio.") },
      { q: t("Czy filtr wpływa na jakość obrazu?", "Does the filter affect image quality?"), a: t("Obraz może być nieco ciemniejszy, co zwykle rekompensuje się zwiększeniem jasności.", "The image may be slightly darker, which is usually offset by increasing brightness.") },
    ],
    guides: ["digital-privacy-cyber-shield-guide", "travel-privacy-kit"],
  },
  "first-aid-kit": {
    brand: "Surviveware",
    title: t("Apteczka wodoodporna Surviveware – zestaw pierwszej pomocy", "Surviveware Waterproof First Aid Kit – Emergency Medical Kit"),
    description: t(
      "Wodoodporna apteczka Surviveware do domu, samochodu i podróży. Sprawdź, co powinna zawierać apteczka, jak ją uzupełniać i gdzie przechowywać.",
      "Surviveware waterproof first aid kit for home, car and travel. See what a first aid kit should contain, how to restock it and where to keep it."
    ),
    h1: t("Apteczka wodoodporna Surviveware", "Surviveware waterproof first aid kit"),
    name: t("Apteczka wodoodporna Surviveware", "Surviveware Waterproof First Aid Kit"),
    imageAlt: t("Apteczka pierwszej pomocy w wodoodpornym etui", "First aid kit in a waterproof case"),
    summary: t(
      "Apteczka to podstawowy element zestawu awaryjnego w domu, samochodzie i torbie podróżnej. Wodoodporne etui chroni zawartość przed wilgocią.",
      "A first aid kit is a basic part of an emergency kit at home, in the car and in a travel bag. A waterproof case protects the contents from moisture."
    ),
    bestFor: t("Dom, samochód, wyjazdy i aktywności na świeżym powietrzu.", "Home, car, trips and outdoor activities."),
    howToUse: [
      t("Sprawdź zawartość i uzupełnij ją o leki przyjmowane przez domowników.", "Check the contents and add medicines that household members take."),
      t("Regularnie kontroluj daty ważności.", "Check expiry dates regularly."),
      t("Trzymaj apteczkę w znanym, łatwo dostępnym miejscu.", "Keep the kit in a known, easily accessible place."),
    ],
    limitations: t(
      "Apteczka nie zastępuje pomocy medycznej. W nagłym zagrożeniu dzwoń pod numer 112. Rozważ kurs pierwszej pomocy.",
      "A first aid kit does not replace medical help. In an emergency call your local emergency number. Consider taking a first aid course."
    ),
    faqs: [
      { q: t("Gdzie trzymać apteczkę?", "Where should I keep a first aid kit?"), a: t("W suchym miejscu, które znają wszyscy domownicy, oraz dodatkowo w samochodzie.", "In a dry place known to everyone in the household, plus one in the car.") },
      { q: t("Jak często sprawdzać apteczkę?", "How often should I check the kit?"), a: t("Najlepiej co kilka miesięcy i po każdym użyciu, uzupełniając zużyte materiały.", "Every few months and after each use, replacing used supplies.") },
    ],
    guides: ["emergency-planning-accessibility", "generator-carbon-monoxide-safety"],
  },
  "tactical-flashlight": {
    brand: "Olight",
    title: t("Latarka brelokowa EDC Olight Imini 2 – światło przy kluczach", "Olight Imini 2 EDC Keychain Flashlight – Light on Your Keys"),
    description: t(
      "Latarka brelokowa Olight Imini 2 z magnetycznym włącznikiem: małe światło EDC przy kluczach na wypadek awarii prądu, ciemnej klatki czy parkingu. Sprawdź, jak jej używać.",
      "Olight Imini 2 keychain flashlight with magnetic activation: a small EDC light on your keys for power cuts, dark stairwells or parking lots. See how to use it."
    ),
    h1: t("Latarka brelokowa EDC Olight Imini 2", "Olight Imini 2 EDC keychain flashlight"),
    name: t("Latarka brelokowa Olight Imini 2", "Olight Imini 2 Keychain Flashlight"),
    imageAlt: t("Dwie kompaktowe latarki brelokowe Olight Imini 2", "Two compact Olight Imini 2 keychain flashlights"),
    summary: t(
      "Latarka brelokowa to małe źródło światła, które nosisz przy kluczach. Przydaje się podczas awarii prądu, przy szukaniu zamka po zmroku albo na ciemnym parkingu.",
      "A keychain flashlight is a small light source you carry on your keys. It helps during power cuts, when finding a lock after dark or in a dark parking lot."
    ),
    bestFor: t("Codzienne noszenie, awarie prądu, samochód i torbę ewakuacyjną.", "Everyday carry, power cuts, the car and an evacuation bag."),
    howToUse: [
      t("Przypnij latarkę do kluczy.", "Attach the flashlight to your keys."),
      t("Odłącz ją od magnetycznej końcówki, aby ją włączyć.", "Detach it from the magnetic cap to switch it on."),
      t("Regularnie ładuj akumulator.", "Recharge the battery regularly."),
    ],
    limitations: t(
      "Mała latarka świeci na krótkim dystansie. Do dłuższego oświetlenia mieszkania lepsza będzie większa latarka lub lampka.",
      "A small flashlight lights short distances. For lighting a room for longer, a larger flashlight or lantern is better."
    ),
    faqs: [
      { q: t("Czy latarka jest ładowana przez USB?", "Is the flashlight USB rechargeable?"), a: t("Tak, model ma wbudowany akumulator ładowany przez USB.", "Yes, the model has a built-in rechargeable battery charged via USB.") },
      { q: t("Czy latarka nadaje się do zestawu awaryjnego?", "Is it suitable for an emergency kit?"), a: t("Tak, jako małe zapasowe źródło światła, najlepiej razem z większą latarką.", "Yes, as a small backup light, ideally together with a larger flashlight.") },
    ],
    guides: ["hotel-room-security-checklist", "backup-power-home-emergency"],
  },
  "fire-starter-set": {
    brand: "Bayite",
    title: t("Krzesiwo survivalowe Bayite – rozpalanie ognia w każdych warunkach", "Bayite Ferrocerium Rod – Fire Starter for Emergency Kits"),
    description: t(
      "Krzesiwo survivalowe Bayite z prętem ferrocerowym do rozpalania ognia, gdy nie masz sprawnej zapalniczki. Sprawdź, jak go używać i gdzie przechowywać w zestawie awaryjnym.",
      "Bayite ferrocerium fire starter rod for lighting a fire when you have no working lighter. See how to use it and where to store it in an emergency kit."
    ),
    h1: t("Krzesiwo survivalowe Bayite", "Bayite ferrocerium fire starter"),
    name: t("Krzesiwo survivalowe Bayite", "Bayite Ferrocerium Rod"),
    imageAlt: t("Krzesiwo survivalowe z prętem ferrocerowym i skrobakiem", "Ferrocerium fire starter rod with striker"),
    summary: t(
      "Krzesiwo ferrocerowe wytwarza iskry, gdy przesuwasz po nim skrobakiem. Działa także wtedy, gdy zamoknie, dlatego jest popularnym elementem zestawów survivalowych.",
      "A ferrocerium rod produces sparks when scraped with a striker. It works even when wet, which is why it is a common part of survival kits."
    ),
    bestFor: t("Zestaw awaryjny, torbę ewakuacyjną, biwak i samochód.", "Emergency kits, evacuation bags, camping and the car."),
    howToUse: [
      t("Przygotuj suchą rozpałkę.", "Prepare dry tinder."),
      t("Przesuń skrobakiem po pręcie w kierunku rozpałki.", "Scrape the striker along the rod towards the tinder."),
      t("Ćwicz rozpalanie w bezpiecznych warunkach.", "Practise lighting a fire in safe conditions."),
    ],
    limitations: t(
      "Rozpalanie ognia w pomieszczeniach grozi pożarem i zatruciem czadem. Przestrzegaj przepisów przeciwpożarowych i zakazów.",
      "Lighting fires indoors risks fire and carbon monoxide poisoning. Follow fire safety rules and local bans."
    ),
    faqs: [
      { q: t("Czy krzesiwo działa, gdy jest mokre?", "Does a ferro rod work when wet?"), a: t("Tak, pręt ferrocerowy działa po zamoczeniu, ale rozpałka musi być sucha.", "Yes, a ferrocerium rod works after getting wet, but the tinder must be dry.") },
      { q: t("Czy krzesiwo można zabrać do samolotu?", "Can I take a fire starter on a plane?"), a: t("Zasady przewozu zależą od przewoźnika. Sprawdź je przed lotem.", "Carriage rules depend on the airline. Check before flying.") },
    ],
    guides: ["bug-out-bag-essentials", "ultimate-survival-kit-checklist-2026"],
  },
  "outdoor-motion-alarm": {
    brand: "Guardline",
    title: t("Alarm na podjazd Guardline – czujnik ruchu z sygnalizacją", "Guardline Driveway Alarm – Motion Sensor Alert System"),
    description: t(
      "Alarm na podjazd Guardline z czujnikiem ruchu sygnalizuje, że ktoś zbliża się do posesji. Sprawdź, gdzie zamontować czujnik i jak wykorzystać wczesne ostrzeganie.",
      "Guardline driveway alarm with motion sensor signals when someone approaches your property. See where to place the sensor and how to use early warning."
    ),
    h1: t("Alarm na podjazd Guardline z czujnikiem ruchu", "Guardline driveway alarm with motion sensor"),
    name: t("Alarm na podjazd Guardline", "Guardline Driveway Alarm"),
    imageAlt: t("Czujnik alarmu na podjazd zamontowany na zewnątrz", "Driveway alarm sensor mounted outdoors"),
    summary: t(
      "Alarm na podjazd wykrywa ruch na posesji i powiadamia domowników sygnałem w odbiorniku. Daje wcześniejszą informację, że ktoś zbliża się do domu lub bramy.",
      "A driveway alarm detects motion on the property and notifies people inside with a chime on the receiver. It gives earlier notice that someone is approaching the house or gate."
    ),
    bestFor: t("Domy z podjazdem, działki i posesje, gdzie wejście jest oddalone od budynku.", "Homes with driveways and properties where the entrance is far from the building."),
    howToUse: [
      t("Zamontuj czujnik przy wjeździe lub ścieżce prowadzącej do domu.", "Mount the sensor near the driveway or path leading to the house."),
      t("Ustaw odbiornik w miejscu, gdzie dobrze słychać sygnał.", "Place the receiver where the chime is easy to hear."),
      t("Przetestuj zasięg i ogranicz fałszywe alarmy, zmieniając ustawienie czujnika.", "Test the range and reduce false alarms by adjusting the sensor."),
    ],
    limitations: t(
      "Alarm informuje o ruchu, ale nie rozpoznaje, kto się zbliża. Zwierzęta i przejeżdżające pojazdy mogą wywoływać powiadomienia.",
      "The alarm reports motion but does not identify who is approaching. Animals and passing vehicles can trigger alerts."
    ),
    faqs: [
      { q: t("Czy alarm działa bez Wi-Fi?", "Does the alarm work without Wi-Fi?"), a: t("Takie zestawy zwykle komunikują się bezprzewodowo między czujnikiem a odbiornikiem. Sprawdź specyfikację modelu.", "Such sets usually communicate wirelessly between sensor and receiver. Check the model specifications.") },
      { q: t("Czy czujnik zadziała na zwierzęta?", "Will the sensor trigger on animals?"), a: t("Może, dlatego warto ustawić go tak, aby ograniczyć wykrywanie małych zwierząt.", "It can, so position it to reduce detection of small animals.") },
    ],
    guides: ["five-minute-home-security-audit", "home-security-audit-checklist"],
  },
  "emergency-blanket-set": {
    brand: "Swiss Safe",
    title: t("Koc termiczny ratunkowy NRC Swiss Safe – zestaw awaryjny", "Swiss Safe Emergency Mylar Blankets – Thermal Blanket Set"),
    description: t(
      "Koce termiczne NRC Swiss Safe do zestawu awaryjnego, samochodu i torby ewakuacyjnej. Sprawdź, jak folia termiczna pomaga ograniczyć utratę ciepła i jak jej używać.",
      "Swiss Safe emergency Mylar blankets for emergency kits, cars and evacuation bags. See how a thermal blanket helps limit heat loss and how to use it."
    ),
    h1: t("Koce termiczne ratunkowe NRC Swiss Safe", "Swiss Safe emergency Mylar blankets"),
    name: t("Koce termiczne NRC Swiss Safe", "Swiss Safe Emergency Mylar Blankets"),
    imageAlt: t("Złożone koce termiczne ratunkowe w srebrnej folii", "Folded silver emergency thermal blankets"),
    summary: t(
      "Koc termiczny, nazywany też folią NRC, to lekka folia, która odbija ciepło ciała. Zajmuje mało miejsca, dlatego warto mieć go w samochodzie, plecaku ewakuacyjnym i apteczce.",
      "An emergency blanket, also called a space blanket, is a light foil sheet that reflects body heat. It takes little space, so it is worth keeping in the car, evacuation bag and first aid kit."
    ),
    bestFor: t("Zestaw samochodowy, torbę ewakuacyjną, awarie ogrzewania i aktywności na zewnątrz.", "Car kits, evacuation bags, heating failures and outdoor activities."),
    howToUse: [
      t("Owiń osobę folią, zostawiając odkrytą twarz.", "Wrap the person in the blanket, leaving the face uncovered."),
      t("Odizoluj ją od zimnego podłoża.", "Insulate the person from the cold ground."),
      t("Jeśli objawy wychłodzenia są poważne, wezwij pomoc pod numerem 112.", "If signs of hypothermia are serious, call emergency services."),
    ],
    limitations: t(
      "Koc termiczny ogranicza utratę ciepła, ale nie zastępuje ciepłej odzieży i śpiwora przy długim przebywaniu na mrozie.",
      "A thermal blanket limits heat loss but does not replace warm clothing and a sleeping bag during long exposure to cold."
    ),
    faqs: [
      { q: t("Którą stroną używać koca termicznego?", "Which side of a thermal blanket goes outside?"), a: t("Stosuj się do instrukcji producenta; najważniejsze jest dokładne owinięcie ciała.", "Follow the manufacturer's instructions; the most important thing is to wrap the body well.") },
      { q: t("Czy koc można użyć ponownie?", "Can the blanket be reused?"), a: t("Cienka folia łatwo się rwie, więc po użyciu sprawdź jej stan.", "Thin foil tears easily, so check its condition after use.") },
    ],
    guides: ["winter-storm-power-outage-home-safety", "emergency-vehicle-kit-winter-guide"],
  },
  "solar-motion-light": {
    brand: "Security Mood",
    title: t("Lampa solarna z czujnikiem ruchu na zewnątrz", "Solar Motion Sensor Light for Outdoors"),
    description: t(
      "Zewnętrzna lampa solarna z czujnikiem ruchu oświetla wejście, podjazd lub ogród po zmroku bez kabli. Sprawdź, gdzie ją zamontować i jak działa ładowanie słoneczne.",
      "Outdoor solar motion sensor light illuminates an entrance, driveway or garden after dark without wiring. See where to mount it and how solar charging works."
    ),
    h1: t("Lampa solarna z czujnikiem ruchu", "Solar motion sensor light"),
    name: t("Lampa solarna z czujnikiem ruchu", "Solar Motion Sensor Light"),
    imageAlt: t("Lampa solarna z czujnikiem ruchu zamontowana na ścianie zewnętrznej", "Solar motion sensor light mounted on an exterior wall"),
    summary: t(
      "Lampa solarna z czujnikiem ruchu włącza się, gdy ktoś pojawi się w jej zasięgu. Oświetlenie wejścia i ciemnych miejsc wokół domu działa odstraszająco i ułatwia bezpieczne dojście do drzwi.",
      "A solar motion sensor light switches on when someone enters its range. Lighting the entrance and dark areas around a home deters intruders and makes getting to the door safer."
    ),
    bestFor: t("Wejścia do domu, podjazdy, garaże, ogrody i domki letniskowe.", "Entrances, driveways, garages, gardens and summer houses."),
    howToUse: [
      t("Zamontuj lampę w miejscu nasłonecznionym, skierowaną na obserwowany obszar.", "Mount the light in a sunny spot, facing the area you want to cover."),
      t("Ustaw czułość czujnika i czas świecenia.", "Adjust sensor sensitivity and lighting duration."),
      t("Regularnie czyść panel solarny.", "Clean the solar panel regularly."),
    ],
    limitations: t(
      "Zimą i w zacienionych miejscach panel ładuje się słabiej. Lampa nie zastępuje zamków ani alarmu.",
      "In winter and shaded spots the panel charges less. The light does not replace locks or an alarm."
    ),
    faqs: [
      { q: t("Czy lampa solarna wymaga podłączenia do prądu?", "Does a solar light need mains power?"), a: t("Nie, ładuje się z panelu solarnego.", "No, it charges from its solar panel.") },
      { q: t("Czy najemca może zamontować lampę solarną?", "Can a renter install a solar light?"), a: t("Często tak, bo wiele modeli montuje się bez okablowania. Sprawdź sposób montażu i zasady wynajmu.", "Often yes, because many models mount without wiring. Check the mounting method and your rental rules.") },
    ],
    guides: ["best-home-security-upgrades-for-renters", "blackout-home-security-plan"],
  },
  "window-alarm-kit": {
    brand: "GE",
    title: t("Alarm na okno i drzwi GE – czujnik otwarcia, zestaw 2 szt.", "GE Window and Door Alarm – Opening Sensor, 2 Pack"),
    description: t(
      "Alarm GE na okno i drzwi, zestaw 2 sztuk: czujnik otwarcia, który uruchamia głośny sygnał po otwarciu okna lub drzwi. Proste zabezpieczenie do mieszkania i wynajmu.",
      "GE window and door alarm, 2 pack: an opening sensor that sounds a loud alert when a window or door opens. Simple security for apartments and rentals."
    ),
    h1: t("Alarm na okno i drzwi GE – czujnik otwarcia w zestawie 2 szt.", "GE window and door alarm – opening sensor, 2 pack"),
    name: t("Alarm na okno i drzwi GE (2 szt.)", "GE Window and Door Alarm (2 Pack)"),
    imageAlt: t("Alarm GE montowany na oknie lub drzwiach", "GE alarm mounted on a window or door"),
    summary: t(
      "Alarm na okno i drzwi składa się z dwóch części: po otwarciu okna lub drzwi rozdzielenie elementów uruchamia sygnał dźwiękowy. To tani sposób, aby dowiedzieć się o próbie wejścia.",
      "A window and door alarm has two parts: when the window or door opens, the parts separate and trigger a sound. It is an inexpensive way to learn about an attempted entry."
    ),
    bestFor: t("Mieszkania, wynajmowane lokale, drzwi balkonowe i okna na parterze.", "Apartments, rentals, balcony doors and ground-floor windows."),
    howToUse: [
      t("Przyklej obie części zgodnie z instrukcją na ramie i skrzydle.", "Attach both parts to the frame and sash as instructed."),
      t("Włącz alarm i przetestuj go, otwierając okno.", "Arm the alarm and test it by opening the window."),
      t("Wymieniaj baterie, gdy sygnał słabnie.", "Replace batteries when the sound weakens."),
    ],
    limitations: t(
      "Alarm ostrzega dźwiękiem, ale nie blokuje otwarcia. Nie wysyła powiadomień na telefon, jeśli model tego nie obsługuje.",
      "The alarm warns with sound but does not block opening. It does not send phone notifications unless the model supports it."
    ),
    faqs: [
      { q: t("Czy alarm na okno wymaga wiercenia?", "Does a window alarm require drilling?"), a: t("Zwykle nie, takie alarmy montuje się na taśmę lub klej, co jest wygodne dla najemców.", "Usually not; such alarms attach with tape or adhesive, which is convenient for renters.") },
      { q: t("Czy alarm nadaje się na drzwi balkonowe?", "Can the alarm be used on balcony doors?"), a: t("Tak, można go zamontować na drzwiach balkonowych i tarasowych.", "Yes, it can be mounted on balcony and patio doors.") },
    ],
    guides: ["best-window-alarm-kit-for-apartments", "home-security-audit-checklist", "best-home-security-upgrades-for-renters"],
  },
  "door-wedge-alarm": {
    brand: "SABRE",
    title: t("Alarm do drzwi z klinem SABRE 120 dB – blokada pod drzwi", "SABRE 120 dB Door Wedge Alarm – Door Stop Alarm"),
    description: t(
      "Alarm SABRE w kształcie klina pod drzwi, 120 dB: blokuje drzwi od wewnątrz i uruchamia syrenę przy próbie otwarcia. Przydatny w hotelu, akademiku i wynajmie.",
      "SABRE door wedge alarm, 120 dB: blocks a door from inside and sounds a siren if someone tries to open it. Useful in hotels, dorms and rentals."
    ),
    h1: t("Alarm do drzwi z klinem SABRE 120 dB", "SABRE 120 dB door wedge alarm"),
    name: t("Alarm do drzwi z klinem SABRE", "SABRE Door Wedge Alarm"),
    imageAlt: t("Alarm w kształcie klina wsunięty pod drzwi", "Wedge-shaped alarm placed under a door"),
    summary: t(
      "Alarm z klinem wsuwa się pod drzwi od wewnątrz. Klin utrudnia otwarcie drzwi, a nacisk na urządzenie uruchamia głośną syrenę. Nie wymaga montażu, więc łatwo zabrać go w podróż.",
      "A wedge alarm slides under a door from the inside. The wedge makes opening harder, and pressure on the device triggers a loud siren. It needs no installation, so it is easy to take travelling."
    ),
    bestFor: t("Pokoje hotelowe, akademiki, wynajem krótkoterminowy i sypialnie.", "Hotel rooms, dorms, short-term rentals and bedrooms."),
    howToUse: [
      t("Wsuń klin pod zamknięte drzwi od wewnątrz.", "Slide the wedge under the closed door from the inside."),
      t("Włącz alarm zgodnie z instrukcją.", "Switch the alarm on as instructed."),
      t("Wyjmij klin przed wyjściem.", "Remove the wedge before leaving."),
    ],
    limitations: t(
      "Działa tylko od wewnątrz i najlepiej na drzwiach otwieranych do środka. Skuteczność zależy od szczeliny pod drzwiami i rodzaju podłogi.",
      "It works only from the inside and best on inward-opening doors. Effectiveness depends on the gap under the door and the floor type."
    ),
    faqs: [
      { q: t("Czy alarm z klinem nadaje się do hotelu?", "Is a wedge alarm suitable for hotels?"), a: t("Tak, nie wymaga montażu i można go szybko ustawić po wejściu do pokoju.", "Yes, it needs no installation and can be set quickly after entering the room.") },
      { q: t("Czy klin pasuje do każdych drzwi?", "Does the wedge fit every door?"), a: t("Nie zawsze. Przy dużej szczelinie pod drzwiami klin może nie działać prawidłowo.", "Not always. With a large gap under the door, the wedge may not work properly.") },
    ],
    guides: ["hotel-room-security-checklist", "apartment-door-security-renters"],
  },
  "hidden-camera-detector": {
    brand: "Security Mood",
    title: t("Detektor ukrytych kamer – wykrywacz RF do hotelu", "Hidden Camera Detector – RF Bug & Camera Finder for Hotels"),
    description: t(
      "Detektor ukrytych kamer z wykrywaniem sygnału RF i wyszukiwaniem obiektywów. Sprawdź, jak krok po kroku sprawdzić pokój hotelowy lub wynajem i jakie są ograniczenia wykrywacza.",
      "Hidden camera detector with RF signal detection and lens finding. See how to check a hotel room or rental step by step and what a detector cannot do."
    ),
    h1: t("Detektor ukrytych kamer i podsłuchów RF", "Hidden camera and RF bug detector"),
    name: t("Detektor ukrytych kamer", "Hidden Camera Detector"),
    imageAlt: t("Detektor ukrytych kamer używany do sprawdzenia pokoju", "Hidden camera detector used to check a room"),
    summary: t(
      "Detektor ukrytych kamer pomaga znaleźć podejrzane obiektywy i urządzenia nadające sygnał radiowy w hotelu lub wynajmowanym mieszkaniu. Najlepsze efekty daje połączenie wykrywacza z dokładnym obejrzeniem pomieszczenia i sprawdzeniem światłem latarki.",
      "A hidden camera detector helps find suspicious lenses and devices transmitting radio signals in a hotel or rental. It works best combined with a careful look around the room and a flashlight check."
    ),
    bestFor: t("Pokoje hotelowe, apartamenty na wynajem krótkoterminowy i przebieralnie.", "Hotel rooms, short-term rentals and changing rooms."),
    howToUse: [
      t("Zgaś światło i obejrzyj pokój, szukając nietypowych przedmiotów skierowanych na łóżko lub łazienkę.", "Turn off the lights and look around for unusual objects pointed at the bed or bathroom."),
      t("Użyj trybu wykrywania obiektywów, oświetlając podejrzane miejsca.", "Use the lens-finding mode while illuminating suspicious spots."),
      t("Sprawdź pomieszczenie wykrywaczem RF, pamiętając, że routery i telefony też nadają sygnał.", "Scan the room with the RF detector, remembering that routers and phones also emit signals."),
    ],
    limitations: t(
      "Żaden wykrywacz nie daje stuprocentowej pewności. Kamery bez transmisji bezprzewodowej nie zostaną wykryte przez tryb RF.",
      "No detector gives complete certainty. Cameras that do not transmit wirelessly will not be found by RF mode."
    ),
    faqs: [
      { q: t("Jak wykryć ukrytą kamerę w hotelu?", "How do I find a hidden camera in a hotel?"), a: t("Obejrzyj czujniki dymu, ładowarki, zegary i inne przedmioty, poszukaj odblasku obiektywu latarką i użyj detektora. W razie znalezienia kamery zgłoś to obsłudze i policji.", "Inspect smoke detectors, chargers, clocks and other objects, look for lens reflections with a flashlight and use a detector. If you find a camera, report it to staff and the police.") },
      { q: t("Czy telefon wykryje ukrytą kamerę?", "Can a phone detect a hidden camera?"), a: t("Aplikacje mają ograniczone możliwości. Latarka w telefonie może pomóc zauważyć odblask obiektywu.", "Apps have limited abilities. A phone flashlight can help spot a lens reflection.") },
    ],
    guides: ["how-to-use-a-hidden-camera-detector", "hotel-room-security-checklist"],
  },
  "rfid-passport-wallet": {
    brand: "Security Mood",
    title: t("Etui na paszport RFID – portfel podróżny na dokumenty", "RFID Passport Holder – Travel Wallet for Documents & Cards"),
    description: t(
      "Etui podróżne na paszport z ochroną RFID, miejsce na karty, gotówkę i dokumenty. Sprawdź, jak zorganizować dokumenty w podróży i kiedy ochrona RFID ma znaczenie.",
      "RFID passport travel holder with space for cards, cash and documents. See how to organise travel documents and when RFID protection matters."
    ),
    h1: t("Etui na paszport RFID – portfel podróżny", "RFID passport holder – travel wallet"),
    name: t("Etui na paszport RFID", "RFID Passport Holder"),
    imageAlt: t("Etui podróżne obok paszportu i karty pokładowej", "Travel wallet beside a passport and boarding pass"),
    summary: t(
      "Etui na paszport porządkuje paszport, karty pokładowe, karty płatnicze i gotówkę w jednym miejscu. Warstwa RFID ogranicza ryzyko odczytu dokumentów z chipem przez osoby postronne.",
      "A passport holder keeps your passport, boarding passes, payment cards and cash in one place. The RFID layer reduces the risk of strangers reading chip-enabled documents."
    ),
    bestFor: t("Lotniska, podróże zagraniczne i wyjazdy służbowe.", "Airports, international travel and business trips."),
    howToUse: [
      t("Trzymaj paszport i kartę pokładową w osobnych przegródkach.", "Keep your passport and boarding pass in separate slots."),
      t("Zapasową kartę płatniczą przechowuj oddzielnie od głównej.", "Keep a backup payment card separate from your main one."),
      t("Noś etui w zamkniętej torbie lub wewnętrznej kieszeni.", "Carry the holder in a closed bag or inside pocket."),
    ],
    limitations: t(
      "Etui nie chroni przed kradzieżą całej torby. Ochrona RFID nie zabezpiecza przed oszustwami internetowymi.",
      "The holder does not protect against theft of the whole bag. RFID protection does not guard against online fraud."
    ),
    faqs: [
      { q: t("Czy paszport ma chip RFID?", "Does a passport have an RFID chip?"), a: t("Wiele współczesnych paszportów ma chip zbliżeniowy. Etui RFID ogranicza możliwość jego odczytu z zewnątrz.", "Many modern passports have a contactless chip. An RFID holder limits the possibility of reading it from outside.") },
      { q: t("Czy etui zmieści kilka paszportów?", "Can the holder fit several passports?"), a: t("To zależy od modelu. Sprawdź wymiary w ofercie sprzedawcy.", "It depends on the model. Check the dimensions in the seller's listing.") },
    ],
    guides: ["rfid-passport-wallet-travel-checklist", "travel-privacy-kit"],
  },
  "portable-power-station": {
    brand: "Anker",
    title: t("Stacja zasilania Anker SOLIX C300 – prąd podczas awarii", "Anker SOLIX C300 Portable Power Station – Backup Power"),
    description: t(
      "Przenośna stacja zasilania Anker SOLIX C300 do ładowania telefonów, lampek i sprzętu łączności podczas przerwy w dostawie prądu. Sprawdź, co zasili i jak jej używać.",
      "Anker SOLIX C300 portable power station for charging phones, lights and communication devices during a power outage. See what it can power and how to use it."
    ),
    h1: t("Przenośna stacja zasilania Anker SOLIX C300", "Anker SOLIX C300 portable power station"),
    name: t("Stacja zasilania Anker SOLIX C300", "Anker SOLIX C300 Portable Power Station"),
    imageAlt: t("Przenośna stacja zasilania z kablami na stole", "Portable power station with cables on a table"),
    summary: t(
      "Przenośna stacja zasilania to akumulator z gniazdami, który pozwala ładować telefon, lampki czy router, gdy nie ma prądu. W przeciwieństwie do agregatu działa cicho i może być używana w pomieszczeniu.",
      "A portable power station is a battery with outlets that lets you charge a phone, lights or router when the power is out. Unlike a generator, it runs quietly and can be used indoors."
    ),
    bestFor: t("Mieszkania, domki letniskowe, wyjazdy samochodem i awarie prądu.", "Apartments, summer houses, road trips and power outages."),
    howToUse: [
      t("Naładuj stację wcześniej i okresowo sprawdzaj poziom naładowania.", "Charge the station in advance and check the charge level periodically."),
      t("Podczas awarii zasilaj najpierw najważniejsze urządzenia: telefon, światło, łączność.", "During an outage, power the most important devices first: phone, light, communication."),
      t("Sprawdź moc urządzeń, zanim je podłączysz.", "Check device wattage before connecting them."),
    ],
    limitations: t(
      "Pojemność jest ograniczona, więc stacja nie zastąpi zasilania przez wiele dni. Nie używaj w pomieszczeniach agregatów spalinowych.",
      "Capacity is limited, so a station will not replace power for many days. Never use fuel generators indoors."
    ),
    faqs: [
      { q: t("Czy stacja zasilania może działać w mieszkaniu?", "Can a power station be used in an apartment?"), a: t("Tak, stacje akumulatorowe nie emitują spalin i mogą być używane w pomieszczeniach.", "Yes, battery stations produce no exhaust and can be used indoors.") },
      { q: t("Jak długo stacja zasili telefon?", "How long can it power a phone?"), a: t("To zależy od pojemności i zużycia energii. Sprawdź parametry w specyfikacji producenta.", "It depends on capacity and power use. Check the manufacturer's specifications.") },
    ],
    guides: ["portable-power-station-outage-guide", "backup-power-home-emergency", "medical-device-power-outage-plan"],
  },
  "emergency-car-kit": {
    brand: "Everlit",
    title: t("Zestaw awaryjny do samochodu Everlit – kable i akcesoria", "Everlit Car Emergency Kit – Jumper Cables & Roadside Gear"),
    description: t(
      "Zestaw awaryjny do samochodu Everlit z kablami rozruchowymi i narzędziami na zimowe dojazdy i dłuższe trasy. Sprawdź, co warto wozić w aucie i jak przygotować się do zimy.",
      "Everlit car emergency kit with jumper cables and tools for winter commutes and longer trips. See what to keep in your car and how to prepare for winter."
    ),
    h1: t("Zestaw awaryjny do samochodu Everlit", "Everlit car emergency kit"),
    name: t("Zestaw awaryjny do samochodu Everlit", "Everlit Car Emergency Kit"),
    imageAlt: t("Wyposażenie awaryjne samochodu rozłożone w bagażniku", "Car emergency supplies laid out in a trunk"),
    summary: t(
      "Zestaw awaryjny do samochodu pomaga poradzić sobie z typowymi problemami na drodze, np. rozładowanym akumulatorem. Warto uzupełnić go o koc termiczny, latarkę, wodę i apteczkę.",
      "A car emergency kit helps handle common roadside problems, such as a flat battery. It is worth adding a thermal blanket, flashlight, water and a first aid kit."
    ),
    bestFor: t("Codzienne dojazdy, zimowe podróże i dłuższe trasy.", "Daily commutes, winter travel and longer trips."),
    howToUse: [
      t("Sprawdź zawartość zestawu i uzupełnij brakujące elementy.", "Check the kit contents and add missing items."),
      t("Przechowuj zestaw w bagażniku, w łatwo dostępnym miejscu.", "Store the kit in the trunk where it is easy to reach."),
      t("Przed zimą sprawdź stan akumulatora, opon i płynów.", "Before winter, check the battery, tyres and fluids."),
    ],
    limitations: t(
      "Zestaw nie zastępuje pomocy drogowej. W razie zagrożenia na drodze zadzwoń pod numer 112 i ustaw trójkąt ostrzegawczy.",
      "A kit does not replace roadside assistance. If there is danger on the road, call emergency services and set up a warning triangle."
    ),
    faqs: [
      { q: t("Co powinno być w samochodowym zestawie awaryjnym?", "What should a car emergency kit include?"), a: t("Kable rozruchowe, latarkę, kamizelkę odblaskową, koc termiczny, wodę, apteczkę i ładowarkę do telefonu.", "Jumper cables, a flashlight, a reflective vest, a thermal blanket, water, a first aid kit and a phone charger.") },
      { q: t("Czy zestaw przyda się latem?", "Is the kit useful in summer?"), a: t("Tak, awarie i korki zdarzają się przez cały rok.", "Yes, breakdowns and traffic jams happen all year round.") },
    ],
    guides: ["emergency-vehicle-kit", "emergency-vehicle-kit-winter-guide"],
  },
};

/** Shop-only pages (/shop/[id]) that are not in the main product list. */
export const shopPageSeo: Record<string, { title: L; description: L; h1: L; name: L; imageAlt: L; brand: string; intro: L; guides: string[] }> = {
  "tactical-blackout-flashlight": {
    brand: "Olight",
    title: t("Latarka taktyczna EDC Olight Imini 2 na wypadek awarii prądu", "Olight Imini 2 EDC Flashlight for Power Outages"),
    description: t(
      "Kompaktowa latarka EDC Olight Imini 2 na klucze: światło na wypadek awarii prądu, późnych powrotów i do torby ewakuacyjnej. Sprawdź funkcje i sposób użycia.",
      "Compact Olight Imini 2 EDC keychain flashlight: light for power cuts, late returns and an evacuation bag. See its features and how to use it."
    ),
    h1: t("Latarka EDC Olight Imini 2 na wypadek awarii prądu", "Olight Imini 2 EDC flashlight for power outages"),
    name: t("Latarka EDC Olight Imini 2", "Olight Imini 2 EDC Flashlight"),
    imageAlt: t("Dwie kompaktowe latarki Olight Imini 2 na klucze", "Two compact Olight Imini 2 keychain flashlights"),
    intro: t(
      "Mała latarka przy kluczach sprawia, że światło masz zawsze przy sobie, także podczas nagłej awarii prądu.",
      "A small flashlight on your keys means you always have light with you, including during a sudden power cut."
    ),
    guides: ["backup-power-home-emergency", "hotel-room-security-checklist"],
  },
  "emp-shield-radio": {
    brand: "Security Mood",
    title: t("Radio awaryjne na korbkę i panel solarny – komunikaty bez prądu", "Emergency Hand Crank & Solar Radio – Updates Without Power"),
    description: t(
      "Radio awaryjne z kilkoma źródłami zasilania, latarką i możliwością doładowania telefonu. Sprawdź, jak korzystać z radia podczas burzy, awarii prądu i ewakuacji.",
      "Emergency radio with several power sources, a flashlight and phone top-up charging. See how to use it during storms, power cuts and evacuation."
    ),
    h1: t("Radio awaryjne na korbkę i panel solarny", "Emergency hand crank and solar radio"),
    name: t("Radio awaryjne na korbkę", "Emergency Hand Crank Radio"),
    imageAlt: t("Pomarańczowe radio awaryjne z panelem solarnym i korbką", "Orange emergency radio with solar panel and hand crank"),
    intro: t(
      "Radio awaryjne pozwala słuchać komunikatów, gdy nie działa internet lub prąd, a kilka źródeł zasilania pomaga utrzymać je w działaniu.",
      "An emergency radio lets you hear announcements when the internet or power is down, and several power sources help keep it running."
    ),
    guides: ["household-communications-plan-outage", "backup-power-home-emergency"],
  },
  "shelter-in-place-bundle": {
    brand: "Security Mood",
    title: t("Zestaw na 72 godziny w domu – lista kontrolna przygotowania", "72-Hour Shelter-in-Place Kit – Preparedness Checklist"),
    description: t(
      "Zestaw na 72 godziny w domu: lista kontrolna wody, żywności, światła, łączności i apteczki. Sprawdź, co przygotować, aby przetrwać pierwsze trzy doby awarii.",
      "72-hour shelter-in-place kit: a checklist of water, food, light, communication and first aid. See what to prepare for the first three days of an emergency."
    ),
    h1: t("Zestaw na 72 godziny w domu – lista kontrolna", "72-hour shelter-in-place kit – checklist"),
    name: t("Zestaw na 72 godziny w domu", "72-Hour Shelter-in-Place Kit"),
    imageAlt: t("Zestaw awaryjny na 72 godziny przygotowany w domu", "72-hour emergency kit prepared at home"),
    intro: t(
      "Zestaw na 72 godziny w domu to zapas wody, żywności, światła i środków łączności, który pozwala spokojnie przetrwać pierwsze doby awarii lub innej sytuacji kryzysowej.",
      "A 72-hour home kit is a supply of water, food, light and communication that helps you get through the first days of an outage or other emergency."
    ),
    guides: ["crisis-readiness-72-hour-checklist", "emergency-water-storage-home"],
  },
  "door-barricade-lock": {
    brand: "AceMining",
    title: t("Blokada drzwi i drzwi przesuwnych AceMining – zapora antywłamaniowa", "AceMining Door Barricade Bar – Door & Sliding Door Security"),
    description: t(
      "Regulowana blokada AceMining do drzwi i drzwi przesuwnych: mechaniczna zapora od wewnątrz do mieszkania, domu i wynajmu. Sprawdź montaż bez wiercenia i ograniczenia.",
      "Adjustable AceMining barricade for doors and sliding doors: an interior mechanical brace for apartments, homes and rentals. See drill-free setup and limitations."
    ),
    h1: t("Blokada drzwi AceMining do drzwi i drzwi przesuwnych", "AceMining door barricade for doors and sliding doors"),
    name: t("Blokada drzwi AceMining", "AceMining Door Barricade"),
    imageAlt: t("Blokada AceMining oparta o drzwi", "AceMining barricade braced against a door"),
    intro: t(
      "Blokada drzwi to mechaniczna zapora ustawiana od wewnątrz, która utrudnia otwarcie drzwi i nie wymaga wiercenia.",
      "A door barricade is a mechanical brace set from the inside that makes opening a door harder and needs no drilling."
    ),
    guides: ["apartment-door-security-renters"],
  },
};

export function getProductSeo(id: string) {
  return productSeo[id];
}

export function pick(value: L, locale: Locale) {
  return value[locale];
}
