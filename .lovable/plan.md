

# Lovable Credits Tracker App

## Übersicht
Eine elegante, mobile-first App zum manuellen Tracken deiner Lovable Credits mit automatischer Berechnung der täglichen Credits, vollständiger Historie und Monatsarchiv.

---

## 📱 Hauptansichten

### 1. Dashboard (Startseite)
- **Großer Progress-Ring** zeigt prozentuale Nutzung des Monatskontingents
- **Verfügbare Credits** prominent angezeigt (verbleibend / gesamt)
- **Verbrauchte Credits** als sekundäre Anzeige
- **Tage im Monat verbleibend** mit Prognose
- **Quick-Actions**: Schnell Credits hinzufügen oder abziehen
- **Warnung** bei 80%+ Nutzung (konfigurierbar)

### 2. Credit-Eintrag hinzufügen
- Eingabefeld für Anzahl der Credits
- Toggle: Verbraucht (+) oder Korrektur (-)
- Optionales Notizfeld
- Datum wird automatisch gesetzt (mit Möglichkeit zur Anpassung)
- Animierte Bestätigung nach Eintrag

### 3. Historie-Ansicht
- Chronologische Liste aller Einträge
- Filter nach:
  - Zeitraum (diese Woche, dieser Monat, etc.)
  - Typ (Verbrauch / Korrektur)
- Suchfunktion für Notizen
- Möglichkeit, Einträge zu bearbeiten oder zu löschen
- Gruppierung nach Datum

### 4. Monatsarchiv
- Übersicht aller vergangenen Monate als Karten
- Pro Monat: Gesamtverbrauch, Effizienz-Score
- Tap zum Aufklappen zeigt Details des Monats
- Vergleich zwischen Monaten möglich

### 5. Einstellungen
- **Monatliches Kontingent** konfigurieren
- **Tägliche Credits** festlegen
- **Warn-Schwelle** anpassen (Standard: 80%)
- **Theme**: System / Hell / Dunkel
- **Daten exportieren/importieren** (JSON)
- **Alle Daten löschen**

---

## ✨ Animationen & Micro-Interactions

- **Progress-Ring**: Fließende Animation beim Laden und bei Änderungen
- **Credit-Eintrag**: Slide-in Animation mit Erfolgs-Feedback
- **Zahlenänderungen**: Animierte Counter (Counting up/down)
- **Listenelemente**: Staggered fade-in beim Laden
- **Monatswechsel**: Sanfte Übergangsanimation
- **Warnungen**: Pulsierende Attention-Animation

---

## 🎨 Design

- **Mobile-First** mit optimierter Touch-Bedienung
- **Responsive** für Tablet und Desktop
- **Light & Dark Mode** mit automatischer System-Erkennung
- **Moderne UI** mit klaren Kontrasten und gut lesbaren Schriften
- **Intuitive Icons** (Lucide Icons)
- **Bottom Navigation** für schnellen Zugriff auf Hauptbereiche

---

## 🔧 Technische Umsetzung

- **LocalStorage** für persistente Datenspeicherung
- **Automatische Berechnung** der verfügbaren Credits basierend auf:
  - Monatskontingent
  - Tägliche Credits × vergangene Tage im aktuellen Monat
  - Minus verbrauchte Credits
- **Automatischer Monatsreset** mit Archivierung des Vormonats
- **Echtzeit-Updates** aller Anzeigen

