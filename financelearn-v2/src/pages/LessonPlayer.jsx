import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses";

const LessonPlayer = () => {
  const { courseId, lessonId } = useParams();
  const course = courses.find((c) => c.id === parseInt(courseId));
  const lessonIndex = course?.lessons.findIndex((l) => l.id === parseInt(lessonId)) ?? -1;
  const lesson = course?.lessons[lessonIndex];

  const prev = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const next = lessonIndex < (course?.lessons.length - 1) ? course.lessons[lessonIndex + 1] : null;

  if (!course || !lesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Lesson Not Found</h2>
        <Link to="/courses" className="text-green-500 hover:underline">Back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="grid md:grid-cols-3 gap-6">

        {/* Video + content */}
        <div className="md:col-span-2 space-y-4">

          {/* Video placeholder */}
          <div className="bg-black rounded-xl aspect-video flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-5xl mb-3">▶</div>
              <p className="text-sm opacity-70">Video: {lesson.title}</p>
              <p className="text-xs opacity-50 mt-1">{lesson.duration}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-green-500 font-medium mb-1">{course.title}</p>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{lesson.title}</h1>
          </div>

          {/* Notes area */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white text-sm">My Notes</h3>
            <textarea
              rows={4}
              placeholder="Write your notes here..."
              className="w-full text-sm bg-transparent text-gray-700 dark:text-gray-300 resize-none focus:outline-none placeholder-gray-400"
            />
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            {prev ? (
              <Link
                to={`/lesson/${course.id}/${prev.id}`}
                className="text-sm text-green-500 hover:underline"
              >
                ← {prev.title}
              </Link>
            ) : <div />}
            {next ? (
              <Link
                to={`/lesson/${course.id}/${next.id}`}
                className="text-sm text-green-500 hover:underline"
              >
                {next.title} →
              </Link>
            ) : (
              <Link to={`/course/${course.id}`} className="text-sm text-green-500 hover:underline">
                Back to Course →
              </Link>
            )}
          </div>
        </div>

        {/* Sidebar: lesson list */}
        <div className="md:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">
              Course Content
            </h3>
            <div className="space-y-1">
              {course.lessons.map((l, i) => (
                <Link
                  key={l.id}
                  to={`/lesson/${course.id}/${l.id}`}
                  className={`flex items-center gap-2 p-2 rounded-lg text-sm transition-colors ${
                    l.id === lesson.id
                      ? "bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 font-medium"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 text-[10px] flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="line-clamp-2">{l.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonPlayer;
