'use client'

import { useState } from 'react'
import { ChevronLeft, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type UserType = 'aspirant' | 'student' | 'alumni'

export function SignupForm() {
  const [userType, setUserType] = useState<UserType>('aspirant')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    university: '',
    department: '',
    fieldOfStudy: '',
    yearLevel: '',
    matriculationNumber: '',
    graduationYear: '',
    currentOccupation: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', { userType, ...formData })
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-black dark:via-gray-900 dark:to-gray-950 py-12 px-4 sm:px-6 lg:px-8 pt-24">
      <div className="w-full max-w-2xl mx-auto">
        {/* Card Container */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl dark:shadow-2xl p-8 sm:p-10 border border-gray-100 dark:border-gray-800">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Link 
              href="/" 
              className="text-gray-400 hover:text-green-600 dark:text-gray-600 dark:hover:text-green-500 transition-colors duration-300 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex-1 text-center -ml-6">
              Create Account
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8 text-sm">
            Join thousands of students succeeding on CampusLink
          </p>

          {/* User Type Selection */}
          <div className="mb-10">
            <p className="text-center text-gray-700 dark:text-gray-300 font-semibold mb-4 text-sm">I am a/an</p>
            <div className="flex gap-3 justify-center flex-wrap">
              {(['aspirant', 'student', 'alumni'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setUserType(type)}
                  className={`px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
                    userType === type
                      ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg'
                      : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 hover:shadow-md'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Form Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent mb-8"></div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Full Name
              </label>
              <Input
                type="text"
                name="fullName"
                placeholder="e.g. Adebayo Ogunlesi"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Email Address
              </label>
              <Input
                type="email"
                name="email"
                placeholder="you@university.edu.ng"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Min. 8 characters"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-500 transition-colors duration-300 p-1"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* University */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                University
              </label>
              <Input
                type="text"
                name="university"
                placeholder="e.g. University of Lagos"
                value={formData.university}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
              />
            </div>

            {/* Department / Faculty */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Department / Faculty
              </label>
              <Input
                type="text"
                name="department"
                placeholder="e.g. Computer Science"
                value={formData.department}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
              />
            </div>

            {/* Field of Study */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Field of Study
              </label>
              <Input
                type="text"
                name="fieldOfStudy"
                placeholder="e.g. Software Engineering"
                value={formData.fieldOfStudy}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
              />
            </div>

            {/* Student-specific fields */}
            {userType === 'student' && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Year / Level
                  </label>
                  <select
                    name="yearLevel"
                    value={formData.yearLevel}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 bg-white dark:bg-gray-800 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                  >
                    <option value="">Select level</option>
                    <option value="100">100 Level</option>
                    <option value="200">200 Level</option>
                    <option value="300">300 Level</option>
                    <option value="400">400 Level</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Matriculation Number
                  </label>
                  <Input
                    type="text"
                    name="matriculationNumber"
                    placeholder="e.g. 190405001"
                    value={formData.matriculationNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                  />
                </div>
              </>
            )}

            {/* Alumni-specific fields */}
            {userType === 'alumni' && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Graduation Year
                  </label>
                  <Input
                    type="text"
                    name="graduationYear"
                    placeholder="e.g. 2020"
                    value={formData.graduationYear}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Current Occupation
                  </label>
                  <Input
                    type="text"
                    name="currentOccupation"
                    placeholder="Optional"
                    value={formData.currentOccupation}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                  />
                </div>
              </>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 rounded-xl font-semibold text-lg mt-8 transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-xl dark:shadow-green-900/50"
            >
              {isLoading && (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              )}
              {isLoading ? 'Creating...' : 'Create Account'}
            </Button>

            {/* Login Link */}
            <p className="text-center text-gray-600 dark:text-gray-400 text-sm pt-4 border-t border-gray-200 dark:border-gray-800">
              Already have an account? <Link href="/login" className="text-green-600 dark:text-green-500 hover:text-green-700 dark:hover:text-green-400 font-semibold transition-colors duration-300">Log In</Link>
            </p>
          </form>
        </div>

        {/* Bottom Info */}
        <div className="mt-8 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>✓ Secure registration • ✓ Privacy protected • ✓ Free forever</p>
        </div>
      </div>
    </div>
  )
}
