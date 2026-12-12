import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import EventCard from "../components/EventCard";

export default function SavedPage() {
  const { getSavedEvents } = useEvents();
  const saved = getSavedEvents();

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4">
      <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">Saved events</h1>

      {saved.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-600 mb-3">Nothing saved yet.</p>
          <Link to="/" className="text-indigo-600 hover:underline">
            Browse events
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {saved.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </main>
  );
}