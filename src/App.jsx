import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Lesson from './pages/Lesson';
import Practice from './pages/Practice';
import Explanations from './pages/Explanations';
import Progress from './pages/Progress';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/lesson/:courseId/:topicId/:lessonId" element={<Lesson />} />
            <Route path="/practice/:section" element={<Practice />} />
            <Route path="/explanations/:section" element={<Explanations />} />
            <Route path="/progress" element={<Progress />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
