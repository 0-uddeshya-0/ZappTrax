import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export const sampleUsers = [
  {
    email: 'admin@zapptrax.com',
    username: 'admin',
    firstName: 'Admin',
    lastName: 'User',
    role: 'ADMIN',
    hasParentalConsent: true,
    xpPoints: 5000,
    level: 10,
    isActive: true,
    profile: {
      bio: 'System administrator and platform overseer',
      interests: ['Technology', 'Education', 'Career Development'],
      careerGoals: ['Platform Management', 'User Success'],
    },
  },
  {
    email: 'student@example.com',
    username: 'medical_student',
    firstName: 'Priya',
    lastName: 'Sharma',
    dateOfBirth: new Date('2005-06-15'),
    region: 'India',
    role: 'STUDENT',
    hasParentalConsent: true,
    parentEmail: 'parent@example.com',
    xpPoints: 1250,
    level: 3,
    isActive: true,
    profile: {
      bio: 'Aspiring doctor passionate about helping others',
      interests: ['Medicine', 'Biology', 'Research', 'Community Service'],
      careerGoals: ['Become a Pediatrician', 'Open a clinic in rural area'],
      currentGrade: '12th',
    },
  },
  {
    email: 'mentor@example.com',
    username: 'dr_mentor',
    firstName: 'Dr. Rajesh',
    lastName: 'Kumar',
    role: 'MENTOR',
    hasParentalConsent: true,
    xpPoints: 3500,
    level: 7,
    isActive: true,
    profile: {
      bio: 'Experienced physician and medical educator with 15 years of experience',
      interests: ['Medical Education', 'Mentoring', 'Research'],
      careerGoals: ['Shape next generation of doctors', 'Medical research'],
    },
    mentorProfile: {
      expertise: ['Medicine', 'MBBS Guidance', 'Career Counseling'],
      experience: '15 years in medical practice and education',
      bio: 'Senior physician specializing in internal medicine with extensive experience in medical education and student mentoring.',
      hourlyRate: 500.0,
      isVerified: true,
      totalSessions: 45,
      rating: 4.8,
    },
  },
  {
    email: 'tech.student@example.com',
    username: 'tech_enthusiast',
    firstName: 'Aman',
    lastName: 'Singh',
    dateOfBirth: new Date('2004-03-20'),
    region: 'India',
    role: 'STUDENT',
    hasParentalConsent: true,
    parentEmail: 'tech.parent@example.com',
    xpPoints: 850,
    level: 2,
    isActive: true,
    profile: {
      bio: 'Future software engineer passionate about AI and machine learning',
      interests: ['Programming', 'AI/ML', 'Web Development', 'Gaming'],
      careerGoals: ['Become a Software Engineer', 'Start a tech company'],
      currentGrade: '11th',
    },
  },
  {
    email: 'institution@example.com',
    username: 'delhi_college',
    firstName: 'Delhi',
    lastName: 'College Admin',
    role: 'INSTITUTION',
    hasParentalConsent: true,
    xpPoints: 2000,
    level: 4,
    isActive: true,
    profile: {
      bio: 'Leading educational institution in Delhi',
      interests: ['Education', 'Student Development', 'Career Guidance'],
      careerGoals: ['Excellence in Education', 'Student Success'],
    },
    institutionProfile: {
      institutionName: 'Delhi Institute of Technology',
      institutionType: 'COLLEGE',
      address: 'New Delhi, India',
      website: 'https://dit.edu.in',
      studentsCount: 1500,
      isVerified: true,
    },
  },
];

export async function seedUsers() {
  console.log('👥 Seeding users...');
  
  for (const userData of sampleUsers) {
    const { profile, mentorProfile, institutionProfile, ...userBase } = userData;
    
    // Hash password (default password for demo users)
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    try {
      const user = await prisma.user.upsert({
        where: { email: userBase.email },
        update: userBase,
        create: {
          ...userBase,
          password: hashedPassword,
        },
      });
      
      // Create user profile
      if (profile) {
        await prisma.userProfile.upsert({
          where: { userId: user.id },
          update: profile,
          create: {
            userId: user.id,
            ...profile,
          },
        });
      }
      
      // Create mentor profile if user is a mentor
      if (mentorProfile && user.role === 'MENTOR') {
        await prisma.mentorProfile.upsert({
          where: { userId: user.id },
          update: mentorProfile,
          create: {
            userId: user.id,
            ...mentorProfile,
          },
        });
      }
      
      // Create institution profile if user is an institution
      if (institutionProfile && user.role === 'INSTITUTION') {
        await prisma.institutionProfile.upsert({
          where: { userId: user.id },
          update: institutionProfile,
          create: {
            userId: user.id,
            ...institutionProfile,
          },
        });
      }
      
    } catch (error) {
      console.error(`Error creating user ${userBase.email}:`, error);
    }
  }
  
  console.log(`✅ Seeded ${sampleUsers.length} users`);
}

// Create sample user roadmaps
export async function seedUserRoadmaps() {
  console.log('🗺️  Creating sample user roadmaps...');
  
  // Get the medical student
  const student = await prisma.user.findUnique({
    where: { email: 'student@example.com' },
  });
  
  // Get the doctor career
  const doctorCareer = await prisma.career.findFirst({
    where: { title: 'Doctor (MBBS/MD)' },
  });
  
  // Get the roadmap template
  const roadmapTemplate = await prisma.roadmapTemplate.findFirst({
    where: { 
      careerId: doctorCareer?.id,
      region: 'India',
    },
  });
  
  if (student && doctorCareer && roadmapTemplate) {
    const userRoadmap = await prisma.userRoadmap.upsert({
      where: {
        userId_careerId: {
          userId: student.id,
          careerId: doctorCareer.id,
        },
      },
      update: {},
      create: {
        userId: student.id,
        careerId: doctorCareer.id,
        templateId: roadmapTemplate.id,
        title: 'My Medical Journey',
        currentStep: 2,
        totalSteps: (roadmapTemplate.steps as any[]).length,
        progressPercent: 28.5,
        targetCompletionDate: new Date('2035-06-01'),
      },
    });
    
    // Create some step progress
    const steps = roadmapTemplate.steps as any[];
    for (let i = 0; i < 2; i++) {
      await prisma.stepProgress.upsert({
        where: {
          roadmapId_stepIndex: {
            roadmapId: userRoadmap.id,
            stepIndex: i,
          },
        },
        update: {},
        create: {
          roadmapId: userRoadmap.id,
          stepIndex: i,
          stepTitle: steps[i].title,
          isCompleted: true,
          completedAt: new Date(),
          xpEarned: steps[i].xpReward,
          notes: `Completed ${steps[i].title} successfully!`,
        },
      });
    }
    
    console.log('✅ Created sample user roadmap');
  }
}