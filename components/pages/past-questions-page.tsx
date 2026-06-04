'use client';

import { Download } from 'lucide-react';

const questions = [
  { course: 'CSC301', title: 'Data Structures Final', year: 2024, university: 'UNILAG', downloads: 312 },
  { course: 'MTH202', title: 'Linear Algebra Mock', year: 2023, university: 'UI', downloads: 540 },
  { course: 'ECN204', title: 'Microeconomics Test', year: 2024, university: 'OAU', downloads: 221 },
  { course: 'CSC315', title: 'Operating Systems', year: 2022, university: 'UNILAG', downloads: 180 },
  { course: 'MEE210', title: 'Thermodynamics', year: 2023, university: 'FUTA', downloads: 150 },
  { course: 'CSC401', title: 'Software Engineering', year: 2024, university: 'ABU', downloads: 290 },
  { course: 'ENG112', title: 'Use of English', year: 2023, university: 'UNN', downloads: 410 },
];

export function PastQuestionsPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Past Questions Archive</h1>
        <p className="text-muted-foreground">Decade-spanning past papers, searchable by course and year.</p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white border border-border rounded-lg">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary uppercase">Course</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary uppercase">Title</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary uppercase">Year</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary uppercase">University</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary uppercase">Downloads</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary uppercase">Action</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q, idx) => (
              <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4 text-sm font-semibold text-foreground">{q.course}</td>
                <td className="px-6 py-4 text-sm text-foreground">{q.title}</td>
                <td className="px-6 py-4 text-sm text-foreground">{q.year}</td>
                <td className="px-6 py-4 text-sm text-foreground">{q.university}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{q.downloads}</td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-primary hover:text-green-700 font-semibold flex items-center gap-1">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
