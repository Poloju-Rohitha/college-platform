import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const colleges = [
    {
      name: 'Indian Institute of Technology (IIT) Bombay',
      location: 'Mumbai, Maharashtra',
      fees: 1200000,
      rating: 4.8,
      placementPct: 98,
      examRequired: 'JEE Advanced',
      basicInfo: 'IIT Bombay is an institute of national importance established in 1958.',
      courses: {
        create: [
          { name: 'B.Tech Computer Science', fees: 1200000 },
          { name: 'B.Tech Electrical Engineering', fees: 1200000 }
        ]
      }
    },
    {
      name: 'National Institute of Technology (NIT) Trichy',
      location: 'Tiruchirappalli, Tamil Nadu',
      fees: 600000,
      rating: 4.5,
      placementPct: 95,
      examRequired: 'JEE Main',
      basicInfo: 'NIT Trichy is a public technical and research university.',
      courses: {
        create: [
          { name: 'B.Tech Computer Science', fees: 600000 },
          { name: 'B.Tech Mechanical Engineering', fees: 600000 }
        ]
      }
    },
    {
      name: 'BITS Pilani',
      location: 'Pilani, Rajasthan',
      fees: 2500000,
      rating: 4.7,
      placementPct: 99,
      examRequired: 'BITSAT',
      basicInfo: 'Birla Institute of Technology & Science, Pilani is a private deemed university.',
      courses: {
        create: [
          { name: 'B.E. Computer Science', fees: 2500000 },
          { name: 'B.E. Electronics', fees: 2500000 }
        ]
      }
    },
    {
      name: 'Delhi Technological University (DTU)',
      location: 'New Delhi',
      fees: 800000,
      rating: 4.4,
      placementPct: 92,
      examRequired: 'JEE Main',
      basicInfo: 'DTU, formerly Delhi College of Engineering, is a state university.',
      courses: {
        create: [
          { name: 'B.Tech Computer Science', fees: 800000 },
          { name: 'B.Tech Information Technology', fees: 800000 }
        ]
      }
    },
    {
      name: 'Vellore Institute of Technology (VIT)',
      location: 'Vellore, Tamil Nadu',
      fees: 1800000,
      rating: 4.2,
      placementPct: 88,
      examRequired: 'VITEEE',
      basicInfo: 'VIT is a private research deemed university.',
      courses: {
        create: [
          { name: 'B.Tech Computer Science', fees: 1800000 }
        ]
      }
    },
    {
      name: 'National Institute of Technology (NIT) Surathkal',
      location: 'Mangalore, Karnataka',
      fees: 650000,
      rating: 4.6,
      placementPct: 96,
      examRequired: 'JEE Main',
      basicInfo: 'NITK Surathkal is an Institute of National Importance located on the shores of the Arabian Sea.',
      courses: {
        create: [
          { name: 'B.Tech Information Technology', fees: 650000 },
          { name: 'B.Tech Electronics', fees: 650000 }
        ]
      }
    },
    {
      name: 'SRM Institute of Science and Technology',
      location: 'Chennai, Tamil Nadu',
      fees: 1600000,
      rating: 4.1,
      placementPct: 85,
      examRequired: 'SRMJEEE',
      basicInfo: 'SRM is one of the top ranking universities in India with over 52,000 full time students.',
      courses: {
        create: [
          { name: 'B.Tech Computer Science', fees: 1600000 }
        ]
      }
    },
    {
      name: 'Indian Institute of Technology (IIT) Delhi',
      location: 'New Delhi',
      fees: 1100000,
      rating: 4.9,
      placementPct: 99,
      examRequired: 'JEE Advanced',
      basicInfo: 'IIT Delhi is a globally acclaimed research university and engineering institute.',
      courses: {
        create: [
          { name: 'B.Tech Computer Science', fees: 1100000 },
          { name: 'B.Tech Mathematics and Computing', fees: 1100000 }
        ]
      }
    },
    {
      name: 'Manipal Institute of Technology (MIT)',
      location: 'Manipal, Karnataka',
      fees: 2000000,
      rating: 4.3,
      placementPct: 90,
      examRequired: 'MET',
      basicInfo: 'MIT Manipal is a constituent institution of Manipal Academy of Higher Education (MAHE).',
      courses: {
        create: [
          { name: 'B.Tech Computer Science', fees: 2000000 },
          { name: 'B.Tech Mechanical', fees: 2000000 }
        ]
      }
    },
    {
      name: 'Jadavpur University',
      location: 'Kolkata, West Bengal',
      fees: 12000,
      rating: 4.5,
      placementPct: 94,
      examRequired: 'WBJEE',
      basicInfo: 'Jadavpur University is a premier public state university known for highly subsidized engineering education.',
      courses: {
        create: [
          { name: 'B.E. Computer Science', fees: 12000 },
          { name: 'B.E. Electrical', fees: 12000 }
        ]
      }
    }
  ];

  for (const college of colleges) {
    await prisma.college.create({
      data: college
    });
  }

  console.log('Database seeded!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
