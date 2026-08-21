"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seed = seed;
const rooms = [
    { type: 'NORMAL', total: 50, available: 50 },
    { type: 'OXYGEN', total: 50, available: 50 },
    { type: 'ICU', total: 20, available: 20 },
];
const resources = [
    { type: 'FLAT_BED', name: 'Flat Bed', total: 80, available: 80 },
    { type: 'RECLINER_BED', name: 'Recliner Bed', total: 100, available: 100 },
    { type: 'VENTILATOR', name: 'Ventilator', total: 16, available: 16 },
    { type: 'OXYGEN_CYLINDER', name: 'Oxygen Cylinder', total: 110, available: 110 },
    { type: 'NORMAL_MASK', name: 'Normal Mask', total: 200, available: 200 },
    { type: 'NON_REBREATHER_MASK', name: 'Non-Rebreather Mask', total: 120, available: 120 },
];
async function seed(prisma) {
    for (const room of rooms) {
        await prisma.room.upsert({
            where: { type: room.type },
            update: {},
            create: room,
        });
        console.log(`Seeded room: ${room.type}`);
    }
    for (const resource of resources) {
        await prisma.resource.upsert({
            where: { type: resource.type },
            update: {},
            create: resource,
        });
        console.log(`Seeded resource: ${resource.name}`);
    }
}
//# sourceMappingURL=seeder.js.map