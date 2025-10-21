import { useParams, Link } from 'react-router-dom';
import { practiceQuestions } from '../data/mockData';

const Explanations = () => {
  const { section } = useParams();
  const questions = practiceQuestions[section] || [];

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

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 capitalize">
          {section} Explanations
        </h1>
        <p className="text-gray-600">
          Review the correct answers and explanations for all questions
        </p>
      </div>

      {/* Questions */}
      <div className="space-y-8">
        {questions.map((question, index) => (
          <div key={question.id} className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Question {index + 1}
                </h2>
                <span className="text-sm text-gray-500">
                  ID: {question.id}
                </span>
              </div>
              
              <p className="text-lg text-gray-800 mb-6">
                {question.question}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {question.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === question.correct;
                const optionClass = isCorrect
                  ? "p-4 rounded-lg border-2 border-green-500 bg-green-50 text-green-800 font-semibold"
                  : "p-4 rounded-lg border-2 border-gray-200 bg-gray-50 text-gray-600";
                
                return (
                  <div key={optionIndex} className={optionClass}>
                    <div className="flex items-center">
                      {isCorrect && (
                        <span className="text-green-600 font-bold mr-3">✓</span>
                      )}
                      {option}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Explanation */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold text-blue-900 mb-2">Explanation:</h3>
              <p className="text-blue-800">
                {question.explanation}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="mt-12 flex justify-center space-x-4">
        <Link
          to={`/practice/${section}`}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Practice Again
        </Link>
        <Link
          to="/courses"
          className="bg-gray-200 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
        >
          Back to Courses
        </Link>
      </div>

      {/* Study Tips */}
      <div className="mt-12 bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">Study Tips</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">General Strategies:</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Read questions carefully</li>
              <li>• Eliminate obviously wrong answers</li>
              <li>• Manage your time effectively</li>
              <li>• Review your mistakes</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Practice Regularly:</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Take practice tests weekly</li>
              <li>• Focus on weak areas</li>
              <li>• Track your progress</li>
              <li>• Stay consistent</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explanations;
