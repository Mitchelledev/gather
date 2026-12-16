import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { todayKey } from "../utils/event";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPage() {
  const { events } = useEvents();
  const now = new Date();
  const [view, setView] = useState({ year: now.getFullYear(), month: now.getMonth() });

  const firstDay = new Date(view.year, view.month, 1);
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const monthPrefix = `${view.year}-${String(view.month + 1).padStart(2, "0")}`;
  const today = todayKey();

  // Empty cells before day 1, then the days of the month.
  const cells = [
    ...Array.from({ length: firstDay.getDay() }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  function shiftMonth(delta) {
    const d = new Date(view.year, view.month + delta, 1);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => shiftMonth(-1)}
          className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white hover:bg-slate-50 cursor-pointer"
        >
          ←
        </button>
        <h1 className="text-xl sm:text-2xl font-semibold text-slate-900">
          {firstDay.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </h1>
        <button
          onClick={() => shiftMonth(1)}
          className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white hover:bg-slate-50 cursor-pointer"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        {weekdays.map((w) => (
          <div key={w} className="bg-white text-xs text-slate-500 text-center py-2">
            {w}
          </div>
        ))}

        {cells.map((day, i) => {
          if (day === null) {
            return <div key={`empty-${i}`} className="bg-slate-50 min-h-[5rem]" />;
          }

          const key = `${monthPrefix}-${String(day).padStart(2, "0")}`;
          const dayEvents = events.filter((e) => e.date === key);
          const isToday = key === today;

          return (
            <div key={key} className="bg-white min-h-[5rem] p-1 flex flex-col gap-1">
              <span
                className={`text-xs self-start w-6 h-6 flex items-center justify-center rounded-full ${
                  isToday ? "bg-indigo-600 text-white" : "text-slate-500"
                }`}
              >
                {day}
              </span>
              {dayEvents.map((e) => (
                <Link
                  key={e.id}
                  to={`/events/${e.id}`}
                  className="text-xs truncate rounded px-1 bg-indigo-50 text-indigo-700 hover:underline"
                >
                  {e.title}
                </Link>
              ))}
            </div>
          );
        })}
      </div>
    </main>
  );
}