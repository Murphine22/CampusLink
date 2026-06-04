'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export function Header() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/40 dark:bg-black/40 backdrop-blur-md border-b border-gray-200 dark:border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-300"
        >
          <img 
            src="https://ik.imagekit.io/7ycjzz1lf/campusLink%20logoo.jpg" 
            alt="CampusLink Logo" 
            className="h-10 sm:h-12 object-contain"
          />
          <span className="hidden sm:inline text-xl font-bold text-black dark:text-white">Campus Link</span>
        </Link>
        <nav className="flex items-center gap-3 sm:gap-4">
          <Link href="/#features">
            <Button 
              variant="ghost" 
              className={`text-black dark:text-white hover:text-green-400 dark:hover:text-green-400 transition-colors ${
                pathname === '/' ? 'text-green-400' : ''
              }`}
            >
              Features
            </Button>
          </Link>
          <Link href="/#stats">
            <Button 
              variant="ghost" 
              className={`text-black dark:text-white hover:text-green-400 dark:hover:text-green-400 transition-colors ${
                pathname === '/' ? 'text-green-400' : ''
              }`}
            >
              Impact
            </Button>
          </Link>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors duration-300"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-gray-800" />
            )}
          </button>
          <Link href="/signup">
            <Button 
              className="bg-green-600 hover:bg-green-700 text-white transition-all duration-300 rounded-full px-6"
            >
              Log in
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
