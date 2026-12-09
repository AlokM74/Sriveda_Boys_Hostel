# Sriveda Boys Hostel - Backend (Spring Boot 3 / Java 21 / MySQL)

## Run
1. Install JDK 21, Maven 3.9+, MySQL 8.
2. Edit `src/main/resources/application.properties` -> `spring.datasource.username/password`.
3. `mvn spring-boot:run` -> API at http://localhost:8080 (database `sriveda_hostel` is auto-created; demo data is
   seeded into empty tables; set `app.seed.enabled=false` to disable).

## Endpoints
All responses use `{ success, message, data, timestamp }`.

| Area | Endpoint | Who |
|---|---|---|
| Rooms | `GET /api/rooms?sharing=3&status=AVAILABLE` | public |
| | `GET /api/rooms/availability[?sharing=3]` (live per-type bed counts) | public |
| | `GET /api/rooms/{id}` | public |
| | `POST /api/rooms`, `PUT /api/rooms/{id}`, `DELETE /api/rooms/{id}` | admin |
| | `POST /api/rooms/{id}/image` (multipart `file`) | admin |
| Bookings | `POST /api/bookings/enquiry` | public |
| | `GET /api/bookings/track?reference=...&mobile=...` | public |
| | `GET /api/bookings?status=PENDING&search=ravi`, `GET /api/bookings/{id}` | admin |
| | `PUT /api/bookings/{id}/status` `{status, roomId?, adminRemarks?}` | admin |
| Dashboard | `GET /api/admin/dashboard` | admin |
| Facilities | `GET /api/facilities` (public); `POST/PUT/DELETE` (admin) | |
| Gallery | `GET /api/gallery` (public); `POST` multipart `file`,`title?` / `DELETE /{id}` (admin) | |
| Hostel | `GET /api/hostel` (public); `PUT /api/hostel` (admin) | |

Uploaded images are served from `/uploads/<file>` (JPG/PNG/WEBP, max 5 MB, type verified by file signature).

## Booking rules
- Statuses: `PENDING`, `ACCEPTED`, `REJECTED`, `CONFIRMED`, `CANCELLED`.
- Allowed moves: PENDING -> ACCEPTED/REJECTED/CANCELLED; ACCEPTED -> PENDING/CONFIRMED/REJECTED/CANCELLED;
  REJECTED -> PENDING/ACCEPTED; CONFIRMED -> CANCELLED.
- Moving to `CONFIRMED` requires `roomId`. The room row is locked, free beds are checked and occupied beds are
  increased in one transaction, so concurrent requests cannot overbook. Cancelling a confirmed booking frees the beds.
- Enquiries can be submitted even when a type is full (customer may join later); beds are only reserved on confirmation.

## Quick smoke test
```bash
curl localhost:8080/api/rooms/availability
curl "localhost:8080/api/rooms?sharing=3"
curl -X POST localhost:8080/api/bookings/enquiry -H "Content-Type: application/json" \
  -d '{"customerName":"Test User","mobileNumber":"9876501234","sharingType":3,"bedsRequired":1,"joiningDate":"2030-01-15"}'
curl "localhost:8080/api/bookings/track?reference=SBH-DEMO-PEND01&mobile=9876543210"
curl localhost:8080/api/admin/dashboard
curl -X PUT localhost:8080/api/bookings/1/status -H "Content-Type: application/json" -d '{"status":"ACCEPTED"}'
```

## Security note
There is intentionally NO authentication. Anyone who can reach the server can call the admin endpoints
(`POST/PUT/DELETE`, `/api/bookings` list, `/api/admin/**`). Use only locally or for controlled demos; production needs
an admin access-control mechanism (e.g. network allow-list, reverse-proxy basic auth, or real authentication).
Rate limits (per IP): enquiry 10 / 10 min, track 10 / min, writes 60 / min, reads 200 / min.
