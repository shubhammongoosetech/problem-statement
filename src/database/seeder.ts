import { PrismaService } from '../prisma/prisma.service';

// ─── Seed data ────────────────────────────────────────────────────────────────
// These are the initial rooms and resources for the hospital.
// We use `upsert` so running the seeder multiple times is safe
// (it won't create duplicates).

const rooms = [
  { type: 'NORMAL' as const, total: 50, available: 50 },
  { type: 'OXYGEN' as const, total: 50, available: 50 },
  { type: 'ICU'    as const, total: 20, available: 20 },
];

const resources = [
  { type: 'FLAT_BED'            as const, name: 'Flat Bed',             total: 80,  available: 80  },
  { type: 'RECLINER_BED'        as const, name: 'Recliner Bed',         total: 100, available: 100 },
  { type: 'VENTILATOR'          as const, name: 'Ventilator',           total: 16,  available: 16  },
  { type: 'OXYGEN_CYLINDER'     as const, name: 'Oxygen Cylinder',      total: 110, available: 110 },
  { type: 'NORMAL_MASK'         as const, name: 'Normal Mask',          total: 200, available: 200 },
  { type: 'NON_REBREATHER_MASK' as const, name: 'Non-Rebreather Mask',  total: 120, available: 120 },
];

// ─── Seeder function ──────────────────────────────────────────────────────────

export async function seed(prisma: PrismaService) {
  // Seed rooms
  for (const room of rooms) {
    await prisma.room.upsert({
      where:  { type: room.type },
      update: {},              // don't overwrite existing data
      create: room,
    });
    console.log(`Seeded room: ${room.type}`);
  }

  // Seed resources
  for (const resource of resources) {
    await prisma.resource.upsert({
      where:  { type: resource.type },
      update: {},              // don't overwrite existing data
      create: resource,
    });
    console.log(`Seeded resource: ${resource.name}`);
  }
}
