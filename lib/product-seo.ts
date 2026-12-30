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
    brand: "Tuya",
    title: t("Biometryczny zamek smart Tuya z klamką – odcisk, kod i karta", "Tuya Biometric Smart Lock with Handle – Fingerprint, Code & Card"),
    description: t(
      "Zamek Tuya z klamką: odcisk palca, kod, karta, aplikacja i klucz mechaniczny. Sprawdź montaż, Bluetooth i ograniczenia przed zakupem.",
      "Tuya handle lock: fingerprint, code, card, app and mechanical key. Check installation, Bluetooth and limitations before buying."
    ),
    h1: t("Biometryczny zamek smart Tuya z klamką", "Tuya biometric smart lock with handle"),
    name: t("Biometryczny zamek smart Tuya", "Tuya Biometric Smart Lock"),
    imageAlt: t("Biometryczny zamek smart zamontowany na drewnianych drzwiach", "Biometric smart lock installed on a wooden door"),
    summary: t(
      "Zamek Tuya z klamką pozwala otworzyć drzwi bez tradycyjnego klucza: odciskiem palca, kodem, kartą albo przez aplikację. W zestawie są też klucze mechaniczne. Aplikacja działa przez Bluetooth; zdalne sterowanie spoza zasięgu wymaga osobnej bramki Wi-Fi Tuya.",
      "The Tuya handle lock opens without a traditional key: fingerprint, code, card or the app. Mechanical keys are included. The app uses Bluetooth; remote control beyond that range needs a separate Tuya Wi-Fi gateway."
    ),
    bestFor: t("Drzwi w domu, mieszkaniu, biurze lub warsztacie, gdy chcesz dać dostęp domownikom bez dorabiania kluczy.", "Doors at home, in an apartment, office or workshop when you want to give access without cutting extra keys."),
    howToUse: [
      t("Przed zakupem sprawdź grubość drzwi, rozstaw otworów i kierunek otwierania.", "Before buying, check door thickness, hole spacing and opening direction."),
      t("Zamontuj zamek z klamką i ustaw stronę do drzwi lewych lub prawych.", "Install the handle lock and set it for a left- or right-opening door."),
      t("Dodaj odciski, kod i kartę, a klucze mechaniczne przechowuj jako zapas.", "Enroll fingerprints, a code and a card, and keep the mechanical keys as backup."),
    ],
    limitations: t(
      "Zamek elektroniczny wymaga zasilania. Aplikacja korzysta z Bluetooth. Bramki Wi-Fi nie ma w zestawie. Najemca powinien uzgodnić montaż z właścicielem.",
      "An electronic lock needs power. The app uses Bluetooth. A Wi-Fi gateway is not included. Renters should agree installation with the landlord."
    ),
    faqs: [
      { q: t("Czy zamek Tuya wymaga Wi-Fi?", "Does the Tuya lock need Wi-Fi?"), a: t("Do codziennego otwierania wystarczą odcisk, kod, karta i klucz. Aplikacja łączy się przez Bluetooth. Bramka Wi-Fi jest osobnym urządzeniem.", "Fingerprint, code, card and key are enough for daily opening. The app connects over Bluetooth. A Wi-Fi gateway is a separate device.") },
      { q: t("Czy najemca może zamontować zamek smart?", "Can a renter install a smart lock?"), a: t("Zwykle wymaga to zgody właściciela, bo montaż oznacza ingerencję w drzwi.", "It usually requires the landlord's consent because installation modifies the door.") },
    ],
    guides: ["apartment-door-security-renters", "home-security-audit-checklist"],
  },
  "mini-spy-camera-4k": {
    brand: "Security Mood",
    title: t("Mini kamera Wi-Fi 1080p – monitoring zwierząt i przesyłek", "1080p Wi-Fi Mini Camera – Pet & Delivery Monitoring"),
    description: t(
      "Mini kamera Wi-Fi 1080p z uchwytem magnetycznym, trybem nocnym i wykrywaniem ruchu. Podgląd na żywo w telefonie, zgodnie z prawem.",
      "1080p Wi-Fi mini camera with magnetic mount, night mode and motion detection. Live phone view, used lawfully."
    ),
    h1: t("Mini kamera Wi-Fi 1080p z uchwytem magnetycznym", "1080p Wi-Fi mini camera with magnetic mount"),
    name: t("Mini kamera Wi-Fi 1080p", "1080p Wi-Fi Mini Camera"),
    imageAlt: t("Mała kamera mini Wi-Fi ustawiona na ciemnej powierzchni", "Small Wi-Fi mini camera placed on a dark surface"),
    summary: t(
      "Mini kamera Wi-Fi 1080p pozwala sprawdzić w telefonie, co dzieje się w domu, np. jak radzi sobie pies albo czy kurier zostawił paczkę. Magnetyczna podstawa ułatwia mocowanie. Kamerę wolno stosować we własnym domu, ale nie wolno nagrywać osób bez ich wiedzy tam, gdzie oczekują prywatności.",
      "A 1080p Wi-Fi mini camera lets you check your phone to see what is happening at home, for example how a dog is doing or whether a courier left a parcel. The magnetic base makes placement easier. Use it in your own home and never record people without their knowledge where they expect privacy."
    ),
    bestFor: t("Podgląd zwierząt, przesyłek i dodatkowych pomieszczeń we własnym domu.", "Watching pets, deliveries and spare rooms in your own home."),
    howToUse: [
      t("Podłącz kamerę i połącz ją z Wi-Fi przez aplikację.", "Power the camera and connect it to Wi-Fi through the app."),
      t("Ustaw uchwyt magnetyczny tak, aby kamera obejmowała wybrany obszar.", "Set the magnetic mount so the camera covers the area you want to watch."),
      t("Włącz wykrywanie ruchu i zabezpiecz konto silnym hasłem.", "Turn on motion detection and protect the account with a strong password."),
    ],
    limitations: t(
      "Kamera ma obraz 1080p, nie 4K. Nie zastępuje zamków i alarmów. Ukryte nagrywanie innych osób może naruszać prawo.",
      "The camera records 1080p, not 4K. It does not replace locks and alarms. Covertly recording other people can violate the law."
    ),
    faqs: [
      { q: t("Czy kamera nagrywa w 4K?", "Does the camera record in 4K?"), a: t("Nie. Aktualna oferta sklepu to mini kamera Wi-Fi 1080p.", "No. The current store listing is a 1080p Wi-Fi mini camera.") },
      { q: t("Czy mogę używać kamery w wynajmowanym mieszkaniu?", "Can I use the camera in a rental?"), a: t("Tak, do monitorowania własnej przestrzeni, o ile nie nagrywasz miejsc wspólnych ani innych osób bez ich wiedzy.", "Yes, to monitor your own space, as long as you do not record shared areas or other people without their knowledge.") },
    ],
    guides: ["smart-camera-privacy-security"],
  },
  "anti-theft-smart-backpack": {
    brand: "FENRUIEN",
    title: t("Plecak antykradzieżowy FENRUIEN na laptopa – USB i zamek TSA", "FENRUIEN Anti-Theft Laptop Backpack – USB & TSA Lock"),
    description: t(
      "Plecak FENRUIEN na laptopa do 15,6 cala: ukryta kieszeń, zamek szyfrowy TSA i port USB. Sprawdź, jak korzystać z niego w podróży i w mieście.",
      "FENRUIEN backpack for a laptop up to 15.6 inches: hidden pocket, TSA combination lock and USB port. See how to use it while travelling and commuting."
    ),
    h1: t("Plecak antykradzieżowy FENRUIEN na laptopa", "FENRUIEN anti-theft laptop backpack"),
    name: t("Plecak antykradzieżowy FENRUIEN", "FENRUIEN Anti-Theft Backpack"),
    imageAlt: t("Osoba z czarnym plecakiem antykradzieżowym na plecach", "Person wearing a black anti-theft backpack"),
    summary: t(
      "Plecak FENRUIEN w wersji Upgrade ma ukrytą kieszeń z tyłu, zamek szyfrowy TSA i port USB do powerbanka schowanego w środku. Mieści laptopa do 15,6 cala. Zamek utrudnia kradzież, ale nie zastępuje uwagi w tłumie.",
      "The FENRUIEN Upgrade backpack has a hidden rear pocket, a TSA combination lock and a USB port for a power bank stored inside. It fits a laptop up to 15.6 inches. The lock makes theft harder but does not replace attention in crowds."
    ),
    bestFor: t("Dojazdy, komunikację miejską i podróże z laptopem.", "Commuting, public transport and travel with a laptop."),
    howToUse: [
      t("Schowaj drobne rzeczy w ukrytej kieszeni przy plecach.", "Keep small items in the hidden pocket against your back."),
      t("Spnij suwaki głównej komory zamkiem TSA.", "Secure the main compartment zippers with the TSA lock."),
      t("W kawiarni lub pociągu trzymaj plecak w zasięgu wzroku.", "Keep the backpack within sight in cafés or on trains."),
    ],
    limitations: t(
      "Kabel USB nie jest częścią zestawu, chyba że producent poda inaczej. Plecak utrudnia kradzież, ale jej nie wyklucza.",
      "A USB cable is not included unless the manufacturer says otherwise. The backpack makes theft harder but does not rule it out."
    ),
    faqs: [
      { q: t("Czy plecak mieści laptopa 15,6 cala?", "Does the backpack fit a 15.6-inch laptop?"), a: t("Tak, oferta sklepu podaje miejsce na laptopa do 15,6 cala.", "Yes, the store listing states space for a laptop up to 15.6 inches.") },
      { q: t("Czy port USB ma wbudowany powerbank?", "Does the USB port include a power bank?"), a: t("Port służy do podłączenia własnego powerbanka. Kabel nie jest w zestawie.", "The port is for your own power bank. A cable is not included.") },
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
    brand: "Security Mood",
    title: t("Alarm osobisty 130 dB – brelok z latarką LED", "130 dB Personal Safety Alarm – Keychain with LED Light"),
    description: t(
      "Alarm osobisty około 130 dB w kształcie pingwina, z latarką LED, kółkiem i smyczą. Sprawdź, jak go nosić i kiedy używać.",
      "Personal alarm of about 130 dB in a penguin shape, with LED flashlight, ring and lanyard. See how to carry and use it."
    ),
    h1: t("Alarm osobisty 130 dB z latarką LED", "130 dB personal safety alarm with LED light"),
    name: t("Alarm osobisty 130 dB", "130 dB Personal Safety Alarm"),
    imageAlt: t("Szary alarm osobisty z brelokiem i latarką LED", "Grey personal safety alarm with keychain and LED light"),
    summary: t(
      "Alarm osobisty mieści się w dłoni i wisi przy kluczach lub torbie. Po wyciągnięciu zawleczki włącza sygnał około 130 dB. Wbudowana latarka LED pomaga znaleźć zamek po zmroku. Alarm ma zwrócić uwagę otoczenia, a nie obezwładnić kogokolwiek.",
      "The personal alarm fits in the hand and hangs from keys or a bag. Pulling the pin sounds an alert of about 130 dB. The built-in LED flashlight helps find a lock after dark. The alarm is meant to draw attention, not to incapacitate anyone."
    ),
    bestFor: t("Wieczorne powroty, bieganie, komunikację miejską i samotne podróże.", "Evening walks home, running, public transport and solo travel."),
    howToUse: [
      t("Noś alarm w dłoni lub przypięty na zewnątrz torby.", "Carry the alarm in your hand or clipped to the outside of a bag."),
      t("Wyciągnij zawleczkę, aby uruchomić sygnał, i włóż ją z powrotem, aby go wyłączyć.", "Pull the pin to sound the alert and put it back to stop it."),
      t("W zagrożeniu oddal się w bezpieczne miejsce i wezwij pomoc pod numerem 112.", "If threatened, move to a safe place and call 112 for help."),
    ],
    limitations: t(
      "Alarm nie jest środkiem obezwładniającym. W miejscach bez ludzi może nie przyciągnąć pomocy.",
      "An alarm is not a defensive weapon. In places without people it may not attract help."
    ),
    faqs: [
      { q: t("Jak głośny jest alarm osobisty?", "How loud is the personal safety alarm?"), a: t("Opis sklepu podaje około 130 dB.", "The store listing states about 130 dB.") },
      { q: t("Czy alarm ma latarkę?", "Does the alarm include a flashlight?"), a: t("Tak, model z oferty ma wbudowaną latarkę LED.", "Yes, the store model has a built-in LED flashlight.") },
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
    title: t("Radio awaryjne 5000 mAh z korbką, panelem solarnym i wyświetlaczem", "5000 mAh Emergency Radio with Crank, Solar Panel & Display"),
    description: t(
      "Radio awaryjne 5000 mAh: korbka, panel solarny, USB, pasma AM/FM/NOAA, wyświetlacz i latarka. Sprawdź użycie podczas przerwy w dostawie prądu.",
      "5000 mAh emergency radio: crank, solar panel, USB, AM/FM/NOAA bands, display and flashlight. See how to use it during a power cut."
    ),
    h1: t("Radio awaryjne 5000 mAh z korbką i panelem solarnym", "5000 mAh emergency radio with crank and solar panel"),
    name: t("Radio awaryjne 5000 mAh", "5000 mAh Emergency Radio"),
    imageAlt: t("Pomarańczowe radio awaryjne z panelem solarnym i korbką", "Orange emergency radio with solar panel and hand crank"),
    summary: t(
      "Radio awaryjne z akumulatorem 5000 mAh pozwala słuchać komunikatów, gdy nie działa prąd lub internet. Ładuje się korbką, panelem solarnym lub przez USB. Ma cyfrowy wyświetlacz, latarkę LED i wyjście USB do awaryjnego doładowania telefonu.",
      "An emergency radio with a 5000 mAh battery lets you hear announcements when power or internet is down. It charges by crank, solar panel or USB. It has a digital display, LED flashlight and USB output for an emergency phone top-up."
    ),
    bestFor: t("Zestaw awaryjny w domu, torbę ewakuacyjną i samochód.", "A home emergency kit, evacuation bag and car."),
    howToUse: [
      t("Naładuj akumulator i sprawdź odbiór stacji w swojej okolicy.", "Charge the battery and check reception of stations in your area."),
      t("Podczas awarii rozłóż antenę i wyszukaj stacje nadające komunikaty.", "During an outage, extend the antenna and look for stations broadcasting announcements."),
      t("Korbkę traktuj jako zasilanie awaryjne, bo ładowanie jest powolne.", "Treat the crank as backup power, because charging is slow."),
    ],
    limitations: t(
      "Alerty NOAA działają w USA. W Polsce korzystaj z lokalnych stacji i komunikatów RCB.",
      "NOAA alerts work in the US. In Poland, use local radio stations and official RCB alerts."
    ),
    faqs: [
      { q: t("Czy radio odbiera alerty RCB?", "Does the radio receive Polish emergency alerts?"), a: t("Radio odbiera zwykłe stacje AM/FM. Alerty RCB są wysyłane SMS-em na telefony.", "The radio receives regular AM/FM stations. Polish RCB alerts are sent by SMS to phones.") },
      { q: t("Czy radiem można naładować telefon?", "Can the radio charge a phone?"), a: t("Ma wyjście USB do awaryjnego doładowania małych urządzeń.", "It has a USB output for an emergency top-up of small devices.") },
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
    brand: "Security Mood",
    title: t("Torba Faradaya 20 × 12 cm na telefon i kluczyk", "Faraday Bag 20 × 12 cm for Phone & Key Fob"),
    description: t(
      "Torba Faradaya 20 × 12 cm z zamknięciem na rzep. Blokuje sygnał telefonu i kluczyka. Sprawdź, jak jej używać i jak przetestować szczelność.",
      "Faraday bag 20 × 12 cm with hook-and-loop closure. Blocks phone and key-fob signals. See how to use it and how to test the seal."
    ),
    h1: t("Torba Faradaya 20 × 12 cm na telefon i kluczyk", "Faraday bag 20 × 12 cm for phone and key fob"),
    name: t("Torba Faradaya 20 × 12 cm", "Faraday Bag 20 × 12 cm"),
    imageAlt: t("Czarna torba Faradaya na telefon lub kluczyk", "Black Faraday bag for a phone or key fob"),
    summary: t(
      "Torba Faradaya w rozmiarze 20 × 12 cm to pokrowiec z warstwą ekranującą. Po dokładnym zamknięciu rzepa odcina telefon lub kluczyk od sieci komórkowej, Wi-Fi, Bluetooth i GPS.",
      "The 20 × 12 cm Faraday bag is a pouch with a shielding layer. When the hook-and-loop closure is fully sealed, it cuts a phone or key fob off from mobile network, Wi-Fi, Bluetooth and GPS."
    ),
    bestFor: t("Ochronę kluczyków zbliżeniowych i ograniczenie łączności telefonu.", "Protecting keyless car fobs and limiting a phone's radio connection."),
    howToUse: [
      t("Włóż telefon lub kluczyk i dokładnie zamknij rzep.", "Put the phone or key fob inside and close the hook-and-loop seal fully."),
      t("Zadzwoń na schowany telefon – jeśli nie dzwoni, torba blokuje sygnał.", "Call the stored phone – if it does not ring, the bag is blocking the signal."),
      t("Powtarzaj test, bo materiał może się zużywać.", "Repeat the test, because the material can wear out."),
    ],
    limitations: t(
      "Telefon w torbie nie odbiera połączeń. Torba nie chroni danych na urządzeniu.",
      "A phone inside the bag cannot receive calls. The bag does not protect data on the device."
    ),
    faqs: [
      { q: t("Czy torba Faradaya blokuje GPS?", "Does a Faraday bag block GPS?"), a: t("Tak, prawidłowo zamknięta torba odcina sygnały radiowe, w tym GPS.", "Yes, a properly closed bag blocks radio signals, including GPS.") },
      { q: t("Jaki jest rozmiar torby?", "What size is the bag?"), a: t("Oferta sklepu podaje 20 × 12 cm.", "The store listing states 20 × 12 cm.") },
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
    title: t("Przenośny sejf z linką stalową i zamkiem szyfrowym", "Portable Safe with Steel Cable & Combination Lock"),
    description: t(
      "Przenośny sejf z zamkiem 4-cyfrowym i linką stalową około 50 cm. Sprawdź, jak przechować klucze i dokumenty w podróży.",
      "Portable safe with a 4-digit lock and a steel cable of about 50 cm. See how to store keys and documents while travelling."
    ),
    h1: t("Przenośny sejf z linką stalową i zamkiem 4-cyfrowym", "Portable safe with steel cable and 4-digit lock"),
    name: t("Przenośny sejf z linką stalową", "Portable Safe with Steel Cable"),
    imageAlt: t("Przenośny sejf z linką zabezpieczającą", "Portable safe with security cable"),
    summary: t(
      "Przenośny sejf zamykany na 4-cyfrowy szyfr i przypinany linką stalową pozwala zostawić klucze, telefon lub dokumenty. Wymiary zewnętrzne to około 24 × 14 × 5,8 cm. To lekka skrytka, a nie sejf antywłamaniowy.",
      "A portable safe with a 4-digit combination lock and steel cable lets you leave keys, a phone or documents. External dimensions are about 24 × 14 × 5.8 cm. It is a light lock box, not a burglary-resistant safe."
    ),
    bestFor: t("Podróże, kemping, plażę, rower i przechowanie kluczy.", "Travel, camping, the beach, a bicycle and storing keys."),
    howToUse: [
      t("Ustaw własny kod i sprawdź, czy działa.", "Set your own code and check that it works."),
      t("Przymocuj sejf linką do stabilnego elementu.", "Attach the safe with its cable to a stable object."),
      t("Nie zapisuj kodu na sejfie ani obok niego.", "Do not write the code on or near the safe."),
    ],
    limitations: t(
      "Mały sejf chroni przed przypadkowym dostępem, ale nie zastępuje sejfu antywłamaniowego do domu.",
      "A small lock box protects against casual access but does not replace a burglary-resistant home safe."
    ),
    faqs: [
      { q: t("Czy to sejf antywłamaniowy?", "Is this a burglary-resistant safe?"), a: t("Nie. Oferta opisuje przenośną skrytkę z linką.", "No. The listing describes a portable lock box with a cable.") },
      { q: t("Co można w nim przechowywać?", "What can I store in it?"), a: t("Klucze, karty, telefon i drobne dokumenty, które mieszczą się w środku.", "Keys, cards, a phone and small documents that fit inside.") },
    ],
    guides: ["hotel-room-security-checklist"],
  },
  "webcam-covers": {
    brand: "Security Mood",
    title: t("Zaślepki na kamerę – ultracienkie, czarne i białe", "Ultra-Thin Webcam Covers – Black and White"),
    description: t(
      "Ultracienkie przesuwane zaślepki na kamerę laptopa, tabletu lub telefonu, w kolorze czarnym i białym. Grubość około 0,7 mm.",
      "Ultra-thin sliding covers for laptop, tablet or phone cameras, in black and white. About 0.7 mm thick."
    ),
    h1: t("Zaślepki na kamerę – ultracienkie, czarne i białe", "Ultra-thin webcam covers – black and white"),
    name: t("Zaślepki na kamerę ultracienkie", "Ultra-Thin Webcam Covers"),
    imageAlt: t("Cienka zaślepka na kamerę laptopa", "Thin laptop webcam cover"),
    summary: t(
      "Zaślepka na kamerę to fizyczna przesłona, która zakrywa obiektyw, gdy nie prowadzisz rozmowy wideo. Model z oferty jest ultracienki, około 0,7 mm i 18 × 9 mm, w kolorze czarnym i białym.",
      "A webcam cover is a physical slider that covers the lens when you are not on a video call. The store model is ultra-thin, about 0.7 mm and 18 × 9 mm, in black and white."
    ),
    bestFor: t("Pracę zdalną i każdego, kto chce fizycznie zasłonić kamerę.", "Remote work and anyone who wants to physically cover a camera."),
    howToUse: [
      t("Oczyść powierzchnię wokół kamery i przyklej zaślepkę nad obiektywem.", "Clean the area around the camera and stick the cover over the lens."),
      t("Zasuwaj ją zawsze, gdy nie korzystasz z kamery.", "Slide it closed whenever you are not using the camera."),
      t("Sprawdź, czy nie przeszkadza w zamykaniu laptopa.", "Check that it does not interfere with closing the laptop."),
    ],
    limitations: t(
      "Zaślepka nie blokuje mikrofonu.",
      "A cover does not block the microphone."
    ),
    faqs: [
      { q: t("Czy zaślepka chroni przed podsłuchem?", "Does a webcam cover protect against eavesdropping?"), a: t("Nie, blokuje tylko obraz z kamery.", "No, it only blocks the camera image.") },
      { q: t("Jakie kolory są w zestawie?", "Which colours are in the set?"), a: t("Oferta sklepu podaje kolor czarny i biały.", "The store listing states black and white.") },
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
    brand: "Security Mood",
    title: t("Apteczka 150 elementów w wodoodpornym etui", "150-Piece First Aid Kit in a Waterproof Hard Case"),
    description: t(
      "Apteczka 150 elementów w czerwonym etui z twardej skorupy EVA. Do domu, samochodu, podróży i na szlak.",
      "150-piece first aid kit in a red hard waterproof EVA case. For home, car, travel and trails."
    ),
    h1: t("Apteczka 150 elementów w wodoodpornym etui", "150-piece first aid kit in a waterproof hard case"),
    name: t("Apteczka 150 elementów", "150-Piece First Aid Kit"),
    imageAlt: t("Czerwona apteczka w wodoodpornym etui z twardej skorupy", "Red first aid kit in a waterproof hard case"),
    summary: t(
      "Apteczka z 150 elementami jest spakowana w czerwone etui z twardej skorupy EVA. Wymiary to około 16,5 × 12,5 × 7 cm, waga około 0,33 kg. Karabińczyk pozwala przypiąć ją do plecaka.",
      "The 150-piece first aid kit is packed in a red hard waterproof EVA case. Dimensions are about 16.5 × 12.5 × 7 cm and weight about 0.33 kg. A carabiner lets you clip it to a backpack."
    ),
    bestFor: t("Dom, samochód, wyjazdy i aktywności na świeżym powietrzu.", "Home, car, trips and outdoor activities."),
    howToUse: [
      t("Sprawdź zawartość i uzupełnij ją o leki przyjmowane przez domowników.", "Check the contents and add medicines that household members take."),
      t("Regularnie kontroluj daty ważności.", "Check expiry dates regularly."),
      t("Trzymaj apteczkę w znanym, łatwo dostępnym miejscu.", "Keep the kit in a known, easily accessible place."),
    ],
    limitations: t(
      "Apteczka nie zastępuje pomocy medycznej. W nagłym zagrożeniu dzwoń pod numer 112.",
      "A first aid kit does not replace medical help. In an emergency call your local emergency number."
    ),
    faqs: [
      { q: t("Ile elementów ma apteczka?", "How many pieces are in the kit?"), a: t("Oferta sklepu podaje 150 elementów.", "The store listing states 150 pieces.") },
      { q: t("Gdzie trzymać apteczkę?", "Where should I keep a first aid kit?"), a: t("W suchym miejscu znanym domownikom oraz dodatkowo w samochodzie.", "In a dry place known to the household, plus one in the car.") },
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
    brand: "HTZSAFE",
    title: t("Alarm na podjazd HTZSAFE – czujnik PIR i odbiornik", "HTZSAFE Driveway Alarm – PIR Sensor & Receiver"),
    description: t(
      "Bezprzewodowy alarm HTZSAFE z czujnikiem ruchu PIR i odbiornikiem do gniazdka. Sprawdź montaż i ograniczenia wczesnego ostrzegania.",
      "Wireless HTZSAFE alarm with PIR motion sensor and plug-in receiver. See installation and the limits of early warning."
    ),
    h1: t("Bezprzewodowy alarm na podjazd HTZSAFE", "HTZSAFE wireless driveway alarm"),
    name: t("Alarm na podjazd HTZSAFE", "HTZSAFE Driveway Alarm"),
    imageAlt: t("Czujnik alarmu na podjazd zamontowany na zewnątrz", "Driveway alarm sensor mounted outdoors"),
    summary: t(
      "Alarm HTZSAFE KIT1 sygnalizuje ruch na podjeździe, przy furtce lub wejściu. Czujnik PIR wysyła sygnał do odbiornika wtykanego do gniazdka w domu. Baterie do czujnika nie są dołączone.",
      "The HTZSAFE KIT1 alarm signals motion on a driveway, at a gate or entrance. The PIR sensor sends a signal to a receiver plugged into a mains socket indoors. Sensor batteries are not included."
    ),
    bestFor: t("Domy z podjazdem i posesje, gdzie wejście jest oddalone od budynku.", "Homes with driveways and properties where the entrance is far from the building."),
    howToUse: [
      t("Zamontuj czujnik przy wjeździe lub ścieżce prowadzącej do domu.", "Mount the sensor near the driveway or path leading to the house."),
      t("Włóż odbiornik do gniazdka w miejscu, gdzie dobrze słychać sygnał.", "Plug the receiver into a socket where the chime is easy to hear."),
      t("Ustaw głośność i czułość, aby ograniczyć fałszywe alarmy.", "Set volume and sensitivity to reduce false alarms."),
    ],
    limitations: t(
      "Alarm informuje o ruchu, ale nie rozpoznaje, kto się zbliża, i nie wysyła powiadomienia na telefon.",
      "The alarm reports motion but does not identify who is approaching and does not send a phone notification."
    ),
    faqs: [
      { q: t("Czy w zestawie są baterie do czujnika?", "Are sensor batteries included?"), a: t("Nie. Oferta sklepu podaje, że baterie do czujnika nie są dołączone.", "No. The store listing states that sensor batteries are not included.") },
      { q: t("Czy odbiornik wymaga Wi-Fi?", "Does the receiver need Wi-Fi?"), a: t("Odbiornik wtyka się do gniazdka i komunikuje się z czujnikiem bezprzewodowo.", "The receiver plugs into a socket and communicates wirelessly with the sensor.") },
    ],
    guides: ["five-minute-home-security-audit", "home-security-audit-checklist"],
  },
  "emergency-blanket-set": {
    brand: "Rhino Rescue",
    title: t("Koce termiczne Rhino Rescue – zestaw 10 szt.", "Rhino Rescue Emergency Thermal Blankets – 10 Pack"),
    description: t(
      "Zestaw 10 koców termicznych Rhino Rescue, około 1,6 × 2,1 m. Do apteczki, samochodu i torby ewakuacyjnej.",
      "10-pack of Rhino Rescue emergency blankets, about 1.6 × 2.1 m. For a first aid kit, car and evacuation bag."
    ),
    h1: t("Koce termiczne ratunkowe Rhino Rescue – 10 szt.", "Rhino Rescue emergency thermal blankets – 10 pack"),
    name: t("Koce termiczne Rhino Rescue (10 szt.)", "Rhino Rescue Emergency Blankets (10 Pack)"),
    imageAlt: t("Złożone koce termiczne ratunkowe w srebrnej folii", "Folded silver emergency thermal blankets"),
    summary: t(
      "Koc termiczny odbija ciepło ciała i chroni przed wiatrem oraz wilgocią. Zestaw 10 sztuk pozwala wyposażyć apteczkę, samochód i torbę ewakuacyjną. Wymiary to około 1,6 × 2,1 m, kolor srebrno-złoty.",
      "An emergency blanket reflects body heat and helps shield from wind and moisture. The 10-pack can supply a first aid kit, car and evacuation bag. Size is about 1.6 × 2.1 m, silver-gold."
    ),
    bestFor: t("Zestaw samochodowy, torbę ewakuacyjną i apteczkę.", "Car kits, evacuation bags and first aid kits."),
    howToUse: [
      t("Owiń osobę folią, zostawiając odkrytą twarz.", "Wrap the person in the blanket, leaving the face uncovered."),
      t("Odizoluj ją od zimnego podłoża.", "Insulate the person from the cold ground."),
      t("Jeśli objawy wychłodzenia są poważne, wezwij pomoc.", "If signs of hypothermia are serious, call for help."),
    ],
    limitations: t(
      "Koc ratunkowy jest jednorazowy lub do ograniczonego użytku i nie zastępuje śpiwora.",
      "An emergency blanket is single-use or limited-use and does not replace a sleeping bag."
    ),
    faqs: [
      { q: t("Ile koców jest w zestawie?", "How many blankets are in the pack?"), a: t("Oferta sklepu podaje 10 sztuk.", "The store listing states 10 pieces.") },
      { q: t("Czy koc zastąpi śpiwór?", "Can the blanket replace a sleeping bag?"), a: t("Nie. Przy długim przebywaniu na mrozie potrzebna jest ciepła odzież i śpiwór.", "No. Long exposure to cold needs warm clothing and a sleeping bag.") },
    ],
    guides: ["winter-storm-power-outage-home-safety", "emergency-vehicle-kit-winter-guide"],
  },
  "solar-motion-light": {
    brand: "Security Mood",
    title: t("Lampa solarna 234 LED z czujnikiem ruchu i pilotem, IP65", "234 LED Solar Motion Light with Remote, IP65"),
    description: t(
      "Lampa solarna 234 LED z osobnym panelem na kablu, czujnikiem ruchu, pilotem i obudową IP65. Sprawdź montaż przy wejściu lub podjeździe.",
      "234 LED solar light with a separate cable panel, motion sensor, remote and IP65 housing. See placement at an entrance or driveway."
    ),
    h1: t("Lampa solarna 234 LED z czujnikiem ruchu", "234 LED solar motion sensor light"),
    name: t("Lampa solarna 234 LED", "234 LED Solar Motion Light"),
    imageAlt: t("Lampa solarna z czujnikiem ruchu zamontowana na ścianie zewnętrznej", "Solar motion sensor light mounted on an exterior wall"),
    summary: t(
      "Lampa solarna z 234 diodami LED oświetla wejście, podjazd lub ogród bez podłączania do prądu. Osobny panel łączy się z lampą kablem. Czujnik ruchu i pilot pozwalają wybrać sposób świecenia. Obudowa ma klasę IP65.",
      "A solar light with 234 LEDs illuminates an entrance, driveway or garden without mains wiring. A separate panel connects to the lamp with a cable. The motion sensor and remote let you choose the lighting mode. The housing is rated IP65."
    ),
    bestFor: t("Wejścia, podjazdy, garaże i ogrody.", "Entrances, driveways, garages and gardens."),
    howToUse: [
      t("Ustaw panel w nasłonecznionym miejscu, bez zacienienia.", "Place the panel in a sunny spot without shade."),
      t("Skieruj lampę na obserwowany obszar.", "Point the lamp at the area you want to cover."),
      t("Wybierz tryb czujnika ruchu albo słabsze świecenie od zmierzchu do świtu.", "Choose motion mode or the lower dusk-to-dawn light."),
    ],
    limitations: t(
      "Czas świecenia zależy od nasłonecznienia. Lampa nie zastępuje zamków ani alarmu.",
      "Lighting time depends on daytime sun. The light does not replace locks or an alarm."
    ),
    faqs: [
      { q: t("Czy panel jest wbudowany w lampę?", "Is the panel built into the lamp?"), a: t("Nie. Panel jest osobny i łączy się z lampą kablem.", "No. The panel is separate and connects to the lamp with a cable.") },
      { q: t("Czy lampa wymaga prądu?", "Does the light need mains power?"), a: t("Nie, ładuje się z panelu solarnego.", "No, it charges from the solar panel.") },
    ],
    guides: ["best-home-security-upgrades-for-renters", "blackout-home-security-plan"],
  },
  "window-alarm-kit": {
    brand: "KERUI",
    title: t("Alarm na okno i drzwi KERUI 90 dB – zestaw 2 szt.", "KERUI 90 dB Window and Door Alarm – 2 Pack"),
    description: t(
      "Alarm KERUI na okno i drzwi, zestaw 2 sztuk, około 90 dB. Montaż na taśmę, baterie LR44 w zestawie. Do mieszkania, domu i wynajmu.",
      "KERUI window and door alarm, 2 pack, about 90 dB. Tape mounting, LR44 batteries included. For apartments, homes and rentals."
    ),
    h1: t("Alarm na okno i drzwi KERUI 90 dB – zestaw 2 szt.", "KERUI 90 dB window and door alarm – 2 pack"),
    name: t("Alarm na okno i drzwi KERUI 90 dB (2 szt.)", "KERUI 90 dB Window and Door Alarm (2 Pack)"),
    imageAlt: t("Alarm KERUI montowany na oknie lub drzwiach", "KERUI alarm mounted on a window or door"),
    summary: t(
      "Alarm KERUI włącza sygnał około 90 dB, gdy drzwi lub okno zostaną otwarte i rozdzielą się dwie części czujnika magnetycznego. Zestaw 2 sztuk pozwala zabezpieczyć dwa skrzydła, np. drzwi wejściowe i okno. Montaż na taśmę nie wymaga wiercenia. Każdy alarm zasila 3 baterie LR44, dołączone do zestawu.",
      "The KERUI alarm sounds about 90 dB when a door or window opens and the two magnetic sensor parts separate. The 2-pack can cover two openings, for example an entrance door and a window. Tape mounting needs no drilling. Each alarm uses 3 LR44 batteries, included."
    ),
    bestFor: t("Mieszkania, wynajem, drzwi balkonowe i okna, w tym alarm do mieszkania bez wiercenia.", "Apartments, rentals, balcony doors and windows, including a no-drill apartment alarm."),
    howToUse: [
      t("Przyklej alarm na ramie, a magnes na skrzydle, tak aby przy zamknięciu elementy były obok siebie.", "Stick the alarm on the frame and the magnet on the sash so the parts sit together when closed."),
      t("Włącz alarm i przetestuj go, otwierając okno lub drzwi.", "Arm the alarm and test it by opening the window or door."),
      t("Wymieniaj baterie LR44, gdy sygnał słabnie.", "Replace the LR44 batteries when the sound weakens."),
    ],
    limitations: t(
      "Alarm ostrzega dźwiękiem około 90 dB, ale nie blokuje otwarcia i nie wysyła powiadomień na telefon.",
      "The alarm warns with a sound of about 90 dB but does not block opening and does not send phone notifications."
    ),
    faqs: [
      { q: t("Czy alarm na okno wymaga wiercenia?", "Does a window alarm require drilling?"), a: t("Nie. Alarm KERUI z oferty montuje się na taśmę, co jest wygodne dla najemców.", "No. The KERUI alarm in the store mounts with tape, which is convenient for renters.") },
      { q: t("Jak głośny jest alarm KERUI?", "How loud is the KERUI alarm?"), a: t("Oferta sklepu podaje sygnał około 90 dB.", "The store listing states an alert of about 90 dB.") },
      { q: t("Jakie baterie są w zestawie?", "Which batteries are included?"), a: t("3 baterie LR44 na każdy alarm.", "3 LR44 batteries per alarm.") },
    ],
    guides: ["best-window-alarm-kit-for-apartments", "home-security-audit-checklist", "best-home-security-upgrades-for-renters"],
  },
  "door-wedge-alarm": {
    brand: "Security Mood",
    title: t("Alarm do drzwi z klinem 125 dB – zestaw 2 szt.", "125 dB Door Wedge Alarm – 2 Pack"),
    description: t(
      "Klin alarmowy około 125 dB, zestaw 2 sztuk, z regulacją czułości. Bez montażu, do domu, hotelu i wynajmu.",
      "Door wedge alarm of about 125 dB, 2 pack, with sensitivity adjustment. No installation, for home, hotel and rentals."
    ),
    h1: t("Alarm do drzwi z klinem 125 dB – zestaw 2 szt.", "125 dB door wedge alarm – 2 pack"),
    name: t("Alarm do drzwi z klinem 125 dB (2 szt.)", "125 dB Door Wedge Alarm (2 Pack)"),
    imageAlt: t("Alarm w kształcie klina wsunięty pod drzwi", "Wedge-shaped alarm placed under a door"),
    summary: t(
      "Klin wsuwa się pod drzwi od wewnątrz. Gdy ktoś próbuje otworzyć drzwi, klin zostaje dociśnięty i włącza sygnał około 125 dB. Zestaw 2 sztuk ma włącznik i regulację czułości. Wymiary jednego klina to około 12,5 × 4,5 × 4 cm.",
      "The wedge slides under a door from the inside. If someone tries to open the door, the wedge is pressed and sounds an alert of about 125 dB. The 2-pack has an on/off switch and sensitivity adjustment. Each wedge is about 12.5 × 4.5 × 4 cm."
    ),
    bestFor: t("Drzwi wejściowe, pokój, hotel i wynajem, gdy drzwi otwierają się do wewnątrz.", "Entrance doors, bedrooms, hotels and rentals when the door opens inward."),
    howToUse: [
      t("Wsuń klin pod zamknięte drzwi od wewnątrz.", "Slide the wedge under the closed door from the inside."),
      t("Włącz alarm i ustaw czułość.", "Switch the alarm on and set the sensitivity."),
      t("Wyjmij klin przed wyjściem i nie zastawiaj drogi ewakuacji.", "Remove the wedge before leaving and never block an escape route."),
    ],
    limitations: t(
      "Klin działa najlepiej na równej podłodze i przy drzwiach otwieranych do wewnątrz. Nie zastępuje zamka.",
      "The wedge works best on a level floor and inward-opening doors. It does not replace a lock."
    ),
    faqs: [
      { q: t("Ile klinów jest w zestawie?", "How many wedges are in the pack?"), a: t("Oferta sklepu podaje 2 sztuki.", "The store listing states 2 pieces.") },
      { q: t("Jak głośny jest alarm z klinem?", "How loud is the wedge alarm?"), a: t("Oferta podaje około 125 dB.", "The listing states about 125 dB.") },
    ],
    guides: ["hotel-room-security-checklist", "apartment-door-security-renters"],
  },
  "hidden-camera-detector": {
    brand: "Baseus",
    title: t("Detektor ukrytych kamer Baseus – soczewka, IR i latarka", "Baseus Hidden Camera Detector – Lens, IR & Flashlight"),
    description: t(
      "Detektor Baseus z filtrem optycznym, detekcją podczerwieni, latarką LED i alarmem wibracyjnym na klamkę. To detektor optyczny, nie wykrywacz RF.",
      "Baseus detector with optical filter, infrared detection, LED flashlight and handle vibration alarm. An optical detector, not an RF finder."
    ),
    h1: t("Detektor ukrytych kamer Baseus", "Baseus hidden camera detector"),
    name: t("Detektor ukrytych kamer Baseus", "Baseus Hidden Camera Detector"),
    imageAlt: t("Detektor ukrytych kamer używany do sprawdzenia pokoju", "Hidden camera detector used to check a room"),
    summary: t(
      "Detektor Baseus pomaga sprawdzić pokój hotelowy, wynajem lub przebieralnię. Filtr optyczny ułatwia zauważenie odbicia obiektywu, a czujnik podczerwieni pomaga wykryć kamery z diodami IR. Można go też zawiesić na klamce jako prosty alarm wibracyjny. To nie jest wykrywacz sygnału radiowego RF.",
      "The Baseus detector helps check a hotel room, rental or changing room. The optical filter makes lens reflections easier to spot, and the infrared sensor helps find cameras with IR LEDs. It can also hang on a door handle as a simple vibration alarm. It is not an RF radio-signal finder."
    ),
    bestFor: t("Pokoje hotelowe, wynajem krótkoterminowy i przebieralnie.", "Hotel rooms, short-term rentals and changing rooms."),
    howToUse: [
      t("Przyciemnij pokój i powoli przesuwaj detektor, patrząc przez filtr.", "Dim the room and slowly move the detector while looking through the filter."),
      t("Obejrzyj czujniki dymu, ładowarki i gniazdka także wzrokiem.", "Also inspect smoke detectors, chargers and sockets by eye."),
      t("W razie potrzeby zawieś detektor na klamce jako alarm wibracyjny.", "If needed, hang the detector on a door handle as a vibration alarm."),
    ],
    limitations: t(
      "Żaden detektor nie daje stuprocentowej pewności. Ten model nie wykrywa sygnału RF.",
      "No detector gives complete certainty. This model does not detect RF signals."
    ),
    faqs: [
      { q: t("Czy detektor Baseus wykrywa sygnał RF?", "Does the Baseus detector find RF signals?"), a: t("Nie. Oferta opisuje detektor optyczny z filtrem, podczerwienią i latarką.", "No. The listing describes an optical detector with a filter, infrared sensor and flashlight.") },
      { q: t("Jak wykryć ukrytą kamerę w hotelu?", "How do I find a hidden camera in a hotel?"), a: t("Obejrzyj pomieszczenie, poszukaj odblasku obiektywu i użyj detektora. W razie znalezienia kamery zgłoś to obsłudze i policji.", "Inspect the room, look for a lens reflection and use the detector. If you find a camera, report it to staff and the police.") },
    ],
    guides: ["how-to-use-a-hidden-camera-detector", "hotel-room-security-checklist"],
  },
  "rfid-passport-wallet": {
    brand: "HOMEFISH",
    title: t("Etui na paszport RFID HOMEFISH – portfel podróżny", "HOMEFISH RFID Passport Holder – Travel Wallet"),
    description: t(
      "Etui HOMEFISH na paszport z ochroną RFID, kieszeniami na karty i zamknięciem na gumkę. Sprawdź, jak zorganizować dokumenty w podróży.",
      "HOMEFISH RFID passport holder with card slots and elastic closure. See how to organise travel documents."
    ),
    h1: t("Etui na paszport RFID HOMEFISH", "HOMEFISH RFID passport holder"),
    name: t("Etui na paszport RFID HOMEFISH", "HOMEFISH RFID Passport Holder"),
    imageAlt: t("Etui podróżne obok paszportu i karty pokładowej", "Travel wallet beside a passport and boarding pass"),
    summary: t(
      "Etui HOMEFISH mieści paszport, karty i drobne dokumenty. Warstwa RFID ogranicza odczyt kart zbliżeniowych. Materiał to ekoskóra PU, kolor szary w wariancie BlackA, zamknięcie na gumkę.",
      "The HOMEFISH holder keeps a passport, cards and small documents together. The RFID layer limits reading of contactless cards. The material is PU leather, grey in the BlackA variant, with an elastic closure."
    ),
    bestFor: t("Lotniska, podróże zagraniczne i wyjazdy służbowe.", "Airports, international travel and business trips."),
    howToUse: [
      t("Włóż paszport do głównej przegrody, a karty do kieszeni.", "Put the passport in the main sleeve and cards in the slots."),
      t("Zamknij etui gumką, aby nie otworzyło się w torbie.", "Close the holder with the elastic so it does not open in a bag."),
      t("Noś etui w zamkniętej torbie lub wewnętrznej kieszeni.", "Carry the holder in a closed bag or inside pocket."),
    ],
    limitations: t(
      "Etui nie chroni przed kradzieżą całej torby. Ochrona RFID nie zabezpiecza przed oszustwami internetowymi.",
      "The holder does not protect against theft of the whole bag. RFID protection does not guard against online fraud."
    ),
    faqs: [
      { q: t("Czy etui ma ochronę RFID?", "Does the holder have RFID protection?"), a: t("Tak, oferta sklepu podaje ochronę RFID.", "Yes, the store listing states RFID protection.") },
      { q: t("Z czego jest wykonane etui?", "What is the holder made of?"), a: t("Z ekoskóry PU.", "PU leather.") },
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
