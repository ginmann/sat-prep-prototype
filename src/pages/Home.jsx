import { Link } from 'react-router-dom';
import { courses, progressData } from '../data/mockData';

const Home = () => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Welcome Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to SAT Prep!
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Master the SAT with personalized learning paths and practice tests
        </p>
        <Link
          to="/courses"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Continue Learning
        </Link>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {courses.map((course) => {
          const progress = progressData[course.id];
          return (
            <div key={course.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <div className={`w-4 h-4 rounded-full ${course.color} mr-3`}></div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {course.title}
                </h3>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{progress.overall}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${course.color}`}
                    style={{ width: `${progress.overall}%` }}
                  ></div>
                </div>
              </div>

              <div className="text-sm text-gray-600">
                <p className="mb-2">
                  <span className="font-medium">Target Score:</span> {progress.targetScore}
                </p>
                <p>
                  <span className="font-medium">Latest Score:</span> {progress.recentScores[progress.recentScores.length - 1]}
                </p>
              </div>

              <Link
                to={`/practice/${course.id}`}
                className="block mt-4 text-center bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors"
              >
                Practice {course.title}
              </Link>
            </div>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Learning Journey</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">18</div>
            <div className="text-gray-600">Lessons Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">156</div>
            <div className="text-gray-600">Questions Practiced</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">85%</div>
            <div className="text-gray-600">Average Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">12</div>
            <div className="text-gray-600">Study Days</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
