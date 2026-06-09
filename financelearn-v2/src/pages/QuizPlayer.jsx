import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { quizzes } from "../data/quizzes";

const QuizPlayer = () => {
  const { id } = useParams();
  const quiz = quizzes.find((q) => q.id === parseInt(id));

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quiz?.timeLimit ?? 300);

  const submit = useCallback(() => setSubmitted(true), []);

  useEffect(() => {
    if (submitted || !quiz) return;
    if (timeLeft <= 0) { submit(); return; }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, submitted, quiz, submit]);

  if (!quiz) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Quiz Not Found</h2>
        <Link to="/quiz" className="text-green-500 hover:underline">Back to Quizzes</Link>
      </div>
    );
  }

  const question = quiz.questions[current];
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");

  // ── Results screen ──────────────────────────────────────────────────────────
  if (submitted) {
    const score = quiz.questions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0),
      0
    );
    const pct = Math.round((score / quiz.questions.length) * 100);

    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 text-center">
          <div className="text-5xl mb-3">
            {pct >= 70 ? "🎉" : pct >= 40 ? "👍" : "📚"}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {pct >= 70 ? "Great job!" : pct >= 40 ? "Good effort!" : "Keep practising!"}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            You scored {score} out of {quiz.questions.length} ({pct}%)
          </p>

          {/* Per-question review */}
          <div className="space-y-4 text-left mb-6">
            {quiz.questions.map((q, i) => {
              const chosen = answers[q.id];
              const correct = chosen === q.correct;
              return (
                <div key={q.id} className={`p-4 rounded-xl border ${correct ? "border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20" : "border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20"}`}>
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                    {i + 1}. {q.text}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Your answer: <span className={correct ? "text-green-600 dark:text-green-400 font-medium" : "text-red-600 dark:text-red-400 font-medium"}>
                      {chosen !== undefined ? q.options[chosen] : "Not answered"}
                    </span>
                  </p>
                  {!correct && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      Correct: <span className="text-green-600 dark:text-green-400 font-medium">{q.options[q.correct]}</span>
                    </p>
                  )}
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 italic">{q.explanation}</p>
                </div>
              );
            })}
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => { setAnswers({}); setCurrent(0); setSubmitted(false); setTimeLeft(quiz.timeLimit); }}
              className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg text-sm transition-colors"
            >
              Retry Quiz
            </button>
            <Link to="/quiz" className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-5 py-2 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              All Quizzes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Quiz screen ─────────────────────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-bold text-gray-900 dark:text-white">{quiz.title}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Question {current + 1} of {quiz.questions.length}
          </p>
        </div>
        <div className={`text-lg font-mono font-bold ${timeLeft < 60 ? "text-red-500" : "text-green-500"}`}>
          {mins}:{secs}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full mb-6">
        <div
          className="h-2 bg-green-500 rounded-full transition-all"
          style={{ width: `${((current + 1) / quiz.questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
        <p className="text-base font-medium text-gray-900 dark:text-white mb-5">
          {question.text}
        </p>

        <div className="space-y-3">
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: i }))}
              className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors ${
                answers[question.id] === i
                  ? "border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-medium"
                  : "border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-green-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <span className="mr-2 font-medium">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          ))}
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
            disabled={current === 0}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm text-gray-700 dark:text-gray-300 disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Previous
          </button>

          {current < quiz.questions.length - 1 ? (
            <button
              onClick={() => setCurrent((c) => c + 1)}
              className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm transition-colors"
            >
              Next
            </button>
          ) : (
            <button
              onClick={submit}
              className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-colors"
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizPlayer;
