import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const sampleResourceContent = [
  {
    title: 'Complete Guide to NEET Preparation',
    content: `
# Complete Guide to NEET Preparation

## Introduction
The National Eligibility cum Entrance Test (NEET) is the gateway to medical education in India. This comprehensive guide will help you prepare effectively.

## Study Strategy
- **Physics**: Focus on mechanics, thermodynamics, and modern physics
- **Chemistry**: Master organic chemistry and physical chemistry concepts
- **Biology**: Detailed study of human physiology and plant biology

## Time Management
- Create a daily study schedule
- Allocate time for each subject
- Include regular revision sessions
- Take mock tests weekly

## Important Topics
### Physics
1. Mechanics and Motion
2. Thermodynamics
3. Optics and Modern Physics

### Chemistry
1. Organic Chemistry Reactions
2. Chemical Bonding
3. Electrochemistry

### Biology
1. Human Physiology
2. Plant Biology
3. Genetics and Evolution

## Tips for Success
- Consistent daily practice
- Regular mock tests
- Focus on NCERT books
- Join online communities for doubt clearing
    `,
    contentType: 'ARTICLE',
    category: 'Medical Entrance',
    tags: ['NEET', 'Medical', 'Entrance Exam', 'Study Guide', 'India'],
    sourceUrl: 'https://example.com/neet-guide',
    isPublic: true,
    viewCount: 1250,
  },
  {
    title: 'JavaScript Fundamentals for Beginners',
    content: `
# JavaScript Fundamentals for Beginners

## What is JavaScript?
JavaScript is a programming language that enables interactive web pages and applications.

## Basic Concepts
- Variables and Data Types
- Functions and Scope
- Objects and Arrays
- DOM Manipulation
- Event Handling

## Getting Started
\`\`\`javascript
// Hello World
console.log("Hello, World!");

// Variables
let name = "John";
const age = 25;

// Functions
function greet(name) {
    return \`Hello, \${name}!\`;
}
\`\`\`

## Next Steps
1. Practice coding daily
2. Build small projects
3. Learn frameworks like React
4. Join coding communities
    `,
    contentType: 'ARTICLE',
    category: 'Programming',
    tags: ['JavaScript', 'Programming', 'Web Development', 'Beginner'],
    sourceUrl: 'https://example.com/js-fundamentals',
    isPublic: true,
    viewCount: 850,
  },
  {
    title: 'Career Paths in Data Science',
    content: `
# Career Paths in Data Science

## Overview
Data Science is one of the fastest-growing fields with diverse career opportunities.

## Career Options
1. **Data Scientist**: Analyze complex data to derive insights
2. **Data Analyst**: Focus on descriptive analytics and reporting
3. **Machine Learning Engineer**: Build and deploy ML models
4. **Data Engineer**: Design and maintain data infrastructure
5. **Business Intelligence Analyst**: Create dashboards and reports

## Skills Required
### Technical Skills
- Programming (Python, R, SQL)
- Statistics and Mathematics
- Machine Learning
- Data Visualization
- Big Data Technologies

### Soft Skills
- Problem-solving
- Communication
- Business Acumen
- Critical Thinking

## Educational Path
1. Bachelor's degree in relevant field
2. Learn programming languages
3. Gain experience with data tools
4. Build portfolio projects
5. Consider advanced degrees or certifications

## Salary Expectations
- Entry Level: ₹4-8 LPA
- Mid Level: ₹8-20 LPA
- Senior Level: ₹20-50 LPA
    `,
    contentType: 'ARTICLE',
    category: 'Technology',
    tags: ['Data Science', 'Career Guide', 'Technology', 'Machine Learning'],
    sourceUrl: 'https://example.com/data-science-careers',
    isPublic: true,
    viewCount: 640,
  },
  {
    title: 'Introduction to Investment Banking',
    content: `
# Introduction to Investment Banking

## What is Investment Banking?
Investment banking involves raising capital for companies and governments through securities offerings.

## Key Functions
1. **Underwriting**: Help companies issue stocks and bonds
2. **M&A Advisory**: Assist in mergers and acquisitions
3. **Trading**: Buy and sell securities
4. **Research**: Analyze markets and companies

## Career Opportunities
- Investment Banking Analyst
- Associate
- Vice President
- Managing Director

## Skills Required
- Financial modeling
- Valuation techniques
- Communication skills
- Analytical thinking
- Networking abilities

## Educational Requirements
- Bachelor's degree in Finance, Economics, or related field
- Strong academic performance
- Relevant internships
- CFA certification (preferred)

## Work Environment
- Long hours (70-100 hours/week)
- High-pressure environment
- Significant compensation
- Global opportunities
    `,
    contentType: 'ARTICLE',
    category: 'Finance',
    tags: ['Investment Banking', 'Finance', 'Career Guide', 'Banking'],
    sourceUrl: 'https://example.com/investment-banking-intro',
    isPublic: true,
    viewCount: 420,
  },
  {
    title: 'UI/UX Design Principles',
    content: `
# UI/UX Design Principles

## Understanding UI vs UX
- **UI (User Interface)**: Visual elements users interact with
- **UX (User Experience)**: Overall experience of using a product

## Core Design Principles
1. **Usability**: Easy to use and navigate
2. **Accessibility**: Inclusive design for all users
3. **Consistency**: Uniform design patterns
4. **Feedback**: Clear responses to user actions
5. **Simplicity**: Avoid unnecessary complexity

## Design Process
1. Research and Discovery
2. User Personas and Journey Mapping
3. Wireframing and Prototyping
4. Visual Design
5. Testing and Iteration

## Tools and Software
- Design: Figma, Sketch, Adobe XD
- Prototyping: InVision, Principle
- Research: Hotjar, Google Analytics
- Collaboration: Miro, Notion

## Career Path
1. Learn design fundamentals
2. Build a portfolio
3. Gain experience through projects
4. Specialize in specific areas
5. Stay updated with trends

## Salary Range
- Junior Designer: ₹3-7 LPA
- Mid-level Designer: ₹7-15 LPA
- Senior Designer: ₹15-30 LPA
    `,
    contentType: 'ARTICLE',
    category: 'Design',
    tags: ['UI Design', 'UX Design', 'Design Principles', 'Career Guide'],
    sourceUrl: 'https://example.com/ui-ux-principles',
    isPublic: true,
    viewCount: 320,
  },
  {
    title: 'Complete Python Programming Course',
    content: `
# Complete Python Programming Course

## Course Overview
Learn Python from basics to advanced concepts with practical examples.

## Module 1: Introduction
- What is Python?
- Installation and Setup
- Python Syntax Basics

## Module 2: Data Types and Variables
- Numbers, Strings, Lists
- Dictionaries and Sets
- Variable Scope

## Module 3: Control Structures
- Conditional Statements
- Loops (for, while)
- Error Handling

## Module 4: Functions
- Defining Functions
- Parameters and Arguments
- Lambda Functions

## Module 5: Object-Oriented Programming
- Classes and Objects
- Inheritance
- Polymorphism

## Module 6: Libraries and Frameworks
- NumPy for numerical computing
- Pandas for data analysis
- Django for web development

## Projects
1. Calculator Application
2. Web Scraper
3. Data Analysis Project
4. Web Application

## Certification
Complete all modules and projects to receive certification.
    `,
    contentType: 'COURSE',
    category: 'Programming',
    tags: ['Python', 'Programming', 'Course', 'Beginner', 'Certification'],
    sourceUrl: 'https://example.com/python-course',
    isPublic: true,
    viewCount: 1100,
  },
];

