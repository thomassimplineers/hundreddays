# 100 armhävningar varje dag 2026

## MVP – Teknisk plan & byggspecifikation (Firebase)

## 1. Syfte & mål

Bygga en Firebase-hostad applikation som driver en **365-dagars armhävningsutmaning** under perioden **2026-01-01 → 2026-12-31**.

MVP-målet:

* Skicka dagliga mejl (morgon + ev. kvällspåminnelse)
* One-click check-in via mejl
* Visa progress och streaks i en webb-dashboard
* Vara stabil, säker och redo för skarp drift

---

## 2. Scope – MVP

### Ingår

* Firebase Auth (email eller Google)
* Firestore-datamodell
* Cloud Functions (scheduled + HTTPS)
* Morgonmejl + kvällspåminnelse
* Token-baserad check-in via mejllänk
* Dashboard:

  * egen progress
  * adminvy (alla användare)
* Streak-beräkning
* Grundläggande loggning

### Ingår inte (senare versioner)

* Mobilapp
* Sociala funktioner
* Push-notiser
* Exporter / avancerad visualisering

---

## 3. Teknisk stack (beslutade val)

### Plattform

* Firebase (Google Cloud)

### Frontend

* Firebase Hosting
* React / Next.js (valfritt)
* Minimal UI (dashboard + landningssidor)

### Auth

* Firebase Authentication
* Roller via Custom Claims (`admin=true`)

### Databas

* Cloud Firestore

### Backend

* Cloud Functions for Firebase (Gen 2)
* Cloud Scheduler (via Firebase scheduled functions)

### E-post

* SendGrid API
* API-nyckel lagrad i Secret Manager

### Tidszon

* **Europe/Stockholm** (canonical för all datumlogik)

---

## 4. Datamodell (Firestore)

### 4.1 users

`users/{uid}`

```json
{
  "email": "user@example.com",
  "displayName": "Anna Svensson",
  "role": "user",
  "createdAt": "timestamp",
  "active": true
}
```

---

### 4.2 dailyCheckins

`dailyCheckins/{uid_YYYYMMDD}`

```json
{
  "uid": "abc123",
  "date": "2026-01-01",
  "reps": 100,
  "timestamp": "timestamp",
  "source": "email"
}
```

---

### 4.3 userStats (pre-aggregates)

`userStats/{uid}`

```json
{
  "totalDays": 42,
  "totalReps": 4200,
  "currentStreak": 10,
  "longestStreak": 14,
  "lastCheckinDate": "2026-02-10",
  "todayDone": true
}
```

---

### 4.4 emailTokens

`emailTokens/{token}`

```json
{
  "uid": "abc123",
  "date": "2026-02-11",
  "expiresAt": "timestamp",
  "usedAt": null
}
```

---

### 4.5 emailLogs

`emailLogs/{id}`

```json
{
  "uid": "abc123",
  "type": "morning | reminder",
  "date": "2026-02-11",
  "status": "sent | failed",
  "timestamp": "timestamp"
}
```

---

## 5. Cloud Functions – översikt

| Funktion             | Typ       | Ansvar                               |
| -------------------- | --------- | ------------------------------------ |
| sendMorningEmails    | Scheduled | Skicka morgonmejl till alla aktiva   |
| sendEveningReminders | Scheduled | Påminnelse till ej klara             |
| checkinFromEmail     | HTTPS     | Validera token + registrera check-in |
| updateUserStats      | Intern    | Uppdatera streak & aggregates        |

---

## 6. Flöden

### 6.1 Morgonutskick (07:00)

1. Scheduled function triggas
2. Hämta alla `users` där `active=true`
3. För varje användare:

   * Skapa token (date + uid, expires 24h)
   * Skicka mejl via SendGrid
   * Logga i `emailLogs`

---

### 6.2 Kvällspåminnelse (19:00)

1. Scheduled function triggas
2. Hämta users där `userStats.todayDone == false`
3. Skicka reminder-mejl
4. Logga utskick

---

### 6.3 Check-in via mejllänk

URL:

```
https://app.domän.se/checkin?t=<token>
```

Flow:

1. HTTPS function tar emot token
2. Validerar:

   * finns token
   * ej använd
   * ej expired
3. Skapar dailyCheckin (idempotent)
4. Uppdaterar userStats
5. Sätter `usedAt`
6. Returnerar success-page

---

## 7. Streak-logik (pseudokod)

```text
if no previous checkin:
  currentStreak = 1
else if date == lastCheckinDate + 1 day:
  currentStreak += 1
else if date == lastCheckinDate:
  do nothing (idempotent)
else:
  currentStreak = 1

longestStreak = max(longestStreak, currentStreak)
```

---

## 8. UI – MVP

### Sidor

* `/checkin` – landningssida (”Bra jobbat!”)
* `/me` – egen progress
* `/dashboard` – admin leaderboard

### Dashboard-vy

Kolumner:

* Namn
* Dagar klara
* Total reps
* Current streak
* Longest streak
* Dagens status

---

## 9. Säkerhet

### Firestore Rules (principer)

* User:

  * läsa sin egen `userStats`
  * skriva endast via Cloud Functions
* Admin:

  * läsa alla `userStats`
* Check-ins:

  * skrivs endast av backend

### Tokens

* Engångsanvändning
* Expiration
* Valideras alltid server-side

---

## 10. Byggsteg – MVP (roadmap)

### Steg 1 – Projektsetup

* Skapa Firebase-projekt
* Init Hosting, Firestore, Functions
* Konfigurera Auth
* Sätt admin custom claim

### Steg 2 – Datamodell & Rules

* Skapa collections
* Implementera Firestore Rules

### Steg 3 – Check-in backend

* HTTPS function `checkinFromEmail`
* Token-validering
* userStats-uppdatering

### Steg 4 – E-postflöden

* Integrera SendGrid
* Scheduled functions

### Steg 5 – Frontend MVP

* Dashboard
* Min sida
* Success-page

### Steg 6 – Test & hårdning

* Dubbelklick
* Missade dagar
* Timezone-test

### Steg 7 – Release

* Deploy prod
* Verifiera cron
* Skicka testmejl

---

## 11. Risker & mitigering

| Risk              | Åtgärd                  |
| ----------------- | ----------------------- |
| Dubbel check-in   | Idempotenta writes      |
| Mail spam         | SendGrid, rate limits   |
| Missade cron-jobs | Logging + alerts        |
| Fel streak        | Pre-aggregates + tester |

---

## 12. Nästa steg efter MVP

* Cloud Tasks för utskick
* Valfri reps-input
* Kalender-vy
* Push-notiser
* Export / API

---

**MVP-princip:** bygg stabilt, minimalt och tråkigt – 365 dagar utan strul.
