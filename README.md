# Formularz z walidacją — Gabriel Pawłowski

Formularz rejestracji z solidną walidacją po stronie klienta, zbudowany w ramach zadania stażowego (StażystApp).

## Funkcje
- Pola: **e-mail**, **hasło**, **powtórz hasło**
- Walidacja: poprawny e-mail, hasło min. 8 znaków, zgodność haseł
- Komunikaty o błędach **pod polami**, aktualizowane **na żywo** (przy zmianie pola)
- Przycisk *Zarejestruj* **zablokowany**, dopóki formularz jest niepoprawny
- Wskaźnik **siły hasła** (słabe / średnie / mocne)
- Po poprawnym submit: ekran „Konto utworzone"

## Stack
Czysty HTML + CSS + JavaScript (bez zależności runtime). Wdrożone na **GitHub Pages**.

## Testy e2e (Playwright)
Pokrywają: stan początkowy (przycisk zablokowany), błędy e-mail/hasło/zgodność, wskaźnik siły, live-walidację oraz udaną rejestrację.

```bash
npm install
npx playwright install chromium
npm run test:e2e
```

## Uruchomienie lokalnie
Otwórz `index.html` w przeglądarce (lub `npm run serve`).
