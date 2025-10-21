import { useParams, Link } from 'react-router-dom';
import { lessons } from '../data/mockData';

const Lesson = () => {
  const { courseId, topicId, lessonId } = useParams();
  const lesson = lessons[topicId]?.[lessonId - 1];

  if (!lesson) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Lesson Not Found</h1>
        <Link to="/courses" className="text-blue-600 hover:underline">
          Return to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Link to="/courses" className="hover:text-blue-600">
            Courses
          </Link>
          <span>›</span>
          <span className="capitalize">{courseId}</span>
          <span>›</span>
          <span className="capitalize">{topicId}</span>
          <span>›</span>
          <span className="text-gray-900 font-medium">Lesson {lessonId}</span>
        </div>
      </nav>

      {/* Lesson Content */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          {lesson.title}
        </h1>
        
        <div className="prose max-w-none mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            {lesson.content}
          </p>
        </div>

        {/* Examples */}
        {lesson.examples && lesson.examples.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Examples
            </h2>
            <div className="space-y-6">
              {lesson.examples.map((example, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Problem {index + 1}:
                    </h3>
                    <p className="text-gray-700 font-medium">
                      {example.problem}
                    </p>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Solution:</h4>
                    <p className="text-green-700 font-medium">
                      {example.solution}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Explanation:</h4>
                    <p className="text-gray-700">
                      {example.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <Link
          to="/courses"
          className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
        >
          Back to Courses
        </Link>
        
        <Link
          to={`/practice/${courseId}`}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Take Quiz
        </Link>
      </div>
    </div>
  );
};

export default Lesson;
