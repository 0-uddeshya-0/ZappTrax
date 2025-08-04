import { PrismaClient } from '@prisma/client';
import { seedCareers, seedRoadmapTemplates } from './careers';
import { seedUsers } from './users';
import { seedResourceContent } from './resources';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');
  
  try {
    // Seed in order of dependencies
    await seedCareers();
    await seedRoadmapTemplates();
    await seedUsers();
    await seedResourceContent();
    
    console.log('✅ Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the seed function
main()
  .then(async () => {
    console.log('🎉 All done!');
  })
  .catch(async (e) => {
    console.error('💥 Seeding failed:', e);
    process.exit(1);
  });

export default main;