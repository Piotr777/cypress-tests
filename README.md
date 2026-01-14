# Cypress E2E Tests — Gherkin + Page Object Model

Projekt zawiera testy end‑to‑end stworzone w Cypress z wykorzystaniem składni **Gherkin (Cucumber)** oraz architektury **Page Object Model (POM)**.  
Repozytorium prezentuje praktyczne podejście do automatyzacji testów, organizacji kodu oraz pisania czytelnych scenariuszy testowych.

---

## 🚀 Technologie i narzędzia
- Cypress
- Cucumber / Gherkin
- Page Object Model (POM)
- JavaScript
- Node.js
- npm

---

## 📁 Struktura projektu

cypress/
e2e/
features/
*.feature              # Scenariusze Gherkin
step_definitions/
*.js                   # Kroki testowe
pages/
*.js                     # Page Object Model
support/
commands.js               # Komendy wspierające
cypress.config.js             # Konfiguracja Cypress + Cucumber
package.json                  # Zależności projektu

## 🧪 Funkcjonalności projektu
- Testy E2E aplikacji webowej
- Scenariusze testowe zapisane w formacie `.feature`
- Kroki testowe zgodne z Gherkinem (Given / When / Then)
- Oddzielona logika testów i selektory (Page Object Model)
- Łatwa możliwość rozbudowy o kolejne moduły i scenariusze


## ▶️ Uruchamianie testów

### 1. Instalacja zależności
```bash
npm install
npx cypress open
