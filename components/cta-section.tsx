'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 dark:from-gray-900 to-white dark:to-black relative overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 bg-grid-gray-200/50 dark:bg-grid-gray-800/50 pointer-events-none"></div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in text-balance">
          Ready to connect?
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 animate-fade-in-delay-1">
          Join thousands of students already using CampusLink to ace their studies and build their future.
        </p>
        <Link href="/signup">
          <Button className="bg-green-600 hover:bg-green-700 text-white px-10 py-6 text-lg rounded-full transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg hover:shadow-xl animate-fade-in-delay-2 inline-flex items-center gap-2">
            Create Free Account <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </div>
    </section>
  )
}
