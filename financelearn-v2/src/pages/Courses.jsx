import { useState } from "react";
import { Link } from "react-router-dom";
import { courses, categories, levels } from "../data/courses";

const CourseCard = ({ course }) => (
  <Link
    to={`/course/${course.id}`}
    className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 dark:border-gray-700 group"
  >
    <div className="relative h-40 overflow-hidden">
      <img
        src={course.thumbnail}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        alt={course.title}
      />
      {!course.isFree && (
        <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
          Premium
        </span>
      )}
    </div>
    <div className="p-4">
      <span className="text-xs bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full">
        {course.category}
      </span>
      <h3 className="mt-2 font-semibold text-gray-900 dark:text-white text-sm line-clamp-2">
        {course.title}
      </h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
        {course.description}
      </p>
      <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>{course.level} • {course.duration}</span>
        <span>⭐ {course.rating}</span>
      </div>
      <div className="mt-3 text-xs text-gray-400 dark:text-gray-500">
        {course.students.toLocaleString()} students
      </div>
    </div>
  </Link>
);

const Courses = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");

  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || c.category === category;
    const matchLevel = level === "All" || c.level === level;
    return matchSearch && matchCat && matchLevel;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900 dark:text-white">
        All Courses
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        Explore courses on budgeting, investing, credit management, and more.
      </p>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[200px] px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none"
        >
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none"
        >
          {levels.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {filtered.length} course{filtered.length !== 1 ? "s" : ""} found
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-lg font-medium">No courses found</p>
          <p className="text-sm mt-1">Try a different search or filter</p>
        </div>
      )}
    </div>
  );
};

export default Courses;
