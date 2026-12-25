export type CourseLevel = "beginner" | "intermediate" | "advanced";
export type FileTab = "html" | "css" | "js";
export interface StarterFiles {
  html: string;
  css: string;
  js: string;
}

export interface Course {
  id: number;
  title: string;
  level: CourseLevel;
  rating: string;
  description: string;
  hours: number;
  projects: number;
  starterFiles: StarterFiles;
}
