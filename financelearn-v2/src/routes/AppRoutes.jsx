import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Courses from "../pages/Courses";
import CourseDetails from "../pages/CourseDetails";
import LessonPlayer from "../pages/LessonPlayer";
import QuizDashboard from "../pages/QuizDashboard";
import QuizPlayer from "../pages/QuizPlayer";
import Policies from "../pages/Policies";
import PolicyDetails from "../pages/PolicyDetails";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import NotFound from "../pages/NotFound";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/courses" element={<Courses />} />
    <Route path="/course/:id" element={<CourseDetails />} />
    <Route path="/lesson/:courseId/:lessonId" element={<LessonPlayer />} />
    <Route path="/quiz" element={<QuizDashboard />} />
    <Route path="/quiz/:id" element={<QuizPlayer />} />
    <Route path="/policies" element={<Policies />} />
    <Route path="/policy/:id" element={<PolicyDetails />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
