'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Users, 
  Target, 
  Zap, 
  ArrowRight,
  Star,
  Play,
  CheckCircle
} from 'lucide-react'

export default function HomePage() {
  const [selectedRole, setSelectedRole] = useState<'student' | 'parent' | 'mentor' | 'institution'>('student')

  const features = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Personalized Roadmaps",
      description: "AI-powered career paths tailored to your interests, region, and goals"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Expert Mentorship",
      description: "Connect with industry professionals for guidance and support"
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Comprehensive Resources",
      description: "Curated educational content and career information"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Gamified Learning",
      description: "Earn XP, unlock achievements, and track your progress"
    }
  ]

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Medical Student",
      content: "ZappTrax helped me navigate the complex path to becoming a doctor. The roadmap was detailed and the mentor support was invaluable.",
      rating: 5
    },
    {
      name: "David Chen",
      role: "Parent",
      content: "As a parent, I love being able to track my daughter's progress while ensuring her privacy is protected.",
      rating: 5
    },
    {
      name: "Dr. Sarah Wilson",
      role: "Career Mentor",
      content: "The platform makes it easy to connect with students and share my expertise. It's rewarding to see them succeed.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Zap className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">ZappTrax</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">Login</button>
              <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Your Career Journey
                <span className="text-primary-600"> Starts Here</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Discover personalized career paths, connect with mentors, and achieve your dreams with AI-powered guidance and comprehensive educational roadmaps.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 flex items-center justify-center">
                  Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 flex items-center justify-center">
                  <Play className="mr-2 h-5 w-5" /> Watch Demo
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-500">Your Progress</span>
                    <span className="text-sm font-bold text-primary-600">Level 12</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-primary-600 h-3 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                      <span className="text-sm">Complete Science Prerequisites</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                      <span className="text-sm">Research Medical Schools</span>
                    </div>
                    <div className="flex items-center">
                      <div className="h-5 w-5 border-2 border-gray-300 rounded-full mr-3"></div>
                      <span className="text-sm text-gray-500">Prepare for MCAT</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive platform provides tools, resources, and support for students, parents, mentors, and institutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 text-primary-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Loved by Students, Parents & Mentors
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already on their path to success with personalized career guidance.
          </p>
          <button className="bg-white text-primary-600 px-8 py-3 rounded-lg hover:bg-gray-50 font-semibold">
            Get Started for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Zap className="h-8 w-8 text-primary-400" />
                <span className="ml-2 text-xl font-bold">ZappTrax</span>
              </div>
              <p className="text-gray-400">
                Empowering students with AI-powered career guidance and educational roadmaps.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li>For Students</li>
                <li>For Parents</li>
                <li>For Mentors</li>
                <li>For Institutions</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Career Guides</li>
                <li>Documentation</li>
                <li>Help Center</li>
                <li>Blog</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ZappTrax. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}