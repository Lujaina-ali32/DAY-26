import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import "./App.css";

const quotes = [
  "The Night of Decree is better than a thousand months.",
  "Seek Laylatul Qadr in the last ten nights of Ramadan.",
  "Small deeds done sincerely can lead to great rewards.",
  "Allah loves those who remember Him often.",
  "Increase your worship in the last nights of Ramadan."
];

const duas = [
  "Allahumma innaka afuwwun tuhibbul afwa fa'fu anni.",
  "O Allah accept my prayers and forgive my sins.",
  "O Allah grant peace to my heart and guidance.",
  "O Allah make this night a source of mercy.",
  "O Allah guide me to good deeds today."
];

function App() {
  const [day, setDay] = useState("");
  const [message, setMessage] = useState("");
  const [quote, setQuote] = useState("");
  const [dua, setDua] = useState("");
  const [rating, setRating] = useState(0);
  const [note, setNote] = useState(localStorage.getItem("note") || "");
  const [goal, setGoal] = useState(100);
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || {
      prayer: false,
      quran: false,
      dhikr: false,
      dua: false,
      charity: false
    }
  );
  const [tasbeeh, setTasbeeh] = useState(
    Number(localStorage.getItem("tasbeeh")) || 0
  );
  const [deeds, setDeeds] = useState(0);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [reminder, setReminder] = useState(false);

  const oddNights = [21, 23, 25, 27, 29];

  const checkNight = () => {
    if (oddNights.includes(Number(day))) {
      setMessage("🌙 Tonight could be Laylatul Qadr. Increase your worship!");
    } else {
      setMessage("✨ Keep worshipping. The blessed night may still come.");
    }
  };

  const toggleTask = (task) => {
    const updated = { ...tasks, [task]: !tasks[task] };
    setTasks(updated);
  };

  const progress =
    (Object.values(tasks).filter((task) => task).length /
      Object.keys(tasks).length) *
    100;

  const goalProgress = Math.min(100, Math.round((tasbeeh / goal) * 100));

  const resetAll = () => {
    setTasks({
      prayer: false,
      quran: false,
      dhikr: false,
      dua: false,
      charity: false
    });
    setTasbeeh(0);
    setRating(0);
    setNote("");
    setDeeds(0);
    setDua("");
  };

  const generateDua = () => {
    setDua(duas[Math.floor(Math.random() * duas.length)]);
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("tasbeeh", tasbeeh);
  }, [tasbeeh]);

  useEffect(() => {
    localStorage.setItem("note", note);
  }, [note]);

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      Swal.fire({
        title: "🎉 MashAllah!",
        text: "All Ibadah tasks completed!",
        icon: "success",
        confirmButtonColor: "#4ade80",
        timer: 2500,
        timerProgressBar: true
      });
    }
  }, [progress]);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-linear-to-br from-indigo-900 via-purple-900 to-pink-800">
      
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-50 animate-star"
            style={{
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 5 + 5}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative bg-white/30 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-6 w-full max-w-md sm:max-w-lg transition transform hover:scale-105">
        
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4 animate-bounce text-yellow-200 drop-shadow-lg">
          🌙 Laylatul Qadr Companion
        </h1>
        <p className="text-center font-semibold mb-4 text-lg text-white">{time}</p>

        <div className="grid grid-cols-5 gap-2 mb-4 text-center">
          {[21, 23, 25, 27, 29].map((n) => (
            <div key={n} className="p-2 rounded-xl bg-yellow-100/30 shadow hover:scale-110 transition transform text-indigo-900 font-semibold">
              🌙 {n}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <input
            type="number"
            placeholder="Enter Ramadan Day"
            className="border p-2 rounded w-full focus:ring-2 focus:ring-yellow-300 transition"
            value={day}
            onChange={(e) => setDay(e.target.value)}
          />
          <button
            onClick={checkNight}
            className="bg-linear-to-r from-pink-500 to-orange-500 text-white px-4 py-2 rounded-xl hover:scale-110 transition"
          >
            Check
          </button>
        </div>

        {message && (
          <p className="text-center text-green-400 mb-4 animate-pulse">{message}</p>
        )}

        <h2 className="font-semibold mb-2 text-center text-white">Ibadah Checklist</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          {Object.keys(tasks).map((task) => (
            <label key={task} className="flex gap-2 items-center bg-white/30 p-2 rounded-xl hover:bg-yellow-200 transition cursor-pointer text-white">
              <input type="checkbox" checked={tasks[task]} onChange={() => toggleTask(task)} />
              {task}
            </label>
          ))}
        </div>

        <div className="mb-6">
          <p className="text-sm mb-1 text-center text-white">Progress</p>
          <div className="w-full bg-gray-300/40 rounded-full h-3 overflow-hidden">
            <div className="bg-linear-to-r from-purple-400 to-pink-500 h-3 rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}></div>
          </div>
          <p className="text-center text-sm mt-1 text-white">{Math.round(progress)}% Completed</p>
        </div>

        <div className="text-center mb-6">
          <h2 className="font-semibold mb-2 text-white">📿 Tasbeeh Counter</h2>
          <p className="text-xl font-bold text-white">{tasbeeh}</p>
          <div className="flex justify-center gap-2 mt-2">
            <button
              onClick={() => setTasbeeh(tasbeeh + 1)}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg hover:scale-110 transition"
            >
              +1
            </button>
            <button
              onClick={() => setTasbeeh(0)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg hover:scale-110 transition"
            >
              Reset
            </button>
          </div>
          <p className="text-sm mt-1 text-white">Goal Progress: {goalProgress}%</p>
        </div>

        <div className="text-center mb-6">
          <h2 className="font-semibold mb-2 text-white">❤️ Good Deeds Counter</h2>
          <p className="text-2xl font-bold text-white">{deeds}</p>
          <button
            onClick={() => setDeeds(deeds + 1)}
            className="mt-2 bg-emerald-500 text-white px-4 py-2 rounded-lg hover:scale-110 transition"
          >
            Add Good Deed
          </button>
        </div>

        <div className="text-center mb-6">
          <button
            onClick={generateDua}
            className="bg-linear-to-r from-indigo-400 to-purple-500 text-white px-4 py-2 rounded-xl hover:scale-110 transition"
          >
            ✨ Generate Dua
          </button>
          {dua && <p className="mt-2 italic text-white">{dua}</p>}
        </div>

        <div className="text-center mb-6">
          <h2 className="font-semibold mb-2 text-white">⭐ Rate Your Night</h2>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                className={`cursor-pointer text-2xl transition ${rating >= star ? "text-yellow-400" : "text-gray-400"}`}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-semibold mb-2 text-white">📝 Personal Dua/Notes</h2>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write your dua..."
            className="w-full p-2 border rounded-xl"
          />
        </div>

        <div className="flex items-center justify-between bg-white/30 p-3 rounded-xl mb-6">
          <p className="text-white">🔔 Night Reminder</p>
          <input type="checkbox" checked={reminder} onChange={() => setReminder(!reminder)} />
        </div>

        <button
          onClick={resetAll}
          className="w-full bg-black text-white py-2 rounded-xl hover:opacity-80 transition mb-6"
        >
          Reset All
        </button>

        <div className="bg-LINEAR-to-r from-yellow-100/30 via-pink-100/30 to-purple-100/30 p-3 rounded-xl text-center text-sm italic animate-fade text-white">
          ✨ {quote}
        </div>

      </div>
    </div>
  );
}

export default App;