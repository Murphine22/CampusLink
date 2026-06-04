'use client';

const questions = [
  { question: 'Is UNILAG hostel really that bad?', category: 'Maniam', categoryLabel: 'Aspirant', answers: 42, time: '2h', icon: '?' },
  { question: 'Best laptop for CS first year (₦300k budget)', category: 'Tola', categoryLabel: 'Aspirant', answers: 18, time: '5h', icon: '?' },
  { question: 'How hard is OAU Med School cutoff?', category: 'Ngozi', categoryLabel: 'Aspirant', answers: 31, time: '1d', icon: '?' },
  { question: 'Tips for JAMB Use of English in 2 weeks?', category: 'Yusuf', categoryLabel: 'Aspirant', answers: 65, time: '2d', icon: '?' },
];

export function AspirantsQAPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border px-6 md:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-2">Aspirants Q&A</h1>
          <p className="text-muted-foreground">Future undergrads ask. Current students answer. Honest, fast, free.</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 md:px-8 py-8 max-w-6xl mx-auto">
        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-primary to-black rounded-2xl p-8 md:p-10 mb-8 text-white flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Got a question about uni life?</h2>
            <p className="text-white/90">Ask once. Get answers from verified students within hours.</p>
          </div>
          <button className="px-6 py-2 bg-white text-foreground hover:bg-white/90 rounded-full font-semibold transition-colors whitespace-nowrap">
            + Ask Question
          </button>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {questions.map((q, idx) => (
            <div key={idx} className="bg-white border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-white text-xl flex-shrink-0 ${
                  idx === 0 ? 'bg-primary' : idx === 1 ? 'bg-secondary' : idx === 2 ? 'bg-amber-600' : 'bg-primary'
                }`}>
                  {q.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground mb-3 text-lg">{q.question}</h3>
                  <div className="flex gap-3 text-sm text-muted-foreground">
                    <span>{q.category}</span>
                    <span>·</span>
                    <span className="text-muted-foreground">{q.categoryLabel}</span>
                    <div className="ml-auto flex gap-3">
                      <span className="text-primary font-semibold">{q.answers} answers</span>
                      <span>{q.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
