# 💘 Will You Be My Valentine? - Ultimate Edition

Strona internetowa stworzona, aby w zabawny i interaktywny sposób zadać to ważne pytanie! W pełni responsywna, z animacjami i dźwiękami.

## ✨ Funkcje
- 📱 Mobile-first design
- 🎮 Interaktywny przycisk "NIE" (ucieka, zmniejsza się, zmienia tekst)
- ❤️ Przycisk "TAK" rośnie z każdą odmową
- 🎉 Efekt konfetti i deszcz serc po sukcesie
- 🔗 Personalizacja imienia w linku

## 🚀 Jak uruchomić (GitHub Pages)
1. Wrzuć zawartość tego folderu na swoje repozytorium GitHub.
2. Wejdź w **Settings** -> **Pages**.
3. W sekcji **Build and deployment** wybierz `main` (lub `master`) branch.
4. Zapisz. Po chwili Twoja strona będzie dostępna pod adresem: `https://twoj-nick.github.io/nazwa-repo/`

## 🎨 Personalizacja

### Zmiana tekstów
Otwórz plik `script.js` i znajdź tablicę `noTexts`:
```javascript
const noTexts = [
    "Na pewno? 🥺",
    "Zastanów się jeszcze raz…",
    // ...
];
```
Możesz tu wpisać własne teksty, które będą się pojawiać po kliknięciu "NIE".

### Zmiana imienia w linku
Wyślij swojej walentynce link z parametrem `?name=Imię`, np.:
`https://twoj-nick.github.io/walentynka/?name=Kasia`
Wtedy po kliknięciu TAK pojawi się komunikat: "Kasia, wiedziałem!!! 💖"

### Muzyka
Dodaj pliki `bg-music.mp3` oraz `success.mp3` do folderu `assets/`, aby włączyć dźwięki.
Domyślnie kod oczekuje plików o tych nazwach w folderze `assets/`.

### Kolory
Otwórz `style.css` i edytuj zmienne CSS na górze pliku:
```css
:root {
    --bg-color: #1a0b2e;
    --accent-color: #ff4d6d;
    --text-color: #fff0f5;
    /* ... */
}
```

## 📂 Struktura plików
- `index.html` - główna struktura strony
- `style.css` - wygląd i animacje
- `script.js` - logika interakcji
- `assets/` - obrazki i dźwięki

---
Powodzenia! 💘
