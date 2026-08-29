# SmartBin Monitor 🗑️

A real-time IoT smart waste collection management system built as a
Final Year Project at the Federal University of Technology Akure (FUTA).
The system monitors bin fill levels using ESP32 and HC-SR04 ultrasonic
sensors, with a professional web dashboard for administrators, collectors,
and the general public.

🔗 \*\*Live site:(https://smartbin_monitor.vercel.app/)

---

## The Problem

Waste management on university campuses is largely reactive — bins
overflow before anyone notices. Manual monitoring is inefficient,
time-consuming, and leads to poor sanitation. There is no real-time
visibility into which bins need attention.

## The Solution

SmartBin Monitor digitises the entire waste collection workflow:

- **Real-time monitoring** — ESP32 sensors publish fill levels via MQTT
- **Role-based dashboard** — Admin, Collector, and Public views
- **Smart alerts** — automatic notifications when bins reach critical levels
- **Collection tracking** — full disposal history per collector
- **Public visibility** — anyone can check bin status across campus

---

## System Architecture

ESP32 + HC-SR04 Sensor
↓
MQTT (HiveMQ)
↓
React Web Dashboard
├── Admin View
├── Collector View
└── Public View

---

## Hardware Components

- **ESP32** — microcontroller with WiFi capability
- **HC-SR04** — ultrasonic sensor for fill level detection
- **Servo Motor** — automatic lid control
- **Buzzer** — audio alert when bin is full

---

## Features

### Admin Dashboard

- Real-time bin status overview with colour-coded indicators
- Campus deployment map showing all bin locations
- Collector management with disposal history
- Advanced analytics — fill level trends, collection frequency
- Alert management — resolve and track bin alerts

### Collector Dashboard

- View only assigned bins
- Mark bin disposals with confirmation flow
- Personal disposal history and statistics

### Public View

- Live bin status across campus
- Fill level, lid status, proximity and network status
- Distance from user to nearest bin
- No login required — open access

---

## Screenshot

![Admin Dashboard](./screenshot/Admin_Dashboard.png.png)
![Collector Dashboard)](./screenshot/Collector_Dashboard.png)
![Public-View Dashboard)](./screenshot/Public_Dashboard.png)

## Tech Stack

### Frontend

- **React 18** — component-based UI
- **TypeScript** — type-safe JavaScript
- **Tailwind CSS** — utility-first styling
- **Zustand** — global state management
- **React Hook Form + Zod** — form handling and validation
- **React Router v6** — client-side routing
- **Recharts** — data visualisation
- **Vite** — build tool

### IoT & Backend

- **ESP32** — microcontroller (Real-life implementation)
- **HC-SR04** — ultrasonic distance sensor (Real-life implementation)
- **HiveMQ** — MQTT broker for real-time data (Real-life implementation)
- **Firebase** — authentication and real-time database (Real-life implementation)
- **Arduino IDE** — firmware development (Real-life implementation)
- **React Native + Expo** — mobile companion app

---

## Three User Roles

| Role      | Access    | Description                             |
| --------- | --------- | --------------------------------------- |
| Admin     | Full      | All bins, collectors, analytics, alerts |
| Collector | Limited   | Assigned bins, disposal marking         |
| Public    | Read-only | Bin status, no login required           |

---

## Bin Status Thresholds

| Status      | Fill Level | Colour   | Buzzer |
| ----------- | ---------- | -------- | ------ |
| Normal      | 0 — 69%    | 🟢 Green | Off    |
| Almost Full | 70 — 79%   | 🟡 Amber | Off    |
| Full        | 80 — 100%  | 🔴 Red   | Active |

---

## Run Locally

```bash
git clone https://github.com/RichieErnie/smartbin-monitor
cd smartbin-monitor
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Test Accounts

Admin: admin@smartbin.com / admin123
Collector: collector@smartbin.com / collector123
Public: Register a new account

---

## Project Structure

src/
├── components/ # Reusable UI — Sidebar, StatCard, etc
├── pages/
│ ├── admin/ # Dashboard, Bins, Collectors, Alerts, Analytics
│ ├── collector/ # Dashboard, BinDetail, Disposals
│ └── public/ # Public bin status view
├── store/ # Zustand state management
├── types/ # TypeScript interfaces
├── data/ # Mock sensor data
└── utils/ # Helper functions

---

## Deployment

Deployed on **Vercel**. Every push to `main` triggers automatic redeploy.

---

## What's Next

- [ ] Live MQTT connection via HiveMQ WebSocket
- [ ] Firebase Authentication for persistent user accounts
- [ ] Push notifications for full bin alerts
- [ ] Bin assignment management in admin panel
- [ ] Export analytics as PDF report

---

Built with ❤️ in Nigeria by Richard Ogazi · [Porfolio](https://richiernieportfolio.vercel.app/) · [LinkedIn](https://linkedin.com/in/richardogazi) · [GitHub](https://github.com/RichieErnie) 
