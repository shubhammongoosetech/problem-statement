# Hospital Room Reservation API

A NestJS + TypeScript + PostgreSQL backend for hospital room reservation. Built with **Strategy Pattern**, **Factory Pattern**, and **SOLID principles**.

---

## The Problem

A hospital has 3 room types. Each room requires specific resources. A reservation is only possible when both the room AND all its required resources are available.

| Room   | Qty | Requires |
|--------|----:|---------|
| NORMAL | 50  | 1 Flat Bed + 2 Normal Masks |
| OXYGEN | 50  | 2 Oxygen Cylinders + 1 Recliner Bed + 2 Non-Rebreather Masks |
| ICU    | 20  | 1 Ventilator + 1 Recliner Bed + 1 Oxygen Cylinder |

| Resource            | Qty |
|---------------------|----:|
| Flat Beds           |  80 |
| Recliner Beds       | 100 |
| Ventilators         |  16 |
| Oxygen Cylinders    | 110 |
| Normal Masks        | 200 |
| Non-Rebreather Masks| 120 |

**Key insight:** 20 ICU rooms exist, but only 16 can ever be reserved because there are only 16 ventilators.

---

## How It Works

```
Request (roomType: ICU)
         │
         ▼
RoomStrategyFactory.getStrategy(ICU)   ← Factory Pattern
         │
         ▼
IcuRoomStrategy.getRequiredResources() ← Strategy Pattern
  → [Ventilator x1, Recliner Bed x1, Oxygen Cylinder x1]
         │
         ▼
Check room available? AND all resources available?
         │
    ┌────┴────┐
    YES       NO
     │         │
   Consume   Reject
   (atomic    (nothing
 transaction) changes)
     │
  Generate Patient ID (P001, P002...)
  Save Reservation
  Return updated availability
```

---

## Design Patterns

**Strategy Pattern** — Each room type is a separate class with its own resource requirements. Adding a new room type = adding a new class, no other changes needed.

**Factory Pattern** — `RoomStrategyFactory` decides which strategy to use based on the room type. The service never `if/else`'s on room types.

---

## SOLID Principles

| Principle | How |
|-----------|-----|
| **S** — Single Responsibility | Each class does one thing: strategies define requirements, service orchestrates, controller handles HTTP |
| **O** — Open/Closed | Adding a new room type only requires a new strategy class + one line in the factory |
| **L** — Liskov Substitution | All strategies implement `RoomStrategy` and are interchangeable |
| **I** — Interface Segregation | `RoomStrategy` is small and focused |
| **D** — Dependency Inversion | Service depends on `RoomStrategy` interface, not concrete classes |

---

## Project Structure

```
src/
├── common/
│   ├── enums/
│   │   ├── room-type.enum.ts         # NORMAL | OXYGEN | ICU
│   │   └── resource-type.enum.ts     # FLAT_BED | VENTILATOR | ...
│   └── interfaces/
│       └── room-strategy.interface.ts # RoomStrategy + ResourceRequirement
│
├── strategies/                        # Strategy Pattern
│   ├── normal-room.strategy.ts        # 1 Flat Bed + 2 Normal Masks
│   ├── oxygen-room.strategy.ts        # 2 O2 + 1 Recliner + 2 NR Masks
│   └── icu-room.strategy.ts           # 1 Ventilator + 1 Recliner + 1 O2
│
├── reservations/
│   ├── room-strategy.factory.ts       # Factory Pattern
│   ├── reservation.service.ts         # Core business logic
│   ├── reservation.controller.ts
│   ├── reservation.entity.ts
│   ├── reservation.module.ts
│   └── dto/reserve-room.dto.ts
│
├── rooms/                             # Room availability queries
├── resources/                         # Resource inventory queries
├── patients/                          # Patient entity
├── database/seeder.ts                 # Seeds initial inventory on startup
├── app.module.ts
└── main.ts
```

---

## Getting Started

**1. Start the database (Docker)**
```bash
docker run --name hospital_db -d \
  -e POSTGRES_USER=hospital_user \
  -e POSTGRES_PASSWORD=hospital_pass \
  -e POSTGRES_DB=hospital_db \
  -p 5433:5432 \
  postgres:16-alpine
```

**2. Install and run**
```bash
npm install
npm run start:dev
```

The app auto-creates tables and seeds the initial inventory on startup.

**3. Open Swagger UI**
```
http://localhost:3000/api
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/reservations` | Reserve a room |
| `DELETE` | `/reservations/:id/discharge` | Discharge patient, release resources |
| `GET` | `/reservations` | List all reservations |
| `GET` | `/rooms/availability` | Room availability |
| `GET` | `/resources` | Resource inventory |

---

## Example

**Reserve an ICU room:**
```json
POST /reservations
{
  "roomType": "ICU",
  "patientName": "John Doe"
}
```

**Response (success):**
```json
{
  "success": true,
  "patientId": "P001",
  "message": "ICU room (1x ventilator + 1x recliner bed + 1x oxygen cylinder) reserved for John Doe.",
  "availability": [
    { "type": "NORMAL", "available": 50, "total": 50 },
    { "type": "OXYGEN", "available": 50, "total": 50 },
    { "type": "ICU",    "available": 19, "total": 20 }
  ]
}
```

**Response (failure — ventilators exhausted):**
```json
{
  "success": false,
  "message": "Sorry, no ICU room could be reserved. Insufficient: VENTILATOR (need 1, have 0)",
  "availability": [...]
}
```

---

## Run Tests

```bash
npm test
```

Tests cover:
- Each strategy returns the correct resource requirements
- Factory returns the correct strategy per room type
- Factory throws for an unknown room type

---

## Environment Variables (`.env`)

```
DB_HOST=localhost
DB_PORT=5433
DB_USERNAME=hospital_user
DB_PASSWORD=hospital_pass
DB_NAME=hospital_db
PORT=3000
```
