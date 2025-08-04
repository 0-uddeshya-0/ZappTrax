import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface QuickAction {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
}

interface Achievement {
  title: string;
  description: string;
  earned: boolean;
  xp: number;
}

interface ProgressData {
  currentLevel: number;
  currentXP: number;
  nextLevelXP: number;
  completedSteps: number;
  totalSteps: number;
}

export default function HomeScreen() {
  const [progressData] = useState<ProgressData>({
    currentLevel: 12,
    currentXP: 2450,
    nextLevelXP: 3000,
    completedSteps: 8,
    totalSteps: 15,
  });

  const quickActions: QuickAction[] = [
    {
      icon: 'map-outline',
      title: 'My Roadmap',
      subtitle: 'Continue your journey',
      color: '#3B82F6',
      onPress: () => console.log('Navigate to roadmap'),
    },
    {
      icon: 'people-outline',
      title: 'Find Mentor',
      subtitle: 'Get expert guidance',
      color: '#10B981',
      onPress: () => console.log('Navigate to mentors'),
    },
    {
      icon: 'chatbubble-outline',
      title: 'Ask AI',
      subtitle: 'Get instant answers',
      color: '#8B5CF6',
      onPress: () => console.log('Open AI chat'),
    },
    {
      icon: 'library-outline',
      title: 'Resources',
      subtitle: 'Explore content',
      color: '#F59E0B',
      onPress: () => console.log('Navigate to resources'),
    },
  ];

  const recentAchievements: Achievement[] = [
    {
      title: 'First Step',
      description: 'Complete your first roadmap step',
      earned: true,
      xp: 100,
    },
    {
      title: 'Consistent Learner',
      description: 'Use the app 7 days in a row',
      earned: true,
      xp: 200,
    },
    {
      title: 'Knowledge Seeker',
      description: 'Ask 10 questions to AI mentor',
      earned: false,
      xp: 150,
    },
  ];

  const progressPercentage = (progressData.currentXP / progressData.nextLevelXP) * 100;
  const roadmapPercentage = (progressData.completedSteps / progressData.totalSteps) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning! 👋</Text>
            <Text style={styles.userName}>Ready to continue your journey?</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Ionicons name="person-circle-outline" size={32} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Progress Card */}
        <LinearGradient
          colors={['#3B82F6', '#1D4ED8']}
          style={styles.progressCard}
        >
          <View style={styles.progressHeader}>
            <Text style={styles.levelText}>Level {progressData.currentLevel}</Text>
            <Text style={styles.xpText}>{progressData.currentXP} / {progressData.nextLevelXP} XP</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: `${progressPercentage}%` }]} />
          </View>
          <Text style={styles.progressSubtext}>
            {progressData.nextLevelXP - progressData.currentXP} XP to next level
          </Text>
        </LinearGradient>

        {/* Current Roadmap Progress */}
        <View style={styles.roadmapCard}>
          <View style={styles.roadmapHeader}>
            <Text style={styles.roadmapTitle}>Medical Doctor Roadmap</Text>
            <Text style={styles.roadmapProgress}>
              {progressData.completedSteps}/{progressData.totalSteps}
            </Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View 
              style={[
                styles.roadmapProgressBar, 
                { width: `${roadmapPercentage}%` }
              ]} 
            />
          </View>
          <Text style={styles.roadmapSubtext}>
            {Math.round(roadmapPercentage)}% complete
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={styles.actionCard}
                onPress={action.onPress}
              >
                <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                  <Ionicons name={action.icon} size={24} color="white" />
                </View>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Achievements</Text>
          {recentAchievements.map((achievement, index) => (
            <View key={index} style={styles.achievementCard}>
              <View style={styles.achievementIcon}>
                <Ionicons 
                  name={achievement.earned ? "trophy" : "trophy-outline"} 
                  size={24} 
                  color={achievement.earned ? "#F59E0B" : "#9CA3AF"} 
                />
              </View>
              <View style={styles.achievementContent}>
                <Text style={[
                  styles.achievementTitle,
                  !achievement.earned && styles.unearned
                ]}>
                  {achievement.title}
                </Text>
                <Text style={styles.achievementDescription}>
                  {achievement.description}
                </Text>
              </View>
              <Text style={[
                styles.achievementXP,
                !achievement.earned && styles.unearned
              ]}>
                +{achievement.xp} XP
              </Text>
            </View>
          ))}
        </View>

        {/* Next Steps */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Next Steps</Text>
          <TouchableOpacity style={styles.nextStepCard}>
            <View style={styles.nextStepIcon}>
              <Ionicons name="checkmark-circle-outline" size={24} color="#3B82F6" />
            </View>
            <View style={styles.nextStepContent}>
              <Text style={styles.nextStepTitle}>Complete Biology Prerequisites</Text>
              <Text style={styles.nextStepDescription}>
                Finish your advanced biology courses to prepare for medical school
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  userName: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  profileButton: {
    padding: 4,
  },
  progressCard: {
    margin: 20,
    padding: 20,
    borderRadius: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  levelText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  xpText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 4,
  },
  progressSubtext: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  roadmapCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  roadmapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  roadmapTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  roadmapProgress: {
    fontSize: 14,
    color: '#6B7280',
  },
  roadmapProgressBar: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  roadmapSubtext: {
    fontSize: 12,
    color: '#6B7280',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: 'white',
    width: (width - 60) / 2,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  achievementCard: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
  achievementXP: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F59E0B',
  },
  unearned: {
    opacity: 0.5,
  },
  nextStepCard: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  nextStepIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  nextStepContent: {
    flex: 1,
  },
  nextStepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  nextStepDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
});