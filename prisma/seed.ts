// prisma/seed.ts
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.booking.deleteMany(); // if you have bookings
  await prisma.slot.deleteMany();    // delete slots first
  await prisma.experience.deleteMany(); // then experiences
  await prisma.promo.deleteMany();   // promos can go anytime

  // Create Experiences
  const experiences = await prisma.experience.createMany({
    data: [
      { title: "Mountain Trekking Adventure", description: "Experience breathtaking views and thrilling climbs.", location: "Himachal Pradesh, India", price: 2500, imageUrl: "/assets/i9.jpg" },
      { title: "Beach Yoga Retreat", description: "Relax and rejuvenate with sunrise yoga sessions.", location: "Goa, India", price: 3000, imageUrl: "/assets/i10.jpg" },
      {
        title: "Palace Tour",
        description: "Ride through golden sands and experience desert culture.",
        location: "Rajasthan, India",
        price: 2000,
        imageUrl: "/assets/i5.jpg"
      },

      // --- New 13 entries ---
      {
        title: "Kerala Backwater Cruise",
        description: "Sail through the peaceful backwaters and enjoy authentic Kerala meals.",
        location: "Alleppey, Kerala",
        price: 3500,
        imageUrl: "/assets/i9.jpg"
      },
      {
        title: "Wildlife Safari Expedition",
        description: "Get close to the wild and experience nature in its purest form.",
        location: "Jim Corbett National Park, India",
        price: 4000,
        imageUrl: "/assets/i14.jpg"
      },
      {
        title: "Cultural Heritage Walk",
        description: "Explore historical monuments and traditional art forms.",
        location: "Varanasi, India",
        price: 1500,
        imageUrl: "/assets/i14.jpg"
      },
      {
        title: "Snow Adventure Camp",
        description: "Ski, snowboard, and make the most of snowy landscapes.",
        location: "Manali, India",
        price: 4500,
        imageUrl: "/assets/i2.jpg"
      },
      {
        title: "Mumbai Famous Night Show",
        description: "Stay under the stars with bonfire and luxirious light effects .",
        location: "Mumbai, India",
        price: 2800,
        imageUrl: "/assets/i11.jpg"
      },
      {
        title: "Coffee Plantation Tour",
        description: "Learn coffee-making from bean to brew.",
        location: "Coorg, Karnataka",
        price: 2200,
        imageUrl: "/assets/i1.jpg"
      },
      {
        title: "River Rafting Challenge",
        description: "An adrenaline-packed water adventure awaits you.",
        location: "Rishikesh, India",
        price: 3300,
        imageUrl: "/assets/i2.jpg"
      },
      {
        title: "Nahargarh Fort Wall Overlooking",
        description: "Along with Amer Fort and Jaigarh Fort, Nahargarh once formed a strong defence ring for the city",
        location: " Jaipur, Rajasthan",
        price: 2600,
        imageUrl: "/assets/i8.jpg"
      },
      {
        title: "Skydiving Experience",
        description: "Take the leap and experience free fall from the skies.",
        location: "Mysuru, India",
        price: 7000,
        imageUrl: "/assets/i10.jpg"
      },
      {
        title: "Underwater Scuba Diving",
        description: "Dive into the crystal-clear ocean and witness marine life.",
        location: "Andaman Islands, India",
        price: 8000,
        imageUrl: "/assets/i12.jpg"
      },
      {
        title: "Bodh Gaya Tour",
        description: "It is one of the most popular stops on the Buddhist pilgrimage and tourist circuit. ",
        location: " Bihar, India",
        price: 5000,
        imageUrl: "/assets/i6.jpg"
      },
      {
        title: "Luxury Houseboat Stay",
        description: "A floating stay with luxury amenities and scenic beauty.",
        location: "Kumarakom, Kerala",
        price: 4200,
        imageUrl: "/assets/i13.jpg"
      },
      {
        title: "Island Camping",
        description: "Spend a night on a remote island with a bonfire and seafood.",
        location: "Lakshadweep Islands, India",
        price: 6000,
        imageUrl: "/assets/i2.jpg"
      }
    ]
  });

  console.log("✅ Experiences inserted!");

  // Fetch all experiences
  const allExp = await prisma.experience.findMany();

  // Create 3 slots for each experience
  for (const exp of allExp) {
    await prisma.slot.createMany({
      data: [
        {
          date: new Date("2025-11-05T10:00:00"),
          available: true,
          experienceId: exp.id,
        },
        {
          date: new Date("2025-11-06T15:00:00"),
          available: true,
          experienceId: exp.id,
        },
        {
          date: new Date("2025-11-07T09:00:00"),
          available: false,
          experienceId: exp.id,
        },
      ],
    });
  }

  console.log("✅ Slots inserted successfully!");

  // ---- Insert Promo Codes ----
  await prisma.promo.createMany({
    data: [
      { code: "SAVE10", discount: 10, type: "PERCENTAGE", active: true },
      { code: "FLAT200", discount: 200, type: "FLAT", active: true },
      { code: "NEWUSER50", discount: 50, type: "FLAT", active: true },
    ],
  });

  console.log("✅ Promo codes inserted successfully!");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
  
