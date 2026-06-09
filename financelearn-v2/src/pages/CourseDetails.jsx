import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses";

const CourseDetails = () => {
  const { id } = useParams();
  const course = courses.find((c) => c.id === parseInt(id));

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Course Not Found</h2>
        <Link to="/courses" className="text-green-500 hover:underline">Browse all courses</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-8">

        {/* Left: course info */}
        <div className="md:col-span-2">
          <span className="text-xs bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full">
            {course.category}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold mt-2 mb-3 text-gray-900 dark:text-white">
            {course.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{course.description}</p>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
            <span>⭐ {course.rating} rating</span>
            <span>👥 {course.students.toLocaleString()} students</span>
            <span>🕒 {course.duration}</span>
            <span>📊 {course.level}</span>
          </div>

          {/* Curriculum */}
          <div>
            <h2 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
              Course Curriculum
            </h2>
            <div className="space-y-2">
              {course.lessons.map((lesson, i) => (
                <Link
                  key={lesson.id}
                  to={`/lesson/${course.id}/${lesson.id}`}
                  className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-green-400 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 text-xs flex items-center justify-center font-medium">
                      {i + 1}
                    </span>
                    <span className="text-sm text-gray-800 dark:text-gray-200 group-hover:text-green-600 transition-colors">
                      {lesson.title}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">{lesson.duration}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right: enroll card */}
        <div className="md:col-span-1">
          <div className="sticky top-24 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-5">
            <img
              src={course.thumbnail}
              className="w-full h-36 object-cover rounded-xl mb-4"
              alt={course.title}
            />
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {course.isFree ? (
                <span className="text-green-500">Free</span>
              ) : (
                <span>₹999</span>
              )}
            </div>
            <Link
              to={`/lesson/${course.id}/1`}
              className="block w-full text-center bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded-lg transition-colors mt-3"
            >
              {course.isFree ? "Start Learning" : "Enroll Now"}
            </Link>
            <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>✅ {course.lessons.length} lessons</li>
              <li>✅ {course.duration} total content</li>
              <li>✅ Certificate on completion</li>
              <li>✅ Lifetime access</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