export async function seedResourceContent() {
  console.log('📚 Seeding resource content...');
  
  for (const resource of sampleResourceContent) {
    await prisma.resourceContent.upsert({
      where: { title: resource.title },
      update: resource,
      create: resource,
    });
  }
  
  console.log(`✅ Seeded ${sampleResourceContent.length} resource articles`);
}

export const sampleAchievements = [
  {
    title: 'First Step',
    description: 'Complete your first roadmap step',
    badgeUrl: '/badges/first-step.png',
    xpReward: 100,
    category: 'MILESTONE',
    requirements: [
      {
        type: 'steps_completed',
        value: 1,
      },
    ],
  },
  {
    title: 'Consistent Learner',
    description: 'Use the app for 7 consecutive days',
    badgeUrl: '/badges/consistent-learner.png',
    xpReward: 200,
    category: 'CONSISTENCY',
    requirements: [
      {
        type: 'days_active',
        value: 7,
        timeframe: 7,
      },
    ],
  },
  {
    title: 'Knowledge Seeker',
    description: 'Ask 10 questions to the AI mentor',
    badgeUrl: '/badges/knowledge-seeker.png',
    xpReward: 150,
    category: 'LEARNING',
    requirements: [
      {
        type: 'questions_asked',
        value: 10,
      },
    ],
  },
  {
    title: 'Roadmap Master',
    description: 'Complete an entire career roadmap',
    badgeUrl: '/badges/roadmap-master.png',
    xpReward: 500,
    category: 'MILESTONE',
    requirements: [
      {
        type: 'roadmaps_completed',
        value: 1,
      },
    ],
  },
  {
    title: 'Level Up',
    description: 'Reach level 5',
    badgeUrl: '/badges/level-up.png',
    xpReward: 250,
    category: 'PROGRESS',
    requirements: [
      {
        type: 'level_reached',
        value: 5,
      },
    ],
  },
];

export async function seedAchievements() {
  console.log('🏆 Seeding achievements...');
  
  for (const achievement of sampleAchievements) {
    await prisma.achievement.upsert({
      where: { title: achievement.title },
      update: achievement,
      create: achievement,
    });
  }
  
  console.log(`✅ Seeded ${sampleAchievements.length} achievements`);
}