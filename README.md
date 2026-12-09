# Sriveda Boys Hostel

A full-stack website for a boys' hostel with 2 to 6 sharing rooms. Visitors can browse rooms with live bed availability, send a booking enquiry and track its status. The hostel owner manages everything from an admin panel.

- **Backend:** Spring Boot 3, Java 21, Spring Data JPA, MySQL 8
- **Frontend:** React 18, Vite, Tailwind CSS 4, React Router 6, Axios

## Features

**Website (public)**
- Home page with room types, live bed availability, facilities, gallery and a map
- Rooms list with sharing filter (2 to 6 sharing) and room detail pages
- Facilities, Gallery, About, Contact (with FAQ) and Privacy Policy pages
- Booking enquiry form with a reference number
- Track an enquiry using the reference number and mobile number
- Cookie consent banner with optional preference cookies

**Admin panel**
- Dashboard with occupancy and monthly enquiry statistics
- Manage rooms (add, edit, delete, upload room image)
- Manage enquiries and bookings (accept, reject, confirm with room allotment, cancel)
- Manage facilities and gallery photos
- Edit hostel details (name, address, contact number, rent information)

## Project structure

```
sriveda-hostel/
├── backend/                     Spring Boot API
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/sriveda/hostel/
│       │   ├── config/          CORS, rate limiting, demo data seeder
│       │   ├── controller/      REST controllers
│       │   ├── dto/             Request / response objects
│       │   ├── entity/          JPA entities
│       │   ├── exception/       Global error handling
│       │   ├── mapper/          Entity <-> DTO mappers
│       │   ├── repository/      Spring Data repositories
│       │   └── service/         Business logic
│       └── resources/application.properties
└── frontend/                    React app
    └── src/
        ├── App.jsx              Routes
        ├── api.js               Axios helpers
        ├── components/          Shared components (ui, RoomCard, FacilityGrid, LocationMap, CookieBanner)
        ├── customer/
        │   ├── Layout.jsx
        │   └── pages/           Home, About, Rooms, RoomDetails, Facilities,
        │                        Gallery, Enquiry, Track, Contact, Privacy
        └── admin/
            ├── AdminLayout.jsx
            ├── components/      AdminUi, RoomForm, BookingDetails, SettingsForm
            └── pages/           Dashboard, Rooms, Bookings, Facilities, Gallery, Settings
```

## Prerequisites

- JDK 21
- Maven 3.9 or newer
- MySQL 8 running on port 3306
- Node.js 18 or newer and npm

Check your versions:

```bash
java -version
mvn -version
node -v
```

## Running the project

### 1. Backend

The database `sriveda_hostel` is created automatically on first run, and demo data is added to empty tables.

The database login is read from environment variables, so no password is stored in the code:

| Variable | Default | Meaning |
|---|---|---|
| `DB_USERNAME` | `root` | MySQL user |
| `DB_PASSWORD` | `changeme` | MySQL password |

**Windows (PowerShell)**
```powershell
cd backend
$env:DB_PASSWORD="your-mysql-password"
mvn spring-boot:run
```

**Mac / Linux**
```bash
cd backend
DB_PASSWORD=your-mysql-password mvn spring-boot:run
```

The API starts at http://localhost:8080. Quick check:

```bash
curl http://localhost:8080/api/rooms/availability
```

To turn off demo data, set `app.seed.enabled=false` in `backend/src/main/resources/application.properties`.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend finds the backend through `VITE_API_URL` in `frontend/.env` (default `http://localhost:8080`).

### 3. Open the app

| Page | URL |
|---|---|
| Website | http://localhost:3000 |
| Admin panel | http://localhost:3000/admin |

The admin panel is not linked anywhere on the website. Open it by typing `/admin` in the address bar.

## API overview

All responses use the format `{ success, message, data, timestamp }`.

| Area | Endpoint | Access |
|---|---|---|
| Rooms | `GET /api/rooms?sharing=3&status=AVAILABLE` | public |
| | `GET /api/rooms/availability` | public |
| | `GET /api/rooms/{id}` | public |
| | `POST /api/rooms`, `PUT /api/rooms/{id}`, `DELETE /api/rooms/{id}` | admin |
| | `POST /api/rooms/{id}/image` (multipart `file`) | admin |
| Bookings | `POST /api/bookings/enquiry` | public |
| | `GET /api/bookings/track?reference=...&mobile=...` | public |
| | `GET /api/bookings`, `GET /api/bookings/{id}` | admin |
| | `PUT /api/bookings/{id}/status` | admin |
| Dashboard | `GET /api/admin/dashboard` | admin |
| Facilities | `GET /api/facilities` (public); `POST`, `PUT`, `DELETE` (admin) | |
| Gallery | `GET /api/gallery` (public); `POST`, `DELETE /{id}` (admin) | |
| Hostel | `GET /api/hostel` (public); `PUT /api/hostel` (admin) | |

Uploaded images are served from `/uploads/<file>`. Accepted types are JPG, PNG and WEBP, up to 5 MB.

## Booking rules

- Statuses: `PENDING`, `ACCEPTED`, `REJECTED`, `CONFIRMED`, `CANCELLED`
- Allowed moves:
  - PENDING → ACCEPTED, REJECTED, CANCELLED
  - ACCEPTED → PENDING, CONFIRMED, REJECTED, CANCELLED
  - REJECTED → PENDING, ACCEPTED
  - CONFIRMED → CANCELLED
- Confirming a booking requires choosing a room. Beds are checked and reserved in one transaction, so two requests cannot overbook a room.
- Cancelling a confirmed booking frees the beds.
- Enquiries can be sent even when a room type is full. Beds are reserved only when the booking is confirmed.

## Configuration

Main settings are in `backend/src/main/resources/application.properties`:

| Property | Purpose |
|---|---|
| `server.port` | Backend port (default 8080) |
| `spring.datasource.*` | MySQL connection |
| `app.cors.allowed-origins` | Frontend origins allowed to call the API |
| `app.upload.dir` | Folder for uploaded images |
| `app.rate-limit.enabled` | Per-IP rate limiting (enquiry 10 per 10 min, track 10 per min, writes 60 per min, reads 200 per min) |
| `app.seed.enabled` | Add demo data to empty tables |

## Security note

There is intentionally **no login** on the admin panel or the admin API endpoints. Anyone who can reach the server can open `/admin` and change data. Use this project locally or for demonstrations only.

Before deploying it online, add authentication, for example Spring Security with admin login, or restrict access at the network or reverse-proxy level.

## Troubleshooting

| Problem | Fix |
|---|---|
| `Access denied for user 'root'` | `DB_PASSWORD` is not set in the terminal running `mvn`, or it does not match your MySQL password |
| `Communications link failure` | MySQL is not running |
| `Port 8080 already in use` | Stop the other program or change `server.port` |
| `invalid target release: 21` | Maven is using an older Java; make `java -version` and `mvn -version` show 21 |
| Website shows "Cannot reach the server" | Backend is not running, or the frontend is not on port 3000 or 5173 |

## Repository

https://github.com/AlokM74/Sriveda_Boys_Hostel
