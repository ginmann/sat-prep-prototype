import { Link } from 'react-router-dom';
import { courses, progressData } from '../data/mockData';

const Progress = () => {
  const getScoreColor = (score, target) => {
    const percentage = (score / target) * 100;
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Your Progress
        </h1>
        <p className="text-xl text-gray-600">
          Track your SAT preparation journey
        </p>
      </div>

      {/* Overall Progress Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {courses.map((course) => {
          const progress = progressData[course.id];
          const latestScore = progress.recentScores[progress.recentScores.length - 1];
          
          return (
            <div key={course.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className={`w-4 h-4 rounded-full ${course.color} mr-3`}></div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {course.title}
                </h3>
              </div>
              
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Overall Progress</span>
                  <span>{progress.overall}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${getProgressColor(progress.overall)}`}
                    style={{ width: `${progress.overall}%` }}
                  ></div>
                </div>
              </div>

              {/* Score Information */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Latest Score:</span>
                  <span className={`font-semibold ${getScoreColor(latestScore, progress.targetScore)}`}>
                    {latestScore}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Target Score:</span>
                  <span className="font-semibold text-gray-900">
                    {progress.targetScore}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Improvement:</span>
                  <span className={`font-semibold ${
                    latestScore > progress.recentScores[0] ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    +{latestScore - progress.recentScores[0]}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Analysis */}
      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {/* Strengths and Weaknesses */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Strengths & Weaknesses</h2>
          
          {courses.map((course) => {
            const progress = progressData[course.id];
            return (
              <div key={course.id} className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 capitalize">
                  {course.title}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-green-700 mb-2">Strengths</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {progress.strengths.map((strength, index) => (
                        <li key={index} className="flex items-center">
                          <span className="text-green-500 mr-2">✓</span>
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-red-700 mb-2">Areas to Improve</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {progress.weaknesses.map((weakness, index) => (
                        <li key={index} className="flex items-center">
                          <span className="text-red-500 mr-2">!</span>
                          {weakness}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Score Trends */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Score Trends</h2>
          
          {courses.map((course) => {
            const progress = progressData[course.id];
            const scores = progress.recentScores;
            const maxScore = Math.max(...scores, progress.targetScore);
            
            return (
              <div key={course.id} className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 capitalize">
                    {course.title}
                  </h3>
                  <span className="text-sm text-gray-500">
                    Last 5 attempts
                  </span>
                </div>
                
                <div className="space-y-2">
                  {scores.map((score, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-12 text-sm text-gray-600">
                        #{index + 1}
                      </div>
                      <div className="flex-1 mx-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${course.color}`}
                            style={{ width: `${(score / maxScore) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className={`w-16 text-sm font-medium ${getScoreColor(score, progress.targetScore)}`}>
                        {score}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Study Recommendations */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white mb-8">
        <h2 className="text-2xl font-bold mb-6">Study Recommendations</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-3">Focus Areas</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>• Spend more time on Geometry and Trigonometry</li>
              <li>• Practice Science and History passages</li>
              <li>• Review Style and Organization concepts</li>
              <li>• Take full-length practice tests weekly</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Next Steps</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>• Complete remaining lessons in weak areas</li>
              <li>• Schedule regular practice sessions</li>
              <li>• Review explanations for missed questions</li>
              <li>• Set specific score goals for each section</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="text-center">
        <div className="flex justify-center space-x-4">
          <Link
            to="/courses"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Continue Learning
          </Link>
          <Link
            to="/practice/math"
            className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Practice Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Progress;
