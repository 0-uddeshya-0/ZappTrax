import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const sampleCareers = [
  {
    title: 'Doctor (MBBS/MD)',
    description: 'Healthcare professional specializing in diagnosis, treatment, and prevention of diseases.',
    category: 'HEALTHCARE',
    averageSalary: '₹8-25 LPA (India), €45-80k (EU)',
    growthOutlook: 'High demand, stable growth expected',
    requiredSkills: ['Medical Knowledge', 'Communication', 'Problem Solving', 'Empathy', 'Critical Thinking'],
    regions: ['India', 'EU', 'US'],
    difficulty: 5,
    timeToComplete: '11-15 years',
    isActive: true,
  },
  {
    title: 'Software Engineer',
    description: 'Design, develop, and maintain software applications and systems.',
    category: 'TECHNOLOGY',
    averageSalary: '₹6-30 LPA (India), €50-90k (EU)',
    growthOutlook: 'Very high demand, rapid growth',
    requiredSkills: ['Programming', 'Problem Solving', 'Mathematics', 'Algorithms', 'Software Design'],
    regions: ['India', 'EU', 'US'],
    difficulty: 3,
    timeToComplete: '4-6 years',
    isActive: true,
  },
  {
    title: 'Data Scientist',
    description: 'Analyze complex data to help organizations make better decisions.',
    category: 'TECHNOLOGY',
    averageSalary: '₹8-35 LPA (India), €55-95k (EU)',
    growthOutlook: 'Extremely high demand, fastest growing field',
    requiredSkills: ['Statistics', 'Programming', 'Machine Learning', 'Data Visualization', 'Business Acumen'],
    regions: ['India', 'EU', 'US'],
    difficulty: 4,
    timeToComplete: '4-6 years',
    isActive: true,
  },
  {
    title: 'Investment Banker',
    description: 'Help companies and governments raise capital through securities offerings.',
    category: 'FINANCE',
    averageSalary: '₹12-50 LPA (India), €70-150k (EU)',
    growthOutlook: 'Moderate growth, high competition',
    requiredSkills: ['Financial Analysis', 'Valuation', 'Communication', 'Networking', 'Analytical Thinking'],
    regions: ['India', 'EU', 'US'],
    difficulty: 4,
    timeToComplete: '4-6 years',
    isActive: true,
  },
  {
    title: 'Civil Engineer',
    description: 'Design, build, and maintain infrastructure projects like roads, bridges, and buildings.',
    category: 'TECHNOLOGY',
    averageSalary: '₹4-15 LPA (India), €40-70k (EU)',
    growthOutlook: 'Steady growth with infrastructure development',
    requiredSkills: ['Engineering Design', 'Project Management', 'Mathematics', 'CAD Software', 'Problem Solving'],
    regions: ['India', 'EU', 'US'],
    difficulty: 3,
    timeToComplete: '4-5 years',
    isActive: true,
  },
  {
    title: 'Lawyer',
    description: 'Provide legal advice and representation to individuals and organizations.',
    category: 'LEGAL',
    averageSalary: '₹5-25 LPA (India), €50-120k (EU)',
    growthOutlook: 'Steady growth, competitive field',
    requiredSkills: ['Legal Research', 'Communication', 'Critical Thinking', 'Writing', 'Negotiation'],
    regions: ['India', 'EU', 'US'],
    difficulty: 4,
    timeToComplete: '5-7 years',
    isActive: true,
  },
  {
    title: 'UX/UI Designer',
    description: 'Design user interfaces and experiences for digital products.',
    category: 'CREATIVE',
    averageSalary: '₹4-20 LPA (India), €45-80k (EU)',
    growthOutlook: 'High growth with digital transformation',
    requiredSkills: ['Design Thinking', 'Prototyping', 'User Research', 'Visual Design', 'Psychology'],
    regions: ['India', 'EU', 'US'],
    difficulty: 2,
    timeToComplete: '2-4 years',
    isActive: true,
  },
  {
    title: 'Digital Marketing Manager',
    description: 'Develop and execute digital marketing strategies across various channels.',
    category: 'CREATIVE',
    averageSalary: '₹3-18 LPA (India), €40-75k (EU)',
    growthOutlook: 'High growth with digital adoption',
    requiredSkills: ['Digital Marketing', 'Analytics', 'Content Creation', 'SEO/SEM', 'Strategy'],
    regions: ['India', 'EU', 'US'],
    difficulty: 2,
    timeToComplete: '2-4 years',
    isActive: true,
  },
  {
    title: 'Teacher/Professor',
    description: 'Educate students and conduct research in academic institutions.',
    category: 'EDUCATION',
    averageSalary: '₹3-12 LPA (India), €35-65k (EU)',
    growthOutlook: 'Steady growth, stable profession',
    requiredSkills: ['Subject Expertise', 'Communication', 'Pedagogy', 'Research', 'Patience'],
    regions: ['India', 'EU', 'US'],
    difficulty: 3,
    timeToComplete: '4-8 years',
    isActive: true,
  },
  {
    title: 'Entrepreneur',
    description: 'Start and run your own business, bringing innovative ideas to market.',
    category: 'ENTREPRENEURSHIP',
    averageSalary: 'Variable (₹0-∞)',
    growthOutlook: 'High potential, high risk',
    requiredSkills: ['Leadership', 'Business Development', 'Risk Management', 'Innovation', 'Networking'],
    regions: ['India', 'EU', 'US'],
    difficulty: 5,
    timeToComplete: 'Variable',
    isActive: true,
  },
  {
    title: 'Research Scientist',
    description: 'Conduct scientific research to advance knowledge in various fields.',
    category: 'SCIENCE',
    averageSalary: '₹5-20 LPA (India), €45-85k (EU)',
    growthOutlook: 'Steady growth, funding dependent',
    requiredSkills: ['Research Methods', 'Scientific Writing', 'Data Analysis', 'Critical Thinking', 'Perseverance'],
    regions: ['India', 'EU', 'US'],
    difficulty: 4,
    timeToComplete: '6-10 years',
    isActive: true,
  },
  {
    title: 'Hotel Manager',
    description: 'Oversee hotel operations, ensuring excellent guest experience and profitability.',
    category: 'HOSPITALITY',
    averageSalary: '₹4-15 LPA (India), €35-65k (EU)',
    growthOutlook: 'Recovery and growth post-pandemic',
    requiredSkills: ['Customer Service', 'Operations Management', 'Leadership', 'Communication', 'Problem Solving'],
    regions: ['India', 'EU', 'US'],
    difficulty: 2,
    timeToComplete: '3-4 years',
    isActive: true,
  },
];

