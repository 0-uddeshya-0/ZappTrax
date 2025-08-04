// Date utilities
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

export const formatRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  
  return formatDate(date);
};

// XP and Level utilities
export const calculateLevel = (xp: number): number => {
  return Math.floor(xp / 500) + 1;
};

export const getXPForNextLevel = (currentXP: number): number => {
  const currentLevel = calculateLevel(currentXP);
  return currentLevel * 500;
};

export const getProgressToNextLevel = (currentXP: number): number => {
  const currentLevel = calculateLevel(currentXP);
  const xpForCurrentLevel = (currentLevel - 1) * 500;
  const xpForNextLevel = currentLevel * 500;
  return ((currentXP - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;
};

// String utilities
export const capitalizeFirst = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const slugify = (str: string): string => {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

// Array utilities
export const unique = <T>(array: T[]): T[] => {
  return [...new Set(array)];
};

export const groupBy = <T, K extends keyof any>(
  array: T[],
  key: (item: T) => K
): Record<K, T[]> => {
  return array.reduce((groups, item) => {
    const group = key(item);
    groups[group] = groups[group] || [];
    groups[group].push(item);
    return groups;
  }, {} as Record<K, T[]>);
};

// Progress utilities
export const calculateRoadmapProgress = (
  completedSteps: number,
  totalSteps: number
): number => {
  if (totalSteps === 0) return 0;
  return Math.round((completedSteps / totalSteps) * 100);
};

export const getProgressBadge = (progress: number): string => {
  if (progress >= 100) return '🎉';
  if (progress >= 75) return '🔥';
  if (progress >= 50) return '💪';
  if (progress >= 25) return '🌟';
  return '🚀';
};

// Career utilities
export const getDifficultyLabel = (difficulty: number): string => {
  const labels = ['Very Easy', 'Easy', 'Medium', 'Hard', 'Very Hard'];
  return labels[Math.max(0, Math.min(4, difficulty - 1))];
};

export const getDifficultyColor = (difficulty: number): string => {
  const colors = ['#10B981', '#22C55E', '#EAB308', '#F59E0B', '#EF4444'];
  return colors[Math.max(0, Math.min(4, difficulty - 1))];
};

// Validation utilities
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isMinAge = (dateOfBirth: Date, minAge: number): boolean => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    return age - 1 >= minAge;
  }
  
  return age >= minAge;
};

// Storage utilities
export const getStorageKey = (key: string): string => {
  return `zapptrax_${key}`;
};

export const safeJsonParse = <T>(str: string, fallback: T): T => {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
};

// API utilities
export const buildQueryString = (params: Record<string, any>): string => {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(v => searchParams.append(key, v.toString()));
      } else {
        searchParams.append(key, value.toString());
      }
    }
  });
  
  return searchParams.toString();
};

// Time utilities
export const parseTimeToMinutes = (timeStr: string): number => {
  const match = timeStr.match(/(\d+)\s*(h|hour|hours|m|min|minute|minutes|d|day|days|w|week|weeks|y|year|years)/i);
  if (!match) return 0;
  
  const value = parseInt(match[1]);
  const unit = match[2].toLowerCase();
  
  switch (unit) {
    case 'm':
    case 'min':
    case 'minute':
    case 'minutes':
      return value;
    case 'h':
    case 'hour':
    case 'hours':
      return value * 60;
    case 'd':
    case 'day':
    case 'days':
      return value * 60 * 24;
    case 'w':
    case 'week':
    case 'weeks':
      return value * 60 * 24 * 7;
    case 'y':
    case 'year':
    case 'years':
      return value * 60 * 24 * 365;
    default:
      return 0;
  }
};

export const formatDuration = (minutes: number): string => {
  if (minutes < 60) return `${minutes}m`;
  if (minutes < 60 * 24) return `${Math.round(minutes / 60)}h`;
  if (minutes < 60 * 24 * 7) return `${Math.round(minutes / (60 * 24))}d`;
  if (minutes < 60 * 24 * 365) return `${Math.round(minutes / (60 * 24 * 7))}w`;
  return `${Math.round(minutes / (60 * 24 * 365))}y`;
};

// Platform utilities
export const getPlatform = (): 'web' | 'mobile' | 'unknown' => {
  if (typeof window === 'undefined') return 'unknown';
  
  const userAgent = navigator.userAgent.toLowerCase();
  const isMobile = /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
  
  return isMobile ? 'mobile' : 'web';
};

export const isWeb = (): boolean => getPlatform() === 'web';
export const isMobile = (): boolean => getPlatform() === 'mobile';