"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, ExternalLink, FileText, X } from "lucide-react"
import { useState } from "react"

export default function WycenaPage() {
  const [showSpecification, setShowSpecification] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 py-6 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-xl overflow-hidden">
          <CardHeader className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-6 sm:py-10">
            <div className="space-y-2 sm:space-y-3">
              <CardTitle className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Wycena Usług</CardTitle>
              
            </div>
          </CardHeader>

          <CardContent className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
            {/* Informacje ogólne */}
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 pb-4 sm:pb-6 border-b">
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-1">Data wystawienia</p>
                <p className="font-semibold text-sm sm:text-base">{new Date().toLocaleDateString("pl-PL")}</p>
              </div>
              <div>
                
                
              </div>
            </div>

            {/* Zakres usług */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-balance">Zakres Świadczonych Usług</h2>

              <div className="space-y-6">
                <ServiceSection
                  title="1. Stworzenie Strony Internetowej"
                  items={[
                    "Zaprojektowanie i wdrożenie strony internetowej zgodnie z przekazaną specyfikacją",
                    "Implementacja w nowoczesnej technologii Next.js",
                    "Responsywny design dostosowany do wszystkich urządzeń",
                    "Optymalizacja pod kątem wydajności i SEO",
                    "Konfiguracja hostingu i domeny",
                    "Integracja z Google Analytics i Google Search Console",
                  ]}
                  badge="Jednorazowo"
                  link={{
                    url: "https://lxt-seven.vercel.app",
                    text: "Zobacz podgląd strony",
                  }}
                  onSpecificationClick={() => setShowSpecification(true)}
                />

                <ServiceSection
                  title="2. Serwisowanie i Monitoring Strony Internetowej"
                  items={[
                    "Comiesięczny przegląd Google Analytics (ruch, konwersje)",
                    "Analiza Google Search Console (indeksowanie, błędy)",
                    "Regularna aktualizacja treści (np. nowe auta w Auto Handel)",
                    "Aktualizacja bibliotek i zależności (npm update)",
                    "Optymalizacja i usuwanie nieużywanych treści",
                    "Miesięczny SEO audit (keywords, rankings)",
                    "Coroczny redesign (w razie potrzeby)",
                    "Migracja do nowych wersji Next.js",
                  ]}
                  badge="Co miesiąc"
                />

                <ServiceSection
                  title="3. Pozycjonowanie Wizytówki Google My Business"
                  items={[
                    "Pełna optymalizacja profilu Google My Business",
                    "Uzupełnienie wszystkich sekcji profilu",
                    "Dodawanie i optymalizacja zdjęć wysokiej jakości",
                    "Pozyskanie minimum 4 pozytywnych opinii miesięcznie",
                    "Odpowiadanie na wszystkie opinie klientów",
                    "Regularne publikowanie postów na profilu",
                    "Pozyskiwanie linków z zewnętrznych baz i katalogów branżowych",
                    "Zachowanie spójności danych NAP (Name, Address, Phone)",
                    "Monitoring pozycji dla 5 kluczowych fraz",
                    "Cotygodniowy raport z średnią pozycją dla każdej frazy",
                  ]}
                  badge="Co miesiąc"
                />
              </div>
            </div>

            {/* Korzyści */}
            <div className="bg-blue-50 rounded-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-blue-900">Korzyści dla Twojej Firmy</h3>
              <ul className="space-y-2 text-blue-900 text-sm sm:text-base">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 shrink-0" />
                  <span>Kompleksowa obsługa obecności online w jednym miejscu</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 shrink-0" />
                  <span>Nowoczesna strona internetowa zoptymalizowana pod kątem konwersji</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 shrink-0" />
                  <span>Zwiększenie widoczności w wynikach wyszukiwania lokalnego Google</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 shrink-0" />
                  <span>Regularne raporty i pełna transparentność działań</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 shrink-0" />
                  <span>Wzrost liczby zapytań od potencjalnych klientów</span>
                </li>
              </ul>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Wycena</h3>

              <div className="bg-slate-50 rounded-lg p-4 sm:p-6 space-y-4 sm:space-y-6">
                {/* Opłata jednorazowa */}
                <div className="pb-4 border-b">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 uppercase tracking-wide">
                    Opłata Jednorazowa
                  </p>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
                    <div>
                      <p className="font-semibold text-sm sm:text-base md:text-lg">
                        Stworzenie Strony Internetowej + Konfiguracja
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-xl sm:text-2xl font-bold text-blue-600">1 000 zł</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">netto jednorazowo</p>
                    </div>
                  </div>
                </div>

                {/* Opłaty miesięczne */}
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 uppercase tracking-wide">
                    Opłaty Miesięczne (Abonament)
                  </p>

                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
                      <div>
                        <p className="font-semibold text-sm sm:text-base">
                          Pozycjonowanie Wizytówki Google My Business
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-lg sm:text-xl font-bold text-blue-600">1 000 zł</p>
                        <p className="text-xs text-muted-foreground">netto/miesiąc</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
                      <div>
                        <p className="font-semibold text-sm sm:text-base">
                          Serwisowanie i Monitoring Strony Internetowej
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-lg sm:text-xl font-bold text-blue-600">500 zł</p>
                        <p className="text-xs text-muted-foreground">netto/miesiąc</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Podsumowanie */}
                <div className="pt-3 sm:pt-4 border-t space-y-2 sm:space-y-3">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                    <span className="font-semibold text-sm sm:text-base">Abonament miesięczny łącznie</span>
                    <span className="text-lg sm:text-xl md:text-2xl font-bold">1 500 zł netto</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                    <span className="font-semibold text-sm sm:text-base">
                      Opłata początkowa (strona + pierwszy miesiąc)
                    </span>
                    <span className="text-lg sm:text-xl md:text-2xl font-bold">2 500 zł netto</span>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mt-3 sm:mt-4">
                    <p className="text-xs sm:text-sm text-amber-900 font-medium">VAT nie podlega</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Warunki */}
            <div className="text-xs sm:text-sm text-muted-foreground space-y-2 border-t pt-4 sm:pt-6">
              <h4 className="font-semibold text-foreground mb-2 sm:mb-3 text-sm sm:text-base">
                Warunki świadczenia usług:
              </h4>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Pierwsze efekty pozycjonowania widoczne po 2-3 miesiącach regularnych działań</li>
                <li>Rozliczenie abonamentowe - płatność z góry do 5. dnia każdego miesiąca</li>
                <li>Minimalny okres współpracy: 6 miesięcy</li>
                <li>Wypowiedzenie umowy z 30-dniowym okresem wypowiedzenia</li>
                <li>Raporty dostarczane w formie elektronicznej (cotygodniowo dla GMB, comiesięcznie dla strony)</li>
                <li>Opłata za stworzenie strony płatna jednorazowo przed rozpoczęciem prac</li>
              </ul>
            </div>

            {/* Kontakt */}
            <div className="bg-gradient-to-r from-slate-100 to-slate-50 rounded-lg p-4 sm:p-6 mt-6 sm:mt-8">
              <p className="text-center text-xs sm:text-sm text-muted-foreground">
                Wycena ważna przez 14 dni od daty wystawienia
              </p>
              <p className="text-center text-xs sm:text-sm text-muted-foreground mt-2">
                W razie pytań pozostajemy do dyspozycji
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {showSpecification && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4"
          onClick={() => setShowSpecification(false)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 sm:p-6 flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold">Specyfikacja Techniczna Strony</h2>
              </div>
              <button
                onClick={() => setShowSpecification(false)}
                className="hover:bg-white/20 rounded-full p-2 transition-colors"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[calc(90vh-100px)] p-4 sm:p-6 md:p-8">
              <SpecificationContent />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ServiceSection({
  title,
  items,
  badge,
  link,
  onSpecificationClick,
}: {
  title: string
  items: string[]
  badge?: string
  link?: { url: string; text: string }
  onSpecificationClick?: () => void
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
        <h3 className="text-base sm:text-lg font-semibold text-blue-700">{title}</h3>
        {badge && <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded-full">{badge}</span>}
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-2 sm:mb-3">
        {link && (
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-blue-600 hover:text-blue-700 hover:underline"
          >
            <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            {link.text}
          </a>
        )}
        {onSpecificationClick && (
          <button
            onClick={onSpecificationClick}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-blue-600 hover:text-blue-700 hover:underline"
          >
            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Zobacz specyfikację strony
          </button>
        )}
      </div>
      <ul className="space-y-1.5 sm:space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2 sm:gap-3">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-0.5 shrink-0" />
            <span className="text-slate-700 text-sm sm:text-base">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SpecificationContent() {
  return (
    <div className="prose prose-slate max-w-none">
      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6 rounded">
        <h1 className="text-3xl font-bold text-blue-900 mt-0">Specyfikacja Techniczna - LXT Centrum Motoryzacyjne</h1>
      </div>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-200 pb-2">1. Informacje Ogólne</h2>
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mt-4">
          <InfoBox label="Nazwa projektu" value="LXT Centrum Motoryzacyjne - Strona internetowa" />
          <InfoBox label="Technologia" value="Next.js 16 (App Router), React 19.2, TypeScript" />
          <InfoBox label="Środowisko" value="Vercel (deployment platform)" />
          <InfoBox label="Wersja" value="1.0" />
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-200 pb-2">2. Główne Technologie</h2>
        <div className="overflow-x-auto mt-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-300 px-4 py-2 text-left">Technologia</th>
                <th className="border border-slate-300 px-4 py-2 text-left">Wersja</th>
                <th className="border border-slate-300 px-4 py-2 text-left">Zastosowanie</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-300 px-4 py-2 font-semibold">Next.js</td>
                <td className="border border-slate-300 px-4 py-2">16.x</td>
                <td className="border border-slate-300 px-4 py-2">Framework React z SSR/SSG</td>
              </tr>
              <tr>
                <td className="border border-slate-300 px-4 py-2 font-semibold">React</td>
                <td className="border border-slate-300 px-4 py-2">19.2</td>
                <td className="border border-slate-300 px-4 py-2">Biblioteka UI</td>
              </tr>
              <tr>
                <td className="border border-slate-300 px-4 py-2 font-semibold">TypeScript</td>
                <td className="border border-slate-300 px-4 py-2">5.x</td>
                <td className="border border-slate-300 px-4 py-2">Bezpieczne typowanie</td>
              </tr>
              <tr>
                <td className="border border-slate-300 px-4 py-2 font-semibold">Tailwind CSS</td>
                <td className="border border-slate-300 px-4 py-2">v4</td>
                <td className="border border-slate-300 px-4 py-2">Styling</td>
              </tr>
              <tr>
                <td className="border border-slate-300 px-4 py-2 font-semibold">Vercel</td>
                <td className="border border-slate-300 px-4 py-2">-</td>
                <td className="border border-slate-300 px-4 py-2">Hosting i deployment</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-200 pb-2">3. Funkcjonalności Strony</h2>

        <div className="space-y-6 mt-4">
          <PageFeature
            title="Strona Główna (Home Page)"
            features={[
              "Splash screen z animacją: Logo LXT + napis (700ms), następnie 4 kafelki (1300ms)",
              "Dwie wersje kolorystyczne: Switch między wersją kolorową (gradienty) a firmową (navy blue)",
              "4 kafelki nawigacyjne: Warsztat, Car Painting, Wypożyczalnia, Auto Handel",
              "Responsywność: Desktop (grid 2x2), Mobile (vertical scroll)",
              "Footer z social media: Facebook, Instagram, email",
            ]}
            seo="LXT Centrum Motoryzacyjne | Warsztat, Wypożyczalnia, Auto Handel, Car Painting"
          />

          <PageFeature
            title="Warsztat Samochodowy"
            features={[
              "Hero section z CTA (Skontaktuj się, Nasze usługi)",
              "12 usług podzielonych na 2 kategorie (główne i dodatkowe)",
              "Galeria: 4 obrazy warsztatu",
              "Mapa Google Maps: Embedded + link do profilu (Octowa 3a, Białystok)",
              "Modal kontaktowy: Telefon (510 505 031), Email",
              "Social media: Facebook, Instagram",
            ]}
            seo="Warsztat Samochodowy Białystok - LXT | Przeglądy, Diagnostyka, Naprawy"
          />

          <PageFeature
            title="Car Painting"
            features={[
              "Ciemny design: Czarne tło, czerwono-pomarańczowe akcenty",
              "Logo artystyczne: Duże logo LXT CAR PAINTING",
              "Minimalistyczna treść + dane kontaktowe",
              "Modal kontaktowy: Telefon (510 123 444), Instagram",
            ]}
            seo="Car Painting - profesjonalne malowanie aut"
          />

          <PageFeature
            title="Wypożyczalnia Busów"
            features={[
              "Hero section z CTA (Zarezerwuj busa, Zobacz ofertę)",
              "6 pojazdów z cennikiem (Citroen Berlingo, Peugeot Boxer, Mercedes Vito)",
              "Dane techniczne: Moc, Spalanie, Ładowność, Cennik, Kaucja",
              "Sekcja 'O nas': Historia firmy (LUX TRANS od 2015)",
              "Mapa Google Maps + Modal kontaktowy",
            ]}
            seo="Wypożyczalnia Aut Białystok - LXT | Wynajem Aut Dostawczych i Osobowych"
          />

          <PageFeature
            title="Auto Handel"
            features={[
              "6 samochodów z pełnymi danymi technicznymi",
              "System galerii: Nawigacja między zdjęciami (strzałki, thumbnails, licznik)",
              "Modal szczegółów: Dane techniczne, opis, wyposażenie, kontakt",
              "Kliknięcie poza modal zamyka okienko",
            ]}
            seo="Auto Handel Białystok - LXT | Samochody Używane na Sprzedaż"
          />
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-200 pb-2">4. SEO i Analytics</h2>
        <div className="mt-4 space-y-4">
          <FeatureCard
            title="Metadane (Metadata)"
            items={[
              "Dedykowany plik metadata.ts dla każdej podstrony",
              "Tytuł widoczny w zakładce przeglądarki i wynikach Google",
              "Meta opis (160-180 znaków)",
              "Słowa kluczowe (10-15 fraz)",
              "OpenGraph dla social media",
              "Canonical URL",
            ]}
          />
          <FeatureCard
            title="Sitemap.xml"
            items={[
              "Wszystkie 5 stron (home, warsztat, car-painting, wypozyczalnia, auto-handel)",
              "Priorytety (0.8-1.0)",
              "Częstotliwości aktualizacji (weekly/monthly)",
            ]}
          />
          <FeatureCard
            title="Robots.txt"
            items={["Pełne indeksowanie przez wszystkie roboty", "Wskazanie lokalizacji sitemap.xml"]}
          />
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-200 pb-2">5. Design System</h2>
        <div className="grid sm:grid-cols-2 gap-6 mt-4">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <h3 className="font-bold text-lg mb-3">Paleta Firmowa</h3>
            <div className="space-y-2">
              <ColorSwatch color="#1a3a5c" name="Navy Blue" label="Primary" />
              <ColorSwatch color="#c41e3a" name="Red" label="Accent" />
              <ColorSwatch color="#d4af37" name="Gold" label="Gold" />
            </div>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <h3 className="font-bold text-lg mb-3">Typografia</h3>
            <div className="space-y-2">
              <p>
                <span className="font-semibold">Sans:</span> Geist (Google Fonts)
              </p>
              <p>
                <span className="font-semibold">Mono:</span> Geist Mono
              </p>
              <p className="text-sm text-slate-600 mt-3">Rozmiary:</p>
              <ul className="text-sm text-slate-600 list-disc list-inside">
                <li>Headings: 3xl-6xl (48px-72px)</li>
                <li>Body: base-lg (16px-18px)</li>
                <li>Small: sm-xs (12px-14px)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-200 pb-2">6. Responsywność</h2>
        <div className="overflow-x-auto mt-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-300 px-4 py-2 text-left">Urządzenie</th>
                <th className="border border-slate-300 px-4 py-2 text-left">Szerokość</th>
                <th className="border border-slate-300 px-4 py-2 text-left">Breakpoint</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-300 px-4 py-2">Mobile</td>
                <td className="border border-slate-300 px-4 py-2">&lt;768px</td>
                <td className="border border-slate-300 px-4 py-2">Default</td>
              </tr>
              <tr>
                <td className="border border-slate-300 px-4 py-2">Tablet</td>
                <td className="border border-slate-300 px-4 py-2">768px+</td>
                <td className="border border-slate-300 px-4 py-2">md:</td>
              </tr>
              <tr>
                <td className="border border-slate-300 px-4 py-2">Desktop</td>
                <td className="border border-slate-300 px-4 py-2">1024px+</td>
                <td className="border border-slate-300 px-4 py-2">lg:</td>
              </tr>
              <tr>
                <td className="border border-slate-300 px-4 py-2">Large</td>
                <td className="border border-slate-300 px-4 py-2">1280px+</td>
                <td className="border border-slate-300 px-4 py-2">xl:</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-200 pb-2">
          7. Serwisowanie i Aktualizacje
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 mt-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-bold text-lg mb-3 text-blue-900">Zadania Miesięczne</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>Sprawdzenie Google Analytics (ruch, konwersje)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>Przegląd Google Search Console (indeksowanie)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>Aktualizacja treści (nowe auta w Auto Handel)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>Aktualizacja bibliotek (npm update)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>Optymalizacja treści</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <span>SEO audit (keywords, rankings)</span>
              </li>
            </ul>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <h3 className="font-bold text-lg mb-3">Zadania Roczne</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" />
                <span>Redesign (jeśli potrzebny)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" />
                <span>Migracja do nowej wersji Next.js</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-200 pb-2">8. Monitoring</h2>
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mt-4">
          <h3 className="font-bold text-lg mb-3 text-green-900">Zalecane Narzędzia</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="font-semibold text-green-800">Google Analytics 4</p>
              <p className="text-sm text-green-700">Zaawansowane metryki użytkowników</p>
            </div>
            <div>
              <p className="font-semibold text-green-800">Google Search Console</p>
              <p className="text-sm text-green-700">SEO monitoring i indeksowanie</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-50 p-3 rounded border border-slate-200">
      <p className="text-xs text-slate-600 mb-1">{label}</p>
      <p className="font-semibold text-slate-800">{value}</p>
    </div>
  )
}

function PageFeature({ title, features, seo }: { title: string; features: string[]; seo: string }) {
  return (
    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
      <h3 className="font-bold text-lg mb-2 text-blue-700">{title}</h3>
      <ul className="space-y-1.5 mb-3">
        {features.map((feature, index) => (
          <li key={index} className="text-sm flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="bg-blue-100 p-2 rounded text-xs">
        <span className="font-semibold text-blue-800">SEO:</span>
        <span className="text-blue-700 ml-1">{seo}</span>
      </div>
    </div>
  )
}

function FeatureCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
      <h3 className="font-bold mb-2">{title}</h3>
      <ul className="space-y-1">
        {items.map((item, index) => (
          <li key={index} className="text-sm flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ColorSwatch({ color, name, label }: { color: string; name: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded border-2 border-slate-300" style={{ backgroundColor: color }} />
      <div>
        <p className="font-semibold text-sm">{name}</p>
        <p className="text-xs text-slate-600">
          {label} • {color}
        </p>
      </div>
    </div>
  )
}
