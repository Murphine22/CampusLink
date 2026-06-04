'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, ChevronDown } from 'lucide-react'

export function Hero() {
  const scrollToSection = (e: React.MouseEvent) => {
    e.preventDefault()
    const features = document.getElementById('features')
    features?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen bg-cover bg-center flex flex-col items-center justify-center overflow-hidden pt-16 bg-white dark:bg-black"
      style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://ik.imagekit.io/7ycjzz1lf/onboarding-hero.jpg)',
        backgroundAttachment: 'fixed'
      }}>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex-1 flex flex-col justify-center">
        <div className="mb-8 inline-block self-center animate-fade-in">
          <div className="bg-green-600/20 dark:bg-green-600/20 border border-green-600/40 dark:border-green-600/40 rounded-full px-4 py-2 text-green-400 dark:text-green-400 text-sm font-medium hover:bg-green-600/30 dark:hover:bg-green-600/30 transition-colors duration-300">
            For Nigerian Campus Students
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white dark:text-white mb-6 leading-tight animate-fade-in-delay-1 text-balance">
          Your Campus,<br />
          <span className="text-green-500 dark:text-green-500">Connected</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 dark:text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-delay-2">
          Share resources, ace your exams, find opportunities, and grow with your campus community.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 animate-fade-in-delay-3">
          <Link href="/signup" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
              Get Started Free <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/login" className="w-full sm:w-auto">
            <Button 
              className="w-full sm:w-auto border-2 border-white text-white bg-transparent hover:bg-green-600 hover:border-green-600 px-8 py-6 text-lg rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              I have an account
            </Button>
          </Link>
        </div>

        <p className="text-gray-400 text-sm animate-fade-in-delay-4">
          Join 10,000+ students across Nigerian campuses
        </p>
      </div>

      <button
        onClick={scrollToSection}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white hover:text-green-400 transition-colors duration-300 animate-bounce"
        aria-label="Scroll to features"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  )
}
