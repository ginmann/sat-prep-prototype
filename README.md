# SAT Prep Prototype

A modern React + Vite web application prototype for an SAT preparation and learning platform. This prototype demonstrates the main user experience and flow with static placeholder data.

## Features

- **Home Dashboard**: Welcome message with progress overview for each SAT section
- **Courses Page**: Interactive course listings with topics and lesson progress
- **Lesson Pages**: Detailed lesson content with examples and explanations
- **Practice Quizzes**: Interactive multiple-choice questions with immediate feedback
- **Explanations**: Detailed answer explanations and study tips
- **Progress Tracking**: Visual progress charts and performance analytics

## Tech Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   └── Navigation.jsx          # Main navigation component
├── pages/
│   ├── Home.jsx               # Dashboard/home page
│   ├── Courses.jsx            # Course listings
│   ├── Lesson.jsx             # Individual lesson content
│   ├── Practice.jsx           # Practice quiz interface
│   ├── Explanations.jsx       # Answer explanations
│   └── Progress.jsx           # Progress tracking
├── data/
│   └── mockData.js            # Static data for courses, lessons, questions
└── App.jsx                    # Main app component with routing
```

## Mock Data

The application uses static mock data including:
- 3 SAT sections (Math, Reading, Writing)
- Sample lessons with examples
- Practice questions with explanations
- Progress tracking data

## Design Features

- Clean, modern UI with Tailwind CSS
- Responsive design for all screen sizes
- Interactive elements with hover states
- Progress bars and visual feedback
- Color-coded sections for easy navigation

## Future Enhancements

This prototype can be extended with:
- User authentication and accounts
- Real database integration
- Advanced analytics and reporting
- Adaptive learning algorithms
- Mobile app development
- Social features and study groups
