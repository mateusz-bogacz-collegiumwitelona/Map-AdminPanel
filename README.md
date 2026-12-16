# MAP

## Technologie i narzędzia

Projekt wykorzystuje nowoczesny ekosystem frontendowy, nastawiony na wydajność, bezpieczeństwo typów i świetne Developer
Experience (DX):

- **React & React Router** – Główne biblioteki do budowy interfejsu i zarządzania routingiem (wsparcie dla SSR i Data
  Loadingu)
- **Vite** – Błyskawiczne narzędzie budujące (Bundler) i serwer deweloperski z Hot Module Replacement (HMR)
- **TypeScript** – Statyczne typowanie zapewniające bezpieczeństwo kodu
- **Tailwind CSS v4** – Utility-first CSS framework do szybkiego stylowania aplikacji
- **Shadcn UI & Radix UI** – Dostępne, bezgłowe (headless) i w pełni modyfikowalne komponenty interfejsu użytkownika
- **TanStack Query & TanStack Table** – Zarządzanie stanem serwerowym i cache'owaniem zapytań oraz budowa zaawansowanych tabel
- **Axios** – Klient HTTP do komunikacji z API backendu
- **Lucide React** – Nowoczesna biblioteka ikon
- **ESLint** – Linter analizujący kod pod kątem potencjalnych błędów, antywzorców i zgodności z regułami projektu
- **Prettier** – Automatyczny formater dbający o absolutną spójność wizualną bazy kodowej

## Wymagania wstępne

Aby uruchomić projekt lokalnie, upewnij się, że masz zainstalowane:

- [Node.js](https://nodejs.org/) (zalecana wersja LTS, np. v20 lub v22)
- Menedżer pakietów `npm` (zainstalowany domyślnie z Node.js)

## Uruchomienie projektu lokalnie

1. **Instalacja zależności**
   Pobierz wszystkie wymagane pakiety definiowane w `package.json`:

```bash
  npm install
```

2. **Konfiguracja zmiennych środowiskowych**
   Skopiuj zawartość pliku `.env.example` i stwórz nowy plik `.env`. Upewnij się, że adres API jest poprawny (domyślnie
   wskazuje na port 8080, gdzie powinien działać lokalny backend):

```bash
  cp .env.example .env
```

Twój plik `.env` powinien zawierać m.in.: `VITE_API_BASE_URL=http://localhost:8080` 3. **Uruchomienie serwera deweloperskiego**
Wystartuj aplikację w trybie deweloperskim (z obsługą HMR):

```bash
npm run dev

```

Aplikacja będzie dostępna w przeglądarce pod adresem: http://localhost:5173

### Przydatne komendy

| Komenda                | Opis                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------ |
| `npm run lint`         | Sprawdzenie kodu przy użyciu ESLint pod kątem błędów i naruszeń reguł stylu.               |
| `npm run lint:fix`     | Automatyczna naprawa prostych błędów i ostrzeżeń wykrytych przez ESLint.                   |
| `npm run format`       | Automatyczne formatowanie stylu i układu kodu we wszystkich plikach za pomocą Prettier.    |
| `npm run format:check` | Weryfikacja, czy wszystkie pliki są sformatowane zgodnie z regułami Prettier.              |
| `npm run typecheck`    | Wygenerowanie typów tras React Router (`typegen`) i sprawdzenie typów TypeScript (`tsc`).  |
| `npm run build`        | Zbudowanie wersji produkcyjnej aplikacji w katalogu `build/`.                              |
| `npm run start`        | Uruchomienie zbudowanej aplikacji produkcyjnej na serwerze (`react-router-serve`).         |
| `npm run fix`          | Zbiorcza naprawa błędów ESLint, formatowanie Prettier oraz sprawdzenie typów TypeScript.   |
| `npm run verify`       | Zbiorcza weryfikacja projektu (ESLint, Prettier oraz sprawdzenie typów bez zmiany plików). |
