import { Link } from "react-router-dom";
import { quizzes } from "../data/quizzes";

const difficultyColor = {
  Easy: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
  Medium: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400",
  Hard: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
};

const QuizDashboard = () => (
  <div className="max-w-4xl mx-auto px-4 py-8">
    <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900 dark:text-white">
      Quiz Dashboard
    </h1>
    <p className="text-gray-500 dark:text-gray-400 mb-8">
      Test your financial knowledge. Earn points and track your progress.
    </p>

    <div className="grid sm:grid-cols-2 gap-5">
      {quizzes.map((quiz) => (
        <div
          key={quiz.id}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between mb-2">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColor[quiz.difficulty]}`}>
              {quiz.difficulty}
            </span>
            <span className="text-xs text-gray-400 dark:text-gray-500">
              ⏱ {Math.floor(quiz.timeLimit / 60)} min
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white mt-2 mb-1">{quiz.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{quiz.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400 dark:text-gray-500">
              {quiz.questions.length} questions
            </span>
            <Link
              to={`/quiz/${quiz.id}`}
              className="bg-green-500 hover:bg-green-600 text-white text-sm px-4 py-1.5 rounded-lg transition-colors"
            >
              Start Quiz
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default QuizDashboard;
