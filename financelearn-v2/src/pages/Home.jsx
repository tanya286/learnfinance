import { Link } from "react-router-dom";
import { useRef } from "react";
import { courses } from "../data/courses";

// ── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => (
  <section className="relative w-full h-[260px] md:h-[380px] rounded-2xl overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200"
      className="w-full h-full object-cover"
      alt="hero"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
      <div className="px-6 md:px-12 max-w-xl text-white">
        <h1 className="text-2xl md:text-4xl font-bold mb-3">
          Learn Smart Investing
        </h1>
        <p className="text-sm md:text-base mb-4 opacity-90">
          Master stocks, mutual funds, budgeting and wealth building
        </p>
        <Link
          to="/courses"
          className="inline-block bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg text-sm md:text-base transition-colors"
        >
          Start Learning
        </Link>
      </div>
    </div>
  </section>
);

// ── Course Card ───────────────────────────────────────────────────────────────
const CourseCard = ({ course, showProgress }) => (
  <Link
    to={`/course/${course.id}`}
    className="min-w-[180px] md:min-w-[220px] bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group flex-shrink-0"
  >
    <div className="relative h-28 md:h-36 overflow-hidden">
      <img
        src={course.thumbnail}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        alt={course.title}
      />
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
        <span className="text-white text-xl">▶</span>
      </div>
      {!course.isFree && (
        <span className="absolute top-2 right-2 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full">
          Premium
        </span>
      )}
    </div>
    <div className="p-2 md:p-3">
      <h3 className="text-xs md:text-sm font-medium line-clamp-2 text-gray-900 dark:text-white">
        {course.title}
      </h3>
      <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 mt-1">
        {course.level} • {course.duration}
      </p>
      {showProgress && (
        <div className="mt-2 h-[3px] bg-gray-200 dark:bg-gray-700 rounded">
          <div className="h-[3px] bg-green-500 rounded w-[60%]" />
        </div>
      )}
    </div>
  </Link>
);

// ── Course Row ────────────────────────────────────────────────────────────────
const CourseRow = ({ title, items, showProgress }) => {
  const ref = useRef();
  const scroll = (dir) =>
    ref.current.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" });

  return (
    <section className="relative">
      <div className="flex justify-between items-center mb-3 px-1">
        <h2 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
        <Link to="/courses" className="text-sm text-green-500 hover:underline">View All</Link>
      </div>
      <button
        onClick={() => scroll("left")}
        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow rounded-full w-8 h-8 items-center justify-center hover:scale-110 transition-transform"
      >❮</button>
      <div ref={ref} className="flex gap-3 overflow-x-auto scrollbar-hide px-1">
        {items.map((c) => <CourseCard key={c.id} course={c} showProgress={showProgress} />)}
      </div>
      <button
        onClick={() => scroll("right")}
        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow rounded-full w-8 h-8 items-center justify-center hover:scale-110 transition-transform"
      >❯</button>
    </section>
  );
};

// ── Why Choose ────────────────────────────────────────────────────────────────
const features = [
  { icon: "🎓", title: "Expert-Led Courses", desc: "Learn from certified finance professionals." },
  { icon: "🌐", title: "India-Focused Content", desc: "Covers SEBI, RBI, tax laws, and local schemes." },
  { icon: "📱", title: "Learn Anywhere", desc: "Mobile-friendly platform, learn at your pace." },
  { icon: "🏆", title: "Quizzes & Certificates", desc: "Test knowledge and earn completion badges." },
  { icon: "💬", title: "Hindi & English", desc: "Multi-language content for all learners." },
  { icon: "₹", title: "Free Courses", desc: "Start learning without spending a rupee." },
];

const WhyChoose = () => (
  <section className="py-6">
    <h2 className="text-xl md:text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
      Why Choose FinanceLearn?
    </h2>
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
      {features.map((f) => (
        <div key={f.title} className="p-5 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="text-2xl mb-2">{f.icon}</div>
          <h3 className="font-semibold mb-1 text-gray-900 dark:text-white">{f.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

// ── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  { name: "Priya S.", role: "Software Engineer", text: "I finally understand how to invest my savings. The SIP course changed how I think about money." },
  { name: "Rahul M.", role: "College Student", text: "The budgeting course helped me stop living paycheck to paycheck. Highly recommend!" },
  { name: "Anita K.", role: "Homemaker", text: "Simple language, real examples. I learned more here than in any book." },
];

const Testimonials = () => (
  <section className="py-6">
    <h2 className="text-xl md:text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
      What Our Learners Say
    </h2>
    <div className="grid md:grid-cols-3 gap-4">
      {testimonials.map((t) => (
        <div key={t.name} className="p-5 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 italic">"{t.text}"</p>
          <div>
            <p className="font-semibold text-sm text-gray-900 dark:text-white">{t.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{t.role}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

// ── CTA ───────────────────────────────────────────────────────────────────────
const CTA = () => (
  <section className="mt-4">
    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-green-500 to-emerald-600 text-white">
      <div className="px-6 md:px-12 py-10 md:py-14 text-center">
        <h2 className="text-xl md:text-3xl font-bold mb-3">
          Ready to Transform Your Financial Future?
        </h2>
        <p className="text-sm md:text-base opacity-90 mb-6 max-w-2xl mx-auto">
          Join thousands of learners who have already started their journey to financial independence.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/courses" className="bg-white text-green-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Browse Courses
          </Link>
          <Link to="/signup" className="border border-white px-6 py-2 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
            Sign Up Free
          </Link>
        </div>
      </div>
    </div>
  </section>
);

// ── Home Page ─────────────────────────────────────────────────────────────────
const Home = () => (
  <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-10">
    <Hero />
    <CourseRow title="Continue Learning" items={courses.slice(0, 4)} showProgress />
    <CourseRow title="Popular Courses" items={courses} />
    <CourseRow title="Free Courses" items={courses.filter((c) => c.isFree)} />
    <WhyChoose />
    <Testimonials />
    <CTA />
  </div>
);

export default Home;
