import { Link } from 'react-router-dom';
import { courses } from '../data/mockData';

const Courses = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          SAT Courses
        </h1>
        <p className="text-xl text-gray-600">
          Choose a section to start your learning journey
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className={`${course.color} p-6 text-white`}>
              <h2 className="text-2xl font-bold mb-2">{course.title}</h2>
              <p className="text-lg opacity-90">{course.description}</p>
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
                  <div
                    className="bg-white h-2 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Topics</h3>
              <div className="space-y-4">
                {course.topics.map((topic) => (
                  <div key={topic.id} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {topic.title}
                    </h4>
                    <p className="text-sm text-gray-600 mb-3">
                      {topic.description}
                    </p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm text-gray-500">
                        {topic.completed}/{topic.lessons} lessons completed
                      </span>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${(topic.completed / topic.lessons) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <Link
                      to={`/lesson/${course.id}/${topic.id}/1`}
                      className="block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                    >
                      Start Lesson
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Practice Section */}
      <div className="mt-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready for Practice?</h2>
        <p className="text-xl mb-6 opacity-90">
          Test your knowledge with our practice questions
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/practice/math"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Practice Math
          </Link>
          <Link
            to="/practice/reading"
            className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Practice Reading
          </Link>
          <Link
            to="/practice/writing"
            className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Practice Writing
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Courses;
