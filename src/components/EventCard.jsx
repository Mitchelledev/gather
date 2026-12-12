import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { formatDate, formatTime, getStatus } from "../utils/event";

export default function EventCard({ event }) {
  const { savedIds, toggleSave } = useEvents();
  const isSaved = savedIds.includes(event.id);
  const status = getStatus(event);

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <span className="text-xs font-medium text-indigo-700 bg-indigo-50 rounded-lg px-2 py-1">
          {formatDate(event.date)}
        </span>
        <button
          onClick={() => toggleSave(event.id)}
          aria-pressed={isSaved}
          className="text-sm text-indigo-600 hover:underline cursor-pointer"
        >
          {isSaved ? "Saved" : "Save"}
        </button>
      </div>

      <Link to={`/events/${event.id}`} className="font-semibold text-slate-900 hover:underline">
        {event.title}
      </Link>

      <p className="text-sm text-slate-500">
        {formatTime(event.startTime)} · {event.location}
      </p>

      <div className="mt-auto flex justify-between items-center gap-2">
        <span className="text-xs text-slate-600 bg-slate-100 rounded-full px-2 py-0.5 capitalize">
          {event.category}
        </span>
        {status === "almost-full" && (
          <span className="text-xs rounded-full px-2 py-0.5 bg-amber-100 text-amber-800">
            Almost full
          </span>
        )}
        {status === "full" && (
          <span className="text-xs rounded-full px-2 py-0.5 bg-slate-200 text-slate-700">
            Full
          </span>
        )}
      </div>
    </article>
  );
}