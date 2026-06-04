'use client'

import { Target, BookOpen, Lightbulb } from 'lucide-react'

const personas = [
  {
    icon: Target,
    title: 'Aspirants',
    description: 'Ask questions, get guidance from current students, and prepare for admission.'
  },
  {
    icon: BookOpen,
    title: 'Students',
    description: 'Share PQs, join study groups, sell items, and access career opportunities.'
  },
  {
    icon: Lightbulb,
    title: 'Alumni',
    description: 'Give back by answering questions, posting jobs, and mentoring.'
  },
]

export function Personas() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 dark:from-gray-950 to-white dark:to-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white animate-fade-in text-balance">
            Built for <span className="text-green-600 dark:text-green-500">everyone</span> on campus
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {personas.map((persona, index) => {
            const Icon = persona.icon
            return (
              <div 
                key={index} 
                className="bg-white dark:bg-gray-900 p-8 rounded-lg text-center shadow-md dark:shadow-lg hover:shadow-2xl dark:hover:shadow-2xl border-2 border-transparent hover:border-green-200 dark:hover:border-green-700 transition-all duration-300 transform hover:-translate-y-4 cursor-pointer group"
              >
                <Icon className="w-16 h-16 text-green-600 dark:text-green-500 mx-auto mb-6 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors duration-300 transform group-hover:scale-125" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">{persona.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors duration-300">{persona.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
