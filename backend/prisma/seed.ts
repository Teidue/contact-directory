import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  const contacts = [
    { name: 'Ana Torres', email: 'ana.torres@example.com', phone: '+34 600 111 001', company: 'Orbital' },
    { name: 'Bruno Díaz', email: 'bruno.diaz@example.com', phone: '+34 600 111 002', company: 'NovaSoft' },
    { name: 'Carla Méndez', email: 'carla.mendez@example.com', phone: '+34 600 111 003', company: 'Finverse' },
    { name: 'Daniel Rojas', email: 'daniel.rojas@example.com', phone: '+34 600 111 004', company: 'Atlas' },
    { name: 'Elena Pérez', email: 'elena.perez@example.com', phone: '+34 600 111 005', company: 'GreenTech' },
    { name: 'Fernando Cruz', email: 'fernando.cruz@example.com', phone: '+34 600 111 006', company: 'LogiX' },
    { name: 'Gabriela Soto', email: 'gabriela.soto@example.com', phone: '+34 600 111 007', company: 'Healthia' },
    { name: 'Hugo Navarro', email: 'hugo.navarro@example.com', phone: '+34 600 111 008', company: 'SkyLink' },
    { name: 'Inés Vidal', email: 'ines.vidal@example.com', phone: '+34 600 111 009', company: 'ThinkLab' },
    { name: 'Javier León', email: 'javier.leon@example.com', phone: '+34 600 111 010', company: 'Civitas' },
    { name: 'Karen Silva', email: 'karen.silva@example.com', phone: '+34 600 111 011', company: 'Northwind' },
    { name: 'Luis Ortega', email: 'luis.ortega@example.com', phone: '+34 600 111 012', company: 'Byteforge' },
    { name: 'María Gómez', email: 'maria.gomez@example.com', phone: '+34 600 111 013', company: 'Aster' },
    { name: 'Nicolás Vera', email: 'nicolas.vera@example.com', phone: '+34 600 111 014', company: 'Blue Ocean' },
    { name: 'Olga Fuentes', email: 'olga.fuentes@example.com', phone: '+34 600 111 015', company: 'Stellum' },
  ];

  // Upsert avoids duplicates if re-seeded by email
  for (const contact of contacts) {
    await prisma.contact.upsert({
      where: { email: contact.email },
      update: contact,
      create: contact,
    });
  }

  console.log('Seed completado: contactos de ejemplo creados/actualizados');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
