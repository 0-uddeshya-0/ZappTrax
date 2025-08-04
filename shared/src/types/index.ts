// User Types
export interface User {
  id: string;
  email: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  dateOfBirth?: Date;
  region?: string;
  role: UserRole;
  hasParentalConsent: boolean;
  parentEmail?: string;
  xpPoints: number;
  level: number;
  avatarUrl?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  id: string;
  userId: string;
  bio?: string;
  interests: string[];
  careerGoals: string[];
  currentGrade?: string;
  skills?: Record<string, any>;
  preferences?: Record<string, any>;
}

// Career Types
export interface Career {
  id: string;
  title: string;
  description: string;
  category: CareerCategory;
  averageSalary?: string;
  growthOutlook?: string;
  requiredSkills: string[];
  regions: string[];
  difficulty: number;
  timeToComplete?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface RoadmapTemplate {
  id: string;
  careerId: string;
  title: string;
  description?: string;
  region: string;
  isDefault: boolean;
  steps: RoadmapStep[];
  createdAt: Date;
  updatedAt: Date;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  type: StepType;
  estimatedDuration: string;
  resources?: Resource[];
  prerequisites?: string[];
  skills?: string[];
  xpReward: number;
}

export interface UserRoadmap {
  id: string;
  userId: string;
  careerId: string;
  templateId?: string;
  title: string;
  currentStep: number;
  totalSteps: number;
  progressPercent: number;
  customSteps?: RoadmapStep[];
  isCompleted: boolean;
  targetCompletionDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Achievement Types
export interface Achievement {
  id: string;
  title: string;
  description: string;
  badgeUrl?: string;
  xpReward: number;
  category: AchievementCategory;
  requirements: AchievementRequirement[];
}

export interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  earnedAt: Date;
  progress?: number;
}

// Mentor Types
export interface MentorProfile {
  id: string;
  userId: string;
  expertise: string[];
  experience: string;
  bio: string;
  hourlyRate?: number;
  availability?: Record<string, any>;
  rating?: number;
  totalSessions: number;
  isVerified: boolean;
}

export interface MentorSession {
  id: string;
  mentorId: string;
  studentId: string;
  title: string;
  description?: string;
  scheduledAt: Date;
  duration: number;
  status: SessionStatus;
  meetingUrl?: string;
  notes?: string;
  rating?: number;
}

// Content Types
export interface Resource {
  id: string;
  title: string;
  content: string;
  contentType: ContentType;
  category: string;
  tags: string[];
  authorId?: string;
  sourceUrl?: string;
  isPublic: boolean;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Institution Types
export interface InstitutionProfile {
  id: string;
  userId: string;
  institutionName: string;
  institutionType: InstitutionType;
  address?: string;
  website?: string;
  contactInfo?: Record<string, any>;
  studentsCount?: number;
  isVerified: boolean;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T = any> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  region: string;
  role: UserRole;
  hasParentalConsent?: boolean;
  parentEmail?: string;
}

// Enums
export enum UserRole {
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
  MENTOR = 'MENTOR',
  INSTITUTION = 'INSTITUTION',
  ADMIN = 'ADMIN',
}

export enum CareerCategory {
  HEALTHCARE = 'HEALTHCARE',
  TECHNOLOGY = 'TECHNOLOGY',
  FINANCE = 'FINANCE',
  LEGAL = 'LEGAL',
  CREATIVE = 'CREATIVE',
  EDUCATION = 'EDUCATION',
  GOVERNMENT = 'GOVERNMENT',
  ENTREPRENEURSHIP = 'ENTREPRENEURSHIP',
  SCIENCE = 'SCIENCE',
  HOSPITALITY = 'HOSPITALITY',
}

export enum StepType {
  EDUCATION = 'EDUCATION',
  EXPERIENCE = 'EXPERIENCE',
  CERTIFICATION = 'CERTIFICATION',
  SKILL_BUILDING = 'SKILL_BUILDING',
  NETWORKING = 'NETWORKING',
  PROJECT = 'PROJECT',
}

export enum ContentType {
  ARTICLE = 'ARTICLE',
  VIDEO = 'VIDEO',
  COURSE = 'COURSE',
  BOOK = 'BOOK',
  WEBSITE = 'WEBSITE',
  TOOL = 'TOOL',
}

export enum SessionStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum InstitutionType {
  SCHOOL = 'SCHOOL',
  COLLEGE = 'COLLEGE',
  UNIVERSITY = 'UNIVERSITY',
  COACHING_CENTER = 'COACHING_CENTER',
  CORPORATE = 'CORPORATE',
}

export enum AchievementCategory {
  PROGRESS = 'PROGRESS',
  CONSISTENCY = 'CONSISTENCY',
  SOCIAL = 'SOCIAL',
  LEARNING = 'LEARNING',
  MILESTONE = 'MILESTONE',
}

export interface AchievementRequirement {
  type: 'steps_completed' | 'days_active' | 'sessions_attended' | 'xp_earned';
  value: number;
  timeframe?: number; // days
}