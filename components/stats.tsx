'use client'

const stats = [
  {
    number: '10K+',
    label: 'Students'
  },
  {
    number: '50+',
    label: 'Universities'
  },
  {
    number: '5K+',
    label: 'Resources'
  },
]

export function Stats() {
  return (
    <section id="stats" className="bg-gradient-to-b from-gray-100 dark:from-gray-900 to-black dark:to-black text-white py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="group hover:bg-green-600/10 dark:hover:bg-green-600/10 p-8 rounded-lg transition-all duration-300 transform hover:scale-110 cursor-pointer"
            >
              <p className="text-5xl sm:text-6xl font-bold text-green-500 dark:text-green-500 mb-2 group-hover:text-green-400 dark:group-hover:text-green-400 transition-colors duration-300">{stat.number}</p>
              <p className="text-gray-600 dark:text-gray-400 text-lg group-hover:text-green-300 dark:group-hover:text-green-300 transition-colors duration-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
