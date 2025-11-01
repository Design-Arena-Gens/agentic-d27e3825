'use client';

import { useState } from 'react';

interface ScheduleDay {
  day: number;
  topic: string;
  description: string;
  tasks: string[];
}

export default function Home() {
  const [topic, setTopic] = useState('');
  const [days, setDays] = useState('');
  const [schedule, setSchedule] = useState<ScheduleDay[]>([]);
  const [loading, setLoading] = useState(false);

  const generateSchedule = async () => {
    if (!topic.trim() || !days.trim()) {
      alert('Please enter both topic and number of days');
      return;
    }

    const numDays = parseInt(days);
    if (isNaN(numDays) || numDays < 1 || numDays > 365) {
      alert('Please enter a valid number of days (1-365)');
      return;
    }

    setLoading(true);

    // Simulate AI generation with intelligent scheduling
    setTimeout(() => {
      const newSchedule = createLearningSchedule(topic, numDays);
      setSchedule(newSchedule);
      setLoading(false);
    }, 1000);
  };

  const createLearningSchedule = (subject: string, totalDays: number): ScheduleDay[] => {
    const scheduleData: ScheduleDay[] = [];

    // Define learning phases
    const phases = [
      { name: 'Foundation & Basics', percentage: 0.25 },
      { name: 'Core Concepts', percentage: 0.30 },
      { name: 'Advanced Topics', percentage: 0.25 },
      { name: 'Practice & Mastery', percentage: 0.20 }
    ];

    let currentDay = 1;

    phases.forEach((phase, phaseIndex) => {
      const phaseDays = Math.round(totalDays * phase.percentage) || 1;
      const daysInPhase = phaseIndex === phases.length - 1
        ? totalDays - currentDay + 1
        : phaseDays;

      for (let i = 0; i < daysInPhase && currentDay <= totalDays; i++) {
        const dayInPhase = i + 1;
        const phaseProgress = (dayInPhase / daysInPhase) * 100;

        scheduleData.push({
          day: currentDay,
          topic: `${phase.name} - Day ${dayInPhase}`,
          description: generateDescription(subject, phase.name, phaseProgress),
          tasks: generateTasks(subject, phase.name, dayInPhase, phaseProgress)
        });

        currentDay++;
      }
    });

    return scheduleData;
  };

  const generateDescription = (subject: string, phase: string, progress: number): string => {
    const descriptions: Record<string, string[]> = {
      'Foundation & Basics': [
        `Introduction to ${subject} fundamentals and key terminology`,
        `Building your foundational knowledge in ${subject}`,
        `Understanding the basic principles of ${subject}`
      ],
      'Core Concepts': [
        `Exploring essential ${subject} concepts and methodologies`,
        `Deep dive into core ${subject} principles`,
        `Mastering the main components of ${subject}`
      ],
      'Advanced Topics': [
        `Advanced ${subject} techniques and strategies`,
        `Complex problem-solving in ${subject}`,
        `Expert-level ${subject} concepts and applications`
      ],
      'Practice & Mastery': [
        `Real-world ${subject} projects and practice`,
        `Consolidating your ${subject} knowledge`,
        `Advanced practice and skill refinement in ${subject}`
      ]
    };

    const phaseDescriptions = descriptions[phase] || descriptions['Foundation & Basics'];
    const index = Math.floor(progress / 33) % phaseDescriptions.length;
    return phaseDescriptions[index];
  };

  const generateTasks = (subject: string, phase: string, dayInPhase: number, progress: number): string[] => {
    const taskTemplates: Record<string, string[][]> = {
      'Foundation & Basics': [
        ['Read introductory material', 'Watch tutorial videos', 'Take notes on key concepts'],
        ['Review fundamental terminology', 'Complete beginner exercises', 'Create a concept map'],
        ['Practice basic examples', 'Join online community', 'Set up learning environment']
      ],
      'Core Concepts': [
        ['Study intermediate concepts', 'Work on guided projects', 'Practice problem-solving'],
        ['Deep dive into specific topics', 'Complete practice exercises', 'Review and summarize'],
        ['Build small projects', 'Engage with learning resources', 'Test your understanding']
      ],
      'Advanced Topics': [
        ['Explore advanced techniques', 'Tackle challenging problems', 'Research best practices'],
        ['Study complex scenarios', 'Implement advanced solutions', 'Analyze case studies'],
        ['Work on advanced projects', 'Experiment with new approaches', 'Review expert materials']
      ],
      'Practice & Mastery': [
        ['Build comprehensive project', 'Apply all learned concepts', 'Refine your skills'],
        ['Create portfolio pieces', 'Practice under constraints', 'Review and optimize'],
        ['Final project work', 'Consolidate knowledge', 'Plan next learning steps']
      ]
    };

    const phaseTasks = taskTemplates[phase] || taskTemplates['Foundation & Basics'];
    const index = Math.floor(progress / 33) % phaseTasks.length;
    return phaseTasks[index].map(task => task.replace('${subject}', subject));
  };

  const downloadSchedule = () => {
    const scheduleText = schedule.map(day =>
      `Day ${day.day}: ${day.topic}\n${day.description}\nTasks:\n${day.tasks.map(t => `  • ${t}`).join('\n')}\n`
    ).join('\n');

    const blob = new Blob([scheduleText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${topic.replace(/\s+/g, '_')}_learning_schedule.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Learning Schedule Generator
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Create a personalized learning schedule for any topic
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 mb-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                What do you want to learn?
              </label>
              <input
                id="topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Python Programming, Digital Marketing, Guitar"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="days" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                How many days to reach your goal?
              </label>
              <input
                id="days"
                type="number"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                placeholder="e.g., 30"
                min="1"
                max="365"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            <button
              onClick={generateSchedule}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Generating Schedule...' : 'Generate My Learning Schedule'}
            </button>
          </div>
        </div>

        {schedule.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Your Personalized Schedule
              </h2>
              <button
                onClick={downloadSchedule}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                Download Schedule
              </button>
            </div>

            <div className="space-y-4">
              {schedule.map((day) => (
                <div
                  key={day.day}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition duration-200"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                        {day.day}
                      </div>
                    </div>
                    <div className="ml-4 flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {day.topic}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-3">
                        {day.description}
                      </p>
                      <div className="bg-gray-50 dark:bg-gray-700 rounded p-4">
                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Today's Tasks:
                        </h4>
                        <ul className="space-y-1">
                          {day.tasks.map((task, index) => (
                            <li
                              key={index}
                              className="text-sm text-gray-600 dark:text-gray-400 flex items-start"
                            >
                              <span className="text-indigo-600 mr-2">✓</span>
                              {task}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
