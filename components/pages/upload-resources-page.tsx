'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Upload } from 'lucide-react';

export function UploadResourcesPage() {
  const [formData, setFormData] = useState({
    title: '',
    courseCode: '',
    university: '',
    department: '',
    type: 'Notes',
    description: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      const droppedFile = droppedFiles[0];
      if (droppedFile.size <= 25 * 1024 * 1024) {
        setFile(droppedFile);
      } else {
        alert('File size must be less than 25MB');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      const selectedFile = selectedFiles[0];
      if (selectedFile.size <= 25 * 1024 * 1024) {
        setFile(selectedFile);
      } else {
        alert('File size must be less than 25MB');
      }
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handlePublish = () => {
    if (!formData.title || !formData.courseCode || !file) {
      alert('Please fill in all required fields');
      return;
    }
    console.log('Publishing resource:', { ...formData, file: file.name });
    alert('Resource published successfully!');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border px-6 md:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-muted-foreground mb-2">Resources / Upload</p>
          <h1 className="text-4xl font-bold text-foreground mb-2">Upload a resource</h1>
          <p className="text-muted-foreground">Share notes, slides, or guides with the community.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 md:px-8 py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Data Structures - Trees & Graphs"
                className="w-full px-4 py-2 bg-white border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Course Code */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Course code</label>
              <input
                type="text"
                name="courseCode"
                value={formData.courseCode}
                onChange={handleInputChange}
                placeholder="e.g., CSC301"
                className="w-full px-4 py-2 bg-white border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* University */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">University</label>
              <input
                type="text"
                name="university"
                value={formData.university}
                onChange={handleInputChange}
                placeholder="e.g., University of Lagos"
                className="w-full px-4 py-2 bg-white border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Department</label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                placeholder="e.g., Computer Science"
                className="w-full px-4 py-2 bg-white border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-white border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Notes</option>
                <option>Slides</option>
                <option>Guides</option>
                <option>Practice Problems</option>
                <option>Exam Papers</option>
              </select>
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">File</label>
              <div
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragEnter}
                onDrop={handleDrop}
                onClick={handleBrowseClick}
                className={`relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragActive
                    ? 'border-primary bg-green-50'
                    : file
                    ? 'border-primary bg-green-50'
                    : 'border-primary bg-white hover:bg-green-50'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.docx,.doc"
                  className="hidden"
                />
                <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-primary font-medium">
                  {file ? `Selected: ${file.name}` : 'Drop PDF / DOCX here or click to browse'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Max 25MB · scanned and virus checked</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="e.g., Covers BFS, DFS, balanced trees and examples..."
                rows={4}
                className="w-full px-4 py-2 bg-white border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <Link
                href="/resources"
                className="px-6 py-2 bg-white border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-colors"
              >
                Cancel
              </Link>
              <button
                onClick={handlePublish}
                className="px-6 py-2 bg-primary hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
              >
                Publish
              </button>
            </div>
          </div>

          {/* Guidelines Sidebar */}
          <div className="space-y-6">
            {/* Guidelines Card */}
            <div className="bg-white border border-border rounded-lg p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Guidelines</h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-primary font-bold flex-shrink-0">✓</span>
                  <span className="text-sm text-foreground">Only your own work or properly cited</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold flex-shrink-0">✓</span>
                  <span className="text-sm text-foreground">PDFs render best on mobile</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold flex-shrink-0">✓</span>
                  <span className="text-sm text-foreground">Tag the course code accurately</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold flex-shrink-0">✓</span>
                  <span className="text-sm text-foreground">Earn upvotes from downloads</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold flex-shrink-0">✓</span>
                  <span className="text-sm text-foreground">Reports are moderated within 24h</span>
                </li>
              </ul>
            </div>

            {/* Tip Card */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h4 className="text-sm font-bold text-foreground mb-2">Tip</h4>
              <p className="text-sm text-foreground">
                Resources with full course code and year get 3+ more downloads.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
