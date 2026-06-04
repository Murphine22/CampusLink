'use client';

interface ResourceCardProps {
  courseCode: string;
  title: string;
  author: string;
  views: number;
  downloads: number;
}

export function ResourceCard({ courseCode, title, author, views, downloads }: ResourceCardProps) {
  return (
    <div className="bg-white border border-border rounded-lg p-5 hover:shadow-md transition-shadow">
      <div className="inline-block px-3 py-1 bg-green-100 text-primary text-xs font-semibold rounded-full mb-3">
        {courseCode}
      </div>
      <h3 className="font-bold text-foreground mb-2 text-sm">{title}</h3>
      <p className="text-muted-foreground text-xs mb-4">by {author}</p>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>👁 {views}</span>
        <span>⬇ {downloads}</span>
      </div>
    </div>
  );
}
