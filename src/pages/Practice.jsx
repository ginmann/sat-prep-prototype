import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { practiceQuestions } from '../data/mockData';

const Practice = () => {
  const { section } = useParams();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const questions = practiceQuestions[section] || [];
  const currentQ = questions[currentQuestion];

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    const newSelectedAnswers = { ...selectedAnswers, [questionIndex]: answerIndex };
    setSelectedAnswers(newSelectedAnswers);

    // Show immediate feedback
    const isCorrect = answerIndex === currentQ.correct;
    setShowFeedback({ ...showFeedback, [questionIndex]: isCorrect });

    // Update score
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowFeedback({});
    setQuizCompleted(false);
    setScore(0);
  };

  if (questions.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">No Questions Available</h1>
        <Link to="/courses" className="text-blue-600 hover:underline">
          Return to Courses
        </Link>
      </div>
    );
  }

  if (quizCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Quiz Complete!</h1>
          
          <div className="mb-8">
            <div className="text-6xl font-bold text-blue-600 mb-4">
              {score}/{questions.length}
            </div>
            <div className="text-2xl text-gray-700 mb-2">
              {percentage}% Correct
            </div>
            <div className={`text-lg font-semibold ${
              percentage >= 80 ? 'text-green-600' : 
              percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {percentage >= 80 ? 'Excellent!' : 
               percentage >= 60 ? 'Good job!' : 'Keep practicing!'}
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={resetQuiz}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Retake Quiz
            </button>
            <Link
              to={`/explanations/${section}`}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              View Explanations
            </Link>
            <Link
              to="/courses"
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Back to Courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-bold text-gray-900 capitalize">
            {section} Practice
          </h1>
          <span className="text-gray-600">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {currentQ.question}
        </h2>

        <div className="space-y-3">
          {currentQ.options.map((option, index) => {
            const isSelected = selectedAnswers[currentQuestion] === index;
            const isCorrect = index === currentQ.correct;
            const showFeedbackForThis = showFeedback[currentQuestion] !== undefined;
            
            let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-colors ";
            
            if (showFeedbackForThis) {
              if (isCorrect) {
                buttonClass += "border-green-500 bg-green-50 text-green-800";
              } else if (isSelected && !isCorrect) {
                buttonClass += "border-red-500 bg-red-50 text-red-800";
              } else {
                buttonClass += "border-gray-200 bg-gray-50 text-gray-600";
              }
            } else {
              buttonClass += isSelected 
                ? "border-blue-500 bg-blue-50 text-blue-800" 
                : "border-gray-200 hover:border-gray-300 hover:bg-gray-50";
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(currentQuestion, index)}
                className={buttonClass}
                disabled={showFeedbackForThis}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {showFeedback[currentQuestion] !== undefined && (
          <div className={`mt-6 p-4 rounded-lg ${
            showFeedback[currentQuestion] 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          }`}>
            <div className={`font-semibold ${
              showFeedback[currentQuestion] ? 'text-green-800' : 'text-red-800'
            }`}>
              {showFeedback[currentQuestion] ? '✓ Correct!' : '✗ Incorrect'}
            </div>
            <div className={`text-sm mt-1 ${
              showFeedback[currentQuestion] ? 'text-green-700' : 'text-red-700'
            }`}>
              {currentQ.explanation}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Score: {score}/{currentQuestion + 1}
        </div>
        
        {showFeedback[currentQuestion] !== undefined && (
          <button
            onClick={nextQuestion}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Practice;
