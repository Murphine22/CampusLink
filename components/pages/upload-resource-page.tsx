'use client';

import { useState } from 'react';
import { Upload, CheckCircle } from 'lucide-react';

export function UploadResourcePage() {
  const [formData, setFormData] = useState({
    title: '',
    courseCode: '',
    university: '',
    department: '',
    type: 'Notes',
    description: '',
  });
  const [file, setFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handlePublish = () => {
    // Handle publish logic
    console.log('Publishing resource:', formData, file);
  };

  const guidelines = [
    'Only your own work or properly cited',
    'PDFs render best on mobile',
    'Tag the course code accurately',
    'Earn upvotes from downloads',
    'Reports are moderated within 24h',
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border px-6 md:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-2">Upload a resource</h1>
          <p className="text-muted-foreground">Share notes, slides, or guides with the community.</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 md:px-8 py-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Data Structures - Trees & Graphs"
                  className="w-full px-4 py-2 bg-muted rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Course Code */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Course code</label>
                <input
                  type="text"
                  name="courseCode"
                  value={formData.courseCode}
                  onChange={handleChange}
                  placeholder="CSC301"
                  className="w-full px-4 py-2 bg-muted rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* University */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">University</label>
                <input
                  type="text"
                  name="university"
                  value={formData.university}
                  onChange={handleChange}
                  placeholder="University of Lagos"
                  className="w-full px-4 py-2 bg-muted rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Department */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="Computer Science"
                  className="w-full px-4 py-2 bg-muted rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Notes</option>
                  <option>Slides</option>
                  <option>Guide</option>
                  <option>Cheat Sheet</option>
                </select>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">File</label>
                <div className="border-2 border-dashed border-primary rounded-2xl p-8 text-center bg-white hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col items-center gap-3">
                    <Upload className="w-8 h-8 text-primary" />
                    <div>
                      <p className="text-primary font-semibold">Drop PDF / DOCX here or click to browse</p>
                      <p className="text-xs text-muted-foreground mt-1">Max 25MB · scanned and virus checked</p>
                    </div>
                  </div>
                  <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
                {file && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-primary">
                    <CheckCircle className="w-4 h-4" />
                    {file.name}
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Covers BFS, DFS, balanced trees and examples..."
                  rows={4}
                  className="w-full px-4 py-2 bg-muted rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-4 justify-end pt-6">
                <button
                  type="button"
                  className="px-6 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-colors font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handlePublish}
                  className="px-6 py-2 bg-primary hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>

          {/* Guidelines Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-border rounded-lg p-6 sticky top-20">
              <h2 className="text-lg font-bold text-foreground mb-4">Guidelines</h2>
              <div className="space-y-3">
                {guidelines.map((guideline, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground">{guideline}</p>
                  </div>
                ))}
              </div>

              {/* Tip Box */}
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-green-900 mb-1">Tip</p>
                <p className="text-xs text-green-800">Resources with full course code and year get 3+ more downloads.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
