import { useState, useEffect } from "react";
import { usePreferences } from "../context/PreferencesContext";
import useWindowSize from "../hooks/useWindowSize";

const FitnessTracker = () => {
  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [workouts, setWorkouts] = useState([]);
  const { theme, unit, toggleTheme, toggleUnit } = usePreferences();
  const { width } = useWindowSize();

  // Load data from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("fitness-data"));
    if (stored) {
      setSteps(stored.steps || 0);
      setCalories(stored.calories || 0);
      setWorkouts(stored.workouts || []);
    }
  }, []);

  // Save data automatically
  useEffect(() => {
    localStorage.setItem("fitness-data", JSON.stringify({ steps, calories, workouts }));
  }, [steps, calories, workouts]);

  // Reminder every hour
  useEffect(() => {
    const interval = setInterval(() => {
      alert("⏰ Time to move! Take a short walk or stretch.");
    }, 3600000); // 1 hour

    return () => clearInterval(interval);
  }, []);

  const addWorkout = () => {
    const exercise = prompt("Enter exercise:");
    if (!exercise) return;
    setWorkouts([...workouts, { id: Date.now(), name: exercise }]);
  };

  return (
    <div
      className={`min-h-screen p-6 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">🏋️ Fitness Tracker</h1>

        {/* Preferences */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={toggleTheme}
            className="px-4 py-2 bg-blue-500 rounded text-white"
          >
            Toggle Theme
          </button>
          <button
            onClick={toggleUnit}
            className="px-4 py-2 bg-green-500 rounded text-white"
          >
            Switch to {unit === "metric" ? "Imperial" : "Metric"}
          </button>
        </div>

        {/* Layout based on screen size */}
        <div
          className={`grid gap-6 ${
            width < 768 ? "grid-cols-1" : "grid-cols-3"
          }`}
        >
          {/* Steps */}
          <div className="bg-white/20 backdrop-blur p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-2">Steps</h2>
            <p className="text-2xl">{steps}</p>
            <button
              onClick={() => setSteps(steps + 100)}
              className="mt-3 px-4 py-2 bg-purple-600 text-white rounded"
            >
              +100 Steps
            </button>
          </div>

          {/* Calories */}
          <div className="bg-white/20 backdrop-blur p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-2">Calories</h2>
            <p className="text-2xl">{calories} kcal</p>
            <button
              onClick={() => setCalories(calories + 50)}
              className="mt-3 px-4 py-2 bg-red-600 text-white rounded"
            >
              +50 Calories
            </button>
          </div>

          {/* Workouts */}
          <div className="bg-white/20 backdrop-blur p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-2">Workouts</h2>
            <ul className="mb-3">
              {workouts.map((w) => (
                <li key={w.id} className="border-b border-gray-300 py-1">
                  {w.name}
                </li>
              ))}
            </ul>
            <button
              onClick={addWorkout}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              Add Workout
            </button>
          </div>
        </div>

        {/* Units Info */}
        <div className="mt-6 text-center">
          <p>
            Current Units:{" "}
            <span className="font-semibold">
              {unit === "metric" ? "Kg / Km" : "Lb / Miles"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FitnessTracker;
