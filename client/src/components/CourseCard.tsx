import type { Course } from "../types/course";

interface CourseCardProps {
  course: Course;
  onStartCourse: (course: Course) => void;
}
export function CourseCard({ course, onStartCourse }: CourseCardProps) {
  return (
    <article className="course-card">
      <div className="card-header">
        <span className={`course-level level-${course.level}`}>
          {course.level}
        </span>
        <span className="card-rating">&#9733; {course.rating}</span>
      </div>
      <h3 className="course-title">{course.title}</h3>
      <p className="course-description">{course.description}</p>
      <div className="card-meta">
        <span>&#9201; {course.hours} Hours</span>
        <span>&#124;</span>
        <span>&#128194; {course.projects} Projects</span>
      </div>
      <button
        type="button"
        className="btn-primary view-course"
        onClick={() => onStartCourse(course)}
      >
        Start Course &#9654;
      </button>
    </article>
  );
}
