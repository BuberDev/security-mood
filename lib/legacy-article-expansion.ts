import type { L } from "@/lib/product-seo";

const t = (pl: string, en: string): L => ({ pl, en });

export type LegacySection = {
  id: string;
  title: L;
  paragraphs: L[];
  bullets?: L[];
  productId?: string;
};

export type LegacySource = { publisher: string; title: string; url: string };

export type LegacyExpansion = {
  sections: LegacySection[];
  faq: { q: L; a: L }[];
  sources: LegacySource[];
};

const SRC = {
  policeDoors: { publisher: "Police.uk", title: "Door security advice", url: "https://www.police.uk/cp/crime-prevention/protect-home-crime/door-security-advice/" },
  policeWindows: { publisher: "Police.uk", title: "Window security", url: "https://www.police.uk/cp/crime-prevention/protect-home-crime/window-security/" },
  policeLocks: { publisher: "Police.uk", title: "Door and window lock advice", url: "https://www.police.uk/cp/crime-prevention/protect-home-crime/door-window-lock-advice/" },
  psni: { publisher: "Police Service of Northern Ireland", title: "House security", url: "https://www.psni.police.uk/safety-and-support/keeping-safe/protecting-your-home/house-security" },
  ready: { publisher: "Ready.gov", title: "Build a Kit", url: "https://www.ready.gov/kit" },
  rcb: { publisher: "Rządowe Centrum Bezpieczeństwa", title: "Poradnik bezpieczeństwa", url: "https://www.gov.pl/web/rcb" },
  water: { publisher: "CDC", title: "How to Create and Store an Emergency Water Supply", url: "https://www.cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html" },
  outage: { publisher: "CDC", title: "What to Do to Protect Yourself During a Power Outage", url: "https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-during-a-power-outage.html" },
  powerSources: { publisher: "CDC", title: "Power Sources", url: "https://www.cdc.gov/prepare-your-health/take-action/power-sources.html" },
  nistMfa: { publisher: "NIST", title: "SP 800-63B Digital Identity Guidelines: Authentication", url: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
  cisaMfa: { publisher: "CISA", title: "Secure Our World: MFA Tip Sheet", url: "https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-MFA-Tip-Sheet.pdf" },
  ftcIot: { publisher: "FTC", title: "Securing Your Internet-Connected Devices at Home", url: "https://consumer.ftc.gov/articles/securing-your-internet-connected-devices-home" },
  ftcCameras: { publisher: "FTC", title: "How To Secure Your Home Security Cameras", url: "https://consumer.ftc.gov/articles/how-secure-your-home-security-cameras" },
  nistSmart: { publisher: "NIST", title: "7 Tips to Keep Your Smart Home Safer and More Private", url: "https://www.nist.gov/blogs/taking-measure/7-tips-keep-your-smart-home-safer-and-more-private-nist-cybersecurity" },
  lodging: { publisher: "U.S. Department of State", title: "Lodging safety", url: "https://travel.state.gov/en/international-travel/planning/guidance/lodging-safety.html" },
  hotelFire: { publisher: "U.S. Fire Administration", title: "Hotel fires", url: "https://www.usfa.fema.gov/prevention/hotel-fires/" },
  passwords: { publisher: "CERT Polska / NASK", title: "Bezpieczne hasła", url: "https://cert.pl/bezpieczne-hasla/" },
  evacuation: { publisher: "MSWiA", title: "Ewakuacja", url: "https://www.gov.pl/web/poradnikbezpieczenstwa/ewakuacja" },
  wifi: { publisher: "FTC", title: "Are Public Wi-Fi Networks Safe?", url: "https://consumer.ftc.gov/are-public-wi-fi-networks-safe-what-you-need-know" },
};

export const legacyExpansions: Record<string, LegacyExpansion> = {
  "five-minute-home-security-audit": {
    sections: [
      {
        id: "doors-and-locks",
        title: t("Drzwi, zamki i ościeżnice", "Doors, locks and frames"),
        paragraphs: [
          t("Policja w poradach dotyczących zabezpieczenia domu zwraca uwagę na całe drzwi, a nie tylko na zamek: skrzydło, ościeżnicę, zawiasy i sposób zamykania. Sprawdź, czy drzwi nie są wypaczone, czy śruby w zaczepie zamka są dobrze dokręcone i czy drzwi zamykają się bez luzu.", "Police home security advice looks at the whole door, not just the lock: the door itself, the frame, the hinges and how it closes. Check that the door is not warped, that the screws in the lock strike plate are tight and that the door closes without play."),
          t("Dodatkowa blokada, np. regulowana belka opierana o drzwi od wewnątrz, może utrudnić otwarcie drzwi. Pamiętaj, że każde zabezpieczenie musi pozwalać domownikom szybko wyjść w razie pożaru.", "An extra barrier, such as an adjustable bar braced against the inside of the door, can make opening it harder. Remember that every security measure must still let people leave quickly in a fire."),
        ],
        productId: "door-security-bar",
      },
      {
        id: "windows-and-habits",
        title: t("Okna i codzienne nawyki", "Windows and daily habits"),
        paragraphs: [
          t("Sprawdź okna na parterze oraz te, do których można się dostać z balkonu, daszku lub rynny. Zamykaj je, gdy wychodzisz, także przy krótkiej nieobecności.", "Check ground-floor windows and those reachable from a balcony, roof or drainpipe. Close them when you leave, even for a short time."),
          t("Na koniec audytu zapisz znalezione problemy i ustal kolejność: najpierw niedziałające zamki i niezamykane okna, potem alarmy i oświetlenie. Po każdej zmianie sprawdź, czy działa.", "At the end of the audit, write down the problems you found and set an order: broken locks and windows that do not close first, then alarms and lighting. After each change, check that it works."),
        ],
        bullets: [
          t("Drzwi wejściowe, boczne i balkonowe", "Front, side and balcony doors"),
          t("Okna na parterze i łatwo dostępne okna", "Ground-floor and easily accessible windows"),
          t("Oświetlenie przy wejściu", "Lighting at the entrance"),
          t("Klucze zapasowe i kontrola nad nimi", "Spare keys and who has them"),
        ],
      },
    ],
    faq: [
      { q: t("Od czego zacząć audyt bezpieczeństwa domu?", "Where should a home security audit start?"), a: t("Od drzwi i okien: sprawdź, czy się zamykają, czy zamki działają i czy ościeżnice są stabilne. Dopiero potem dobieraj alarmy, kamery i oświetlenie.", "With doors and windows: check that they close, that locks work and that frames are solid. Only then choose alarms, cameras and lighting.") },
      { q: t("Czy najemca może zrobić taki audyt?", "Can a renter do this audit?"), a: t("Tak. Najemca może sprawdzić stan drzwi i okien, a usterki zgłosić właścicielowi. Dodatkowe zabezpieczenia warto wybierać takie, które nie wymagają wiercenia.", "Yes. A renter can check doors and windows and report faults to the landlord. Choose extra security that does not require drilling.") },
    ],
    sources: [SRC.policeDoors, SRC.policeWindows, SRC.psni],
  },
  "ultimate-survival-kit-checklist-2026": {
    sections: [
      {
        id: "water-and-food",
        title: t("Woda i żywność na pierwsze dni", "Water and food for the first days"),
        paragraphs: [
          t("Ready.gov zaleca przygotowanie zapasu wody i żywności na kilka dni. CDC podaje jako punkt odniesienia co najmniej galon (około 3,8 litra) wody na osobę dziennie na picie i higienę. Dobierz ilość do liczby domowników, zwierząt i warunków.", "Ready.gov recommends preparing several days of water and food. The CDC gives at least one gallon (about 3.8 litres) of water per person per day for drinking and sanitation as a reference. Adjust the amount for household members, pets and conditions."),
          t("Wybieraj żywność, która nie wymaga gotowania ani lodówki, i pamiętaj o otwieraczu do puszek. Filtr do wody traktuj jako uzupełnienie zapasu, a nie jego zamiennik.", "Choose food that needs no cooking or refrigeration, and remember a can opener. Treat a water filter as a supplement to stored water, not a replacement."),
        ],
        productId: "water-filtration-straw",
      },
      {
        id: "documents-and-review",
        title: t("Dokumenty, leki i przegląd zestawu", "Documents, medicines and kit review"),
        paragraphs: [
          t("Do zestawu dodaj kopie ważnych dokumentów, listę kontaktów, leki przyjmowane na stałe i podstawową apteczkę. Jeśli w domu są dzieci, seniorzy lub zwierzęta, uwzględnij ich potrzeby.", "Add copies of important documents, a contact list, regular medicines and a basic first aid kit. If there are children, older adults or pets at home, include their needs."),
          t("Raz lub dwa razy w roku sprawdź daty ważności żywności, wody, baterii i leków. Zestaw trzymaj w miejscu znanym wszystkim domownikom.", "Once or twice a year, check expiry dates of food, water, batteries and medicines. Keep the kit where everyone in the household knows to find it."),
        ],
        productId: "first-aid-kit",
      },
    ],
    faq: [
      { q: t("Na ile dni przygotować zestaw awaryjny?", "How many days should an emergency kit cover?"), a: t("Często przyjmuje się minimum 72 godziny, czyli trzy doby. Przy dłuższych awariach lub utrudnionym dostępie pomocy zapas powinien być większy.", "A common minimum is 72 hours, or three days. For longer outages or when help may be delayed, supplies should last longer.") },
      { q: t("Czy zestaw ewakuacyjny i zestaw w domu to to samo?", "Are an evacuation bag and a home kit the same?"), a: t("Nie. Zestaw w domu może być większy, a torba ewakuacyjna powinna być lekka i gotowa do szybkiego zabrania.", "No. A home kit can be larger, while an evacuation bag should be light and ready to grab quickly.") },
    ],
    sources: [SRC.ready, SRC.water, SRC.rcb],
  },
  "digital-privacy-cyber-shield-guide": {
    sections: [
      {
        id: "passwords-and-updates",
        title: t("Hasła, aktualizacje i kopie zapasowe", "Passwords, updates and backups"),
        paragraphs: [
          t("Zanim kupisz sprzęt, zadbaj o podstawy: unikalne hasło do każdego ważnego konta, najlepiej zapisane w menedżerze haseł, oraz regularne aktualizacje systemu i aplikacji. CERT Polska opisuje zasady tworzenia bezpiecznych haseł.", "Before buying hardware, cover the basics: a unique password for every important account, ideally stored in a password manager, and regular system and app updates. CERT Polska describes how to create secure passwords."),
          t("Klucz sprzętowy lub passkey warto dodać najpierw do poczty e-mail, bo przez nią często odzyskuje się dostęp do innych kont. Zapisz kody odzyskiwania i przechowuj je w bezpiecznym miejscu.", "Add a hardware key or passkey to your email first, because email is often used to recover other accounts. Save recovery codes and keep them somewhere safe."),
        ],
        productId: "hardware-security-key",
      },
      {
        id: "travel-privacy",
        title: t("Prywatność w podróży i w miejscach publicznych", "Privacy while travelling and in public"),
        paragraphs: [
          t("W podróży korzystaj z zaufanych sieci lub transmisji komórkowej, a przy publicznych sieciach Wi-Fi zwracaj uwagę na ostrzeżenia przeglądarki. FTC opisuje ryzyka związane z publicznym Wi-Fi.", "When travelling, use trusted networks or mobile data, and pay attention to browser warnings on public Wi-Fi. The FTC describes the risks of public Wi-Fi."),
          t("Filtr prywatyzujący ogranicza podglądanie ekranu z boku, a etui RFID porządkuje dokumenty. Żadne z tych rozwiązań nie zastępuje blokady ekranu i aktualizacji.", "A privacy screen limits side viewing, and an RFID holder keeps documents organised. Neither replaces a screen lock and updates."),
        ],
        productId: "privacy-screen",
      },
    ],
    faq: [
      { q: t("Czy torba Faradaya chroni dane w telefonie?", "Does a Faraday bag protect data on a phone?"), a: t("Nie. Torba Faradaya odcina urządzenie od sygnałów radiowych, ale nie szyfruje danych ani nie zastępuje blokady ekranu.", "No. A Faraday bag cuts a device off from radio signals, but it does not encrypt data or replace a screen lock.") },
      { q: t("Czy klucz sprzętowy jest lepszy od kodów SMS?", "Is a hardware key better than SMS codes?"), a: t("Klucze sprzętowe i passkeys są odporne na phishing, ponieważ weryfikują stronę logowania. Kody SMS można przechwycić lub wyłudzić.", "Hardware keys and passkeys are phishing-resistant because they verify the login site. SMS codes can be intercepted or phished.") },
    ],
    sources: [SRC.nistMfa, SRC.cisaMfa, SRC.passwords, SRC.wifi],
  },
  "edc-essentials-solo-travelers": {
    sections: [
      {
        id: "plan-and-contacts",
        title: t("Plan, kontakty i ładowanie telefonu", "Plan, contacts and phone charging"),
        paragraphs: [
          t("Najważniejszym elementem wyposażenia w podróży jest naładowany telefon z zapisanymi numerami alarmowymi i kontaktami do bliskich. Zabierz powerbank i kabel.", "The most important travel item is a charged phone with emergency numbers and contacts saved. Bring a power bank and cable."),
          t("Poinformuj bliską osobę o planie podróży i miejscu noclegu. Ustal, kiedy się odezwiesz.", "Tell someone you trust about your travel plans and where you are staying. Agree on when you will check in."),
        ],
      },
      {
        id: "legal-and-practical",
        title: t("Przepisy i praktyczne ograniczenia", "Rules and practical limits"),
        paragraphs: [
          t("Zasady dotyczące przewozu narzędzi i środków ochrony osobistej różnią się między krajami i przewoźnikami. Przed lotem sprawdź aktualne przepisy.", "Rules on carrying tools and personal protection items differ between countries and carriers. Check current rules before flying."),
          t("Alarm osobisty ma zwrócić uwagę otoczenia. Nie zastępuje unikania zagrożeń, planowania trasy i wezwania pomocy pod numerem 112.", "A personal alarm is meant to draw attention. It does not replace avoiding danger, planning your route and calling 112 for help."),
        ],
        productId: "personal-safety-alarm",
      },
    ],
    faq: [
      { q: t("Co warto mieć przy sobie w samotnej podróży?", "What should I carry when travelling solo?"), a: t("Naładowany telefon, powerbank, dokumenty, małą latarkę i ewentualnie alarm osobisty. Ważny jest też plan kontaktu z bliskimi.", "A charged phone, power bank, documents, a small flashlight and possibly a personal alarm. A plan for staying in touch with others also matters.") },
      { q: t("Czy alarm osobisty można przewozić w samolocie?", "Can I take a personal alarm on a plane?"), a: t("Zależy to od przepisów i zasad przewoźnika. Sprawdź je przed podróżą.", "It depends on regulations and airline rules. Check them before travelling.") },
    ],
    sources: [SRC.lodging, SRC.hotelFire, SRC.evacuation],
  },
  "secure-your-smart-home-guide": {
    sections: [
      {
        id: "router-and-accounts",
        title: t("Router, konta i aktualizacje", "Router, accounts and updates"),
        paragraphs: [
          t("Bezpieczeństwo smart domu zaczyna się od routera i kont. Zmień domyślne hasła, używaj silnego hasła do Wi-Fi i włącz uwierzytelnianie dwuskładnikowe tam, gdzie jest dostępne. FTC i NIST opisują podstawowe kroki zabezpieczania urządzeń podłączonych do internetu.", "Smart home security starts with the router and accounts. Change default passwords, use a strong Wi-Fi password and enable two-factor authentication where available. The FTC and NIST describe basic steps for securing internet-connected devices."),
          t("Włącz automatyczne aktualizacje urządzeń, a jeśli producent przestał je wspierać, rozważ wymianę.", "Turn on automatic device updates, and consider replacing devices the manufacturer no longer supports."),
        ],
      },
      {
        id: "cameras-and-privacy",
        title: t("Kamery i prywatność domowników", "Cameras and household privacy"),
        paragraphs: [
          t("Ustaw kamery tak, aby obejmowały wejścia, a nie miejsca, w których domownicy oczekują prywatności. Regularnie sprawdzaj, kto ma dostęp do nagrań i aplikacji.", "Point cameras at entrances, not at places where household members expect privacy. Regularly review who has access to recordings and apps."),
          t("Zaślepka na kamerę laptopa to proste fizyczne zabezpieczenie, ale nie chroni mikrofonu.", "A laptop webcam cover is a simple physical safeguard, but it does not protect the microphone."),
        ],
        productId: "webcam-covers",
      },
    ],
    faq: [
      { q: t("Jak zabezpieczyć kamerę smart przed przejęciem?", "How do I protect a smart camera from being taken over?"), a: t("Zmień domyślne hasło, włącz uwierzytelnianie dwuskładnikowe, aktualizuj oprogramowanie i usuń dostęp osobom, które go nie potrzebują.", "Change the default password, enable two-factor authentication, update firmware and remove access for people who do not need it.") },
      { q: t("Czy warto wydzielić osobną sieć dla urządzeń smart?", "Should smart devices use a separate network?"), a: t("Osobna sieć dla gości lub urządzeń IoT może ograniczyć skutki przejęcia jednego urządzenia. Sprawdź, czy Twój router obsługuje taką funkcję.", "A separate guest or IoT network can limit the impact if one device is compromised. Check whether your router supports it.") },
    ],
    sources: [SRC.ftcIot, SRC.ftcCameras, SRC.nistSmart],
  },
  "best-home-security-upgrades-for-renters": {
    sections: [
      {
        id: "talk-to-landlord",
        title: t("Ustalenia z właścicielem mieszkania", "Agreements with the landlord"),
        paragraphs: [
          t("Przed montażem zamków, kamer czy czujników wymagających wiercenia zapytaj właściciela o zgodę. Rozwiązania bezinwazyjne, takie jak alarmy na taśmę, kliny pod drzwi czy lampy na baterie, zwykle łatwiej zabrać przy wyprowadzce.", "Before installing locks, cameras or sensors that need drilling, ask the landlord for permission. Non-invasive options such as adhesive alarms, door wedges or battery lights are usually easier to take with you when you move out."),
        ],
      },
      {
        id: "renter-checklist",
        title: t("Lista kontrolna dla najemcy", "Renter checklist"),
        paragraphs: [
          t("Sprawdź, czy drzwi i okna zamykają się prawidłowo, a usterki zgłoś właścicielowi. Dowiedz się, kto ma klucze do mieszkania.", "Check that doors and windows close properly and report faults to the landlord. Find out who has keys to the apartment."),
        ],
        bullets: [
          t("Alarm na drzwi lub okno bez wiercenia", "Drill-free door or window alarm"),
          t("Klin lub blokada drzwi od wewnątrz", "Door wedge or interior door bar"),
          t("Oświetlenie z czujnikiem ruchu przy wejściu", "Motion-sensor lighting at the entrance"),
          t("Sprawne zamki i zgłoszone usterki", "Working locks and reported faults"),
        ],
        productId: "window-alarm-kit",
      },
    ],
    faq: [
      { q: t("Jakie zabezpieczenia są najlepsze dla najemcy?", "Which security upgrades are best for renters?"), a: t("Takie, które nie wymagają trwałych zmian: alarmy na okna i drzwi montowane na taśmę, kliny pod drzwi i lampy z czujnikiem ruchu na baterie lub panel solarny.", "Those that need no permanent changes: adhesive window and door alarms, door wedges and battery or solar motion lights.") },
      { q: t("Czy mogę wymienić zamek w wynajmowanym mieszkaniu?", "Can I change the lock in a rented apartment?"), a: t("Zwykle wymaga to zgody właściciela. Zapytaj przed jakąkolwiek zmianą.", "It usually requires the landlord's consent. Ask before making any change.") },
    ],
    sources: [SRC.policeDoors, SRC.policeWindows, SRC.psni],
  },
  "best-window-alarm-kit-for-apartments": {
    sections: [
      {
        id: "where-to-place",
        title: t("Gdzie zamontować alarmy na okna", "Where to place window alarms"),
        paragraphs: [
          t("Zacznij od okien najłatwiej dostępnych z zewnątrz: na parterze, przy balkonach i tarasach. Alarm można zamontować także na drzwiach balkonowych.", "Start with the windows easiest to reach from outside: ground floor, balconies and terraces. An alarm can also be fitted to balcony doors."),
          t("Po montażu przetestuj alarm, otwierając okno, i sprawdź, czy domownicy słyszą sygnał.", "After fitting, test the alarm by opening the window and check that people in the home can hear it."),
        ],
        productId: "window-alarm-kit",
      },
      {
        id: "limits",
        title: t("Ograniczenia alarmów na okna", "Limits of window alarms"),
        paragraphs: [
          t("Alarm na okno ostrzega dźwiękiem, ale nie blokuje otwarcia. Najlepiej łączyć go ze sprawnymi zamkami, oświetleniem i dobrymi nawykami, np. zamykaniem okien przed wyjściem.", "A window alarm warns with sound but does not block opening. Combine it with working locks, lighting and good habits such as closing windows before leaving."),
          t("Pamiętaj o wymianie baterii i o tym, że alarm nie może utrudniać ewakuacji.", "Remember to replace batteries, and make sure the alarm does not hinder escape."),
        ],
      },
    ],
    faq: [
      { q: t("Czy alarm na okno wymaga wiercenia?", "Does a window alarm need drilling?"), a: t("Wiele modeli montuje się na taśmę lub klej, więc nadają się do mieszkań wynajmowanych.", "Many models attach with tape or adhesive, so they suit rented apartments.") },
      { q: t("Czy alarm na okno zastąpi zabezpieczenie drzwi?", "Can a window alarm replace door security?"), a: t("Nie. To jedna z warstw zabezpieczeń. Drzwi i zamki nadal wymagają sprawdzenia.", "No. It is one layer of security. Doors and locks still need checking.") },
    ],
    sources: [SRC.policeWindows, SRC.policeLocks, SRC.psni],
  },
  "how-to-use-a-hidden-camera-detector": {
    sections: [
      {
        id: "visual-check",
        title: t("Najpierw dokładne oględziny pokoju", "Start with a careful look around the room"),
        paragraphs: [
          t("Po wejściu do pokoju rozejrzyj się za nietypowymi przedmiotami skierowanymi w stronę łóżka, łazienki lub przebieralni: czujnikami dymu, ładowarkami, zegarami czy dekoracjami. Zgaś światło i użyj latarki, aby poszukać odblasku obiektywu.", "After entering the room, look for unusual objects pointed at the bed, bathroom or changing area: smoke detectors, chargers, clocks or decorations. Turn off the lights and use a flashlight to look for lens reflections."),
        ],
      },
      {
        id: "detector-modes",
        title: t("Tryby detektora i jego ograniczenia", "Detector modes and their limits"),
        paragraphs: [
          t("Detektory często łączą wyszukiwanie obiektywów z wykrywaniem sygnału radiowego. Tryb RF może reagować także na routery, telefony i inne urządzenia, dlatego traktuj go jako wskazówkę, a nie dowód.", "Detectors often combine lens finding with radio signal detection. RF mode can also react to routers, phones and other devices, so treat it as a hint, not proof."),
          t("Jeśli znajdziesz podejrzane urządzenie, nie dotykaj go, zgłoś to obsłudze obiektu i policji.", "If you find a suspicious device, do not touch it; report it to the property staff and the police."),
        ],
        productId: "hidden-camera-detector",
      },
    ],
    faq: [
      { q: t("Jak wykryć ukrytą kamerę w hotelu?", "How do I find a hidden camera in a hotel?"), a: t("Obejrzyj pokój, poszukaj odblasku obiektywu latarką i użyj detektora w trybie wyszukiwania obiektywów oraz RF. Żadna metoda nie daje pełnej pewności.", "Look around the room, search for lens reflections with a flashlight and use the detector in lens-finding and RF modes. No method gives complete certainty.") },
      { q: t("Co zrobić, gdy znajdę ukrytą kamerę?", "What should I do if I find a hidden camera?"), a: t("Nie dotykaj urządzenia, zabezpiecz dowody zdjęciem, zgłoś sprawę obsłudze i policji.", "Do not touch the device, photograph it as evidence, and report it to staff and the police.") },
    ],
    sources: [SRC.lodging, SRC.hotelFire, SRC.ftcCameras],
  },
  "portable-power-station-outage-guide": {
    sections: [
      {
        id: "capacity",
        title: t("Jak dobrać pojemność stacji zasilania", "How to choose power station capacity"),
        paragraphs: [
          t("Spisz urządzenia, które chcesz zasilać, i sprawdź ich moc. Im większa pojemność, tym dłużej stacja zasili urządzenia, ale tym jest cięższa i droższa. Do telefonów, lampek i routera zwykle wystarczy mniejsza stacja.", "List the devices you want to power and check their wattage. Larger capacity runs devices longer, but the station is heavier and more expensive. For phones, lights and a router, a smaller station is often enough."),
        ],
        productId: "portable-power-station",
      },
      {
        id: "safety",
        title: t("Bezpieczeństwo podczas awarii prądu", "Safety during a power outage"),
        paragraphs: [
          t("Stacje akumulatorowe można używać w pomieszczeniach. Agregatów spalinowych nigdy nie używaj w domu, garażu ani w pobliżu okien, ponieważ wytwarzają tlenek węgla. CDC przypomina o tym ryzyku w poradach na czas awarii prądu.", "Battery stations can be used indoors. Never use fuel-powered generators inside a home or garage or near windows, because they produce carbon monoxide. The CDC highlights this risk in its power outage advice."),
          t("Naładuj stację przed sezonem burz i okresowo sprawdzaj poziom naładowania.", "Charge the station before storm season and check its charge level periodically."),
        ],
      },
    ],
    faq: [
      { q: t("Czy stacja zasilania może zasilać lodówkę?", "Can a power station run a refrigerator?"), a: t("To zależy od mocy lodówki i pojemności stacji. Sprawdź parametry obu urządzeń w specyfikacji producentów.", "It depends on the refrigerator's power draw and the station's capacity. Check both manufacturers' specifications.") },
      { q: t("Czym stacja zasilania różni się od agregatu?", "How is a power station different from a generator?"), a: t("Stacja zasilania korzysta z akumulatora, działa cicho i nie emituje spalin. Agregat spalinowy wymaga paliwa i może pracować tylko na zewnątrz.", "A power station uses a battery, runs quietly and produces no exhaust. A fuel generator needs fuel and must only run outdoors.") },
    ],
    sources: [SRC.outage, SRC.powerSources, SRC.ready],
  },
  "rfid-passport-wallet-travel-checklist": {
    sections: [
      {
        id: "documents-checklist",
        title: t("Lista dokumentów przed wyjazdem", "Document checklist before departure"),
        paragraphs: [
          t("Sprawdź ważność paszportu lub dowodu osobistego i wymagania kraju docelowego. Zrób kopie dokumentów i przechowuj je oddzielnie od oryginałów.", "Check the validity of your passport or ID card and the destination country's requirements. Make copies of documents and keep them separate from the originals."),
        ],
        bullets: [
          t("Paszport lub dowód osobisty", "Passport or ID card"),
          t("Karty pokładowe i rezerwacje", "Boarding passes and bookings"),
          t("Karty płatnicze, w tym zapasowa", "Payment cards, including a backup"),
          t("Ubezpieczenie i kontakty alarmowe", "Insurance and emergency contacts"),
        ],
        productId: "rfid-passport-wallet",
      },
      {
        id: "rfid-reality",
        title: t("Co daje ochrona RFID", "What RFID protection does"),
        paragraphs: [
          t("Etui RFID utrudnia odczyt kart i dokumentów z chipem zbliżeniowym przez osoby postronne. To dodatkowa warstwa, która nie chroni przed kradzieżą całej torby ani przed oszustwami internetowymi.", "An RFID holder makes it harder for strangers to read contactless cards and documents. It is an extra layer that does not protect against theft of the whole bag or online fraud."),
        ],
        productId: "rfid-wallet",
      },
    ],
    faq: [
      { q: t("Czy portfel RFID jest potrzebny w podróży?", "Do I need an RFID wallet when travelling?"), a: t("To dodatkowa ochrona i wygodny sposób na uporządkowanie dokumentów. Najważniejsze jest pilnowanie rzeczy w tłumie.", "It is extra protection and a convenient way to organise documents. The most important thing is keeping an eye on your belongings in crowds.") },
      { q: t("Gdzie trzymać zapasową kartę?", "Where should I keep a backup card?"), a: t("Oddzielnie od głównego portfela, np. w innym bagażu.", "Separately from your main wallet, for example in different luggage.") },
    ],
    sources: [SRC.lodging, SRC.wifi, SRC.passwords],
  },
};