export async function seedCareers() {
  console.log('🌱 Seeding careers...');
  
  for (const career of sampleCareers) {
    await prisma.career.upsert({
      where: { title: career.title },
      update: career,
      create: career,
    });
  }
  
  console.log(`✅ Seeded ${sampleCareers.length} careers`);
}

// Create roadmap templates for some careers
export const roadmapTemplates = [
  {
    careerId: '', // Will be filled by actual career ID
    careerTitle: 'Doctor (MBBS/MD)',
    title: 'Medical Doctor Roadmap (India)',
    description: 'Complete pathway to becoming a licensed medical doctor in India',
    region: 'India',
    isDefault: true,
    steps: [
      {
        id: '1',
        title: 'Complete 10+2 with PCB',
        description: 'Finish high school with Physics, Chemistry, Biology with minimum 70% marks',
        type: 'EDUCATION',
        estimatedDuration: '2 years',
        xpReward: 200,
        skills: ['Biology', 'Chemistry', 'Physics'],
      },
      {
        id: '2',
        title: 'Prepare for NEET',
        description: 'Intensive preparation for National Eligibility cum Entrance Test',
        type: 'EDUCATION',
        estimatedDuration: '1-2 years',
        xpReward: 300,
        skills: ['NEET Preparation', 'Time Management'],
      },
      {
        id: '3',
        title: 'Clear NEET Examination',
        description: 'Score competitive marks in NEET to secure medical college admission',
        type: 'EDUCATION',
        estimatedDuration: '1 attempt',
        xpReward: 500,
        skills: ['Exam Strategy', 'Stress Management'],
      },
      {
        id: '4',
        title: 'Complete MBBS Degree',
        description: '5.5 years medical degree including internship',
        type: 'EDUCATION',
        estimatedDuration: '5.5 years',
        xpReward: 1000,
        skills: ['Medical Knowledge', 'Clinical Skills', 'Patient Care'],
      },
      {
        id: '5',
        title: 'Medical Registration',
        description: 'Register with Medical Council of India (MCI)',
        type: 'CERTIFICATION',
        estimatedDuration: '6 months',
        xpReward: 200,
        skills: ['Legal Compliance'],
      },
      {
        id: '6',
        title: 'Choose Specialization',
        description: 'Decide on medical specialization and prepare for PG entrance',
        type: 'EDUCATION',
        estimatedDuration: '6 months',
        xpReward: 150,
        skills: ['Career Planning', 'Research'],
      },
      {
        id: '7',
        title: 'Complete MD/MS Degree',
        description: 'Postgraduate specialization in chosen field',
        type: 'EDUCATION',
        estimatedDuration: '3 years',
        xpReward: 800,
        skills: ['Specialized Medical Knowledge', 'Research', 'Teaching'],
      },
    ],
  },
  {
    careerId: '',
    careerTitle: 'Software Engineer',
    title: 'Software Engineer Roadmap',
    description: 'Complete pathway to becoming a software engineer',
    region: 'Global',
    isDefault: true,
    steps: [
      {
        id: '1',
        title: 'Learn Programming Fundamentals',
        description: 'Master basics of programming with languages like Python, Java, or JavaScript',
        type: 'SKILL_BUILDING',
        estimatedDuration: '6 months',
        xpReward: 300,
        skills: ['Programming', 'Problem Solving'],
      },
      {
        id: '2',
        title: 'Complete Computer Science Degree',
        description: 'Bachelor\'s degree in Computer Science or related field',
        type: 'EDUCATION',
        estimatedDuration: '4 years',
        xpReward: 800,
        skills: ['Computer Science', 'Mathematics', 'Algorithms'],
      },
      {
        id: '3',
        title: 'Build Personal Projects',
        description: 'Create portfolio of 5-10 personal programming projects',
        type: 'PROJECT',
        estimatedDuration: '1 year',
        xpReward: 400,
        skills: ['Software Development', 'Version Control', 'Documentation'],
      },
      {
        id: '4',
        title: 'Learn Development Tools',
        description: 'Master Git, IDEs, testing frameworks, and CI/CD',
        type: 'SKILL_BUILDING',
        estimatedDuration: '6 months',
        xpReward: 200,
        skills: ['Git', 'Testing', 'DevOps'],
      },
      {
        id: '5',
        title: 'Gain Internship Experience',
        description: 'Complete 1-2 software development internships',
        type: 'EXPERIENCE',
        estimatedDuration: '6 months',
        xpReward: 300,
        skills: ['Industry Experience', 'Teamwork', 'Agile Development'],
      },
      {
        id: '6',
        title: 'Apply for Entry-level Positions',
        description: 'Secure junior software engineer position',
        type: 'EXPERIENCE',
        estimatedDuration: '3 months',
        xpReward: 250,
        skills: ['Interview Skills', 'Technical Communication'],
      },
    ],
  },
];

export async function seedRoadmapTemplates() {
  console.log('🗺️  Seeding roadmap templates...');
  
  for (const template of roadmapTemplates) {
    const career = await prisma.career.findFirst({
      where: { title: template.careerTitle },
    });
    
    if (career) {
      await prisma.roadmapTemplate.upsert({
        where: {
          careerId_region: {
            careerId: career.id,
            region: template.region,
          },
        },
        update: {
          title: template.title,
          description: template.description,
          isDefault: template.isDefault,
          steps: template.steps,
        },
        create: {
          careerId: career.id,
          title: template.title,
          description: template.description,
          region: template.region,
          isDefault: template.isDefault,
          steps: template.steps,
        },
      });
    }
  }
  
  console.log(`✅ Seeded ${roadmapTemplates.length} roadmap templates`);
}