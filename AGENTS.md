# FriendsMove entwickeln und prüfen

Dieses Projekt liegt in `RahalNaw/Friendsmove`. Der Produktionszweig ist `main`. Änderungen in einem Arbeitszweig beginnen. Vor dem Arbeiten `git status --short --branch` und `git rev-parse HEAD` prüfen. Bei einer Fortsetzung zuerst den letzten Commit und vorhandene Deployment-Ergebnisse prüfen.

## Aus einem frischen Checkout starten

Am 1. Dezember 2026 geprüft mit Node.js 24.22.3 und npm 11.19.1. Die Abhängigkeiten stehen in `package-lock.json`. Für den geprüften Build und die Kontaktseite wurden keine projektspezifischen Umgebungsvariablen benötigt. Skripte und Einstellungen stehen in `package.json`, `next.config.ts` und `vercel.json`. Neue benötigte Variablen hier mit Namen und Zweck dokumentieren, Zugangsdaten beim jeweiligen Anbieter belassen.

```sh
npm ci --no-audit --no-fund
npm run build
npm run start -- -H 127.0.0.1 -p 3000
```

`http://127.0.0.1:3000/kontakt` öffnen. Im Hauptinhalt unter „Kostenloses Angebot“ auf „Angebot anfragen“ klicken. Erwartet wird der Rechner auf `app.friendsmove.de/web/public/vue-app/lead` mit der Frage „Wo möchten Sie ausziehen?“. Die Adressschritte gehören zum externen Rechner. Den eigenen lokalen Server nach der Prüfung mit Strg+C beenden. Für Änderungen an der Oberfläche während der Entwicklung steht `npm run dev` bereit. Ein separates automatisiertes Testskript ist in `package.json` an diesem Stand nicht definiert.

## Vorschau und Auslieferung

Jeden größeren Auftrag in einzeln prüfbare Teile gliedern. Je Teil im zugehörigen Arbeitsvorgang Ziel, Funktionstest, Git-Commit, Deployment-Link und nächsten offenen Schritt festhalten. Beim Prüfen einer Änderung den Vercel-Status des **konkreten Commits** auf GitHub öffnen. Im Deployment Projekt, Umgebung, Branch und vollständigen Commit vergleichen, dann die unter „Visit“ angegebene URL öffnen. Die URL eines Zweigs kann inzwischen eine neuere Version anzeigen.

Referenz für den am 1. Dezember geprüften Kontaktweg: [GitHub-Commit](https://github.com/RahalNaw/Friendsmove/commit/4edc8032e721eeb85ae3bd48aa57d3963a74f541), [Vercel-Deployment](https://vercel.com/aichoubahk-6834s-projects/friendsmove/6WgCRjaEH3HcN7QW47FUGc7pXLqw), [versionsgebundene URL](https://friendsmove-o8yv1pf7e-aichoubahk-6834s-projects.vercel.app). Diese Version war „Production / Current“ für `friendsmove.de`. Für spätere Änderungen die neue Vorschau aus dem jeweiligen Commit ermitteln.

Geprüfte Vorschau für den Arbeitszweig `docs/arbeitsablauf-build-pruefung` am 1. Dezember 2026: [Commit b1a6868](https://github.com/RahalNaw/Friendsmove/commit/b1a68683e77ab3ce515632080edf8eeac0cc26f3), [Deployment mit Branch und Commit](https://vercel.com/aichoubahk-6834s-projects/friendsmove/FrfHJ4MeRzezqnGezaXuw4U2UaXy) und [Kontaktseite dieser Version](https://friendsmove-lqbijj4xt-aichoubahk-6834s-projects.vercel.app/kontakt). Dort öffnete „Angebot anfragen“ unter „Kostenloses Angebot“ die Adressfrage „Wo möchten Sie ausziehen?“. Diese Links dokumentieren den geprüften Stand. Für einen späteren Commit dessen eigenen Vercel-Status verwenden.

Der Klick auf der veröffentlichten Kontaktseite öffnete den Rechner. Geht es um die Übermittlung einer Anfrage, ist der Nachweis die einmalige, zur Anfrage passende Nummer im Empfängersystem. Bei unterbrochenem Versand erst den vorhandenen Vorgang prüfen. Ein erneuter Test mit Versand braucht einen eigenen Auftrag.

Vor einem freigegebenen Produktionswechsel die bisher aktive Deployment-ID und den Commit festhalten. Für eine Rückkehr den verifizierten vorigen Stand nach Freigabe über Vercel wiederherstellen und den betroffenen Weg auf der Domain prüfen. Eine reine Dokumentationsänderung lässt sich im Arbeitszweig mit `git revert <Dokumentations-Commit>` zurücknehmen.
