'use client'

import { BookOpen, MessageSquare, Users, ShoppingBag, Briefcase, Award } from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Past Questions',
    description: 'Access verified PQs across departments'
  },
  {
    icon: MessageSquare,
    title: 'Q&A Forum',
    description: 'Get answers from students & alumni'
  },
  {
    icon: Users,
    title: 'Study Groups',
    description: 'Collaborate with coursemates'
  },
  {
    icon: ShoppingBag,
    title: 'Marketplace',
    description: 'Buy & sell campus essentials'
  },
  {
    icon: Briefcase,
    title: 'Job Board',
    description: 'Internships & career opportunities'
  },
  {
    icon: Award,
    title: 'Scholarships',
    description: 'Never miss a funding opportunity'
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white dark:from-black to-gray-50 dark:to-gray-950 scroll-smooth transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-green-600 dark:text-green-500 font-semibold text-sm tracking-wide uppercase mb-4 animate-fade-in">
            Everything you need
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4 animate-fade-in-delay-1 text-balance">One app for your entire <span className="text-green-600 dark:text-green-500">campus life</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto animate-fade-in-delay-2">
            From your first JAMB question to your first job — CampusLink has you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div 
                key={index} 
                className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-sm hover:shadow-xl hover:border-green-200 dark:hover:border-green-700 border-2 border-transparent dark:border-gray-800 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 cursor-pointer group"
              >
                <Icon className="w-10 h-10 text-green-600 dark:text-green-500 mb-4 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors duration-300 transform group-hover:scale-110" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors duration-300">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
