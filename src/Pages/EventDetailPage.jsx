import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { formatDate, formatTime, getStatus, isEnded } from "../utils/event";

export default function EventDetailPage() {
  const { id } = useParams();
  const { getEventById, savedIds, toggleSave, rsvp, cancelRsvp } = useEvents();
  const event = getEventById(id);

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  if (!event) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-600 mb-3">No event found.</p>
        <Link to="/" className="text-indigo-600 hover:underline">
          Back to events   
        </Link>
      </main>
    );
  }

  // The name this browser used to RSVP, if any.
  const myName = localStorage.getItem(`rsvp:${event.id}`) || "";
  const status = getStatus(event);
  const taken = event.attendees.length;
  const percent = Math.min(100, Math.round((taken / event.capacity) * 100));
  const isSaved = savedIds.includes(event.id); 

  function handleConfirm(e) {
    e.preventDefault();
    const result = rsvp(event.id, name);
    if (result === true) {
      localStorage.setItem(`rsvp:${event.id}`, name.trim()); 
      setShowForm(false);
      setName("");
      setError("");
    } else {
      setError(result);
    }
  }

  function handleCancelRsvp() {
    const result = cancelRsvp(event.id, myName);
    if (result === true) {
      localStorage.removeItem(`rsvp:${event.id}`);
      setError("");
    } else {
      setError(result);
    }
  }

  function renderRsvp() {
    if (isEnded(event)) {
      return <p className="text-sm text-slate-600">This event has ended.</p>;
    }

    if (myName) {
      return (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-emerald-700 bg-emerald-50 rounded-lg p-3">
            You're going, {myName}.
          </p>
          <button
            onClick={handleCancelRsvp}
            className="px-4 py-2 text-sm border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            Cancel RSVP
          </button>
        </div>
      );
    }

    if (status === "full") {
      return (
        <button
          disabled
          className="w-full px-4 py-2 text-sm rounded-lg bg-slate-200 text-slate-500 cursor-not-allowed"
        >
          This event is full
        </button>
      );
    }

    if (showForm) {
      return (
        <form onSubmit={handleConfirm} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Your name</span>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setError("");
              }}
              className="px-4 py-2 text-sm border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
            >
              Confirm RSVP
            </button>
          </div>
        </form>
      );
    }

    return (
      <button
        onClick={() => setShowForm(true)}
        className="w-full px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
      >
        RSVP
      </button>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <Link to="/" className="text-sm text-indigo-600 hover:underline">
        ← Back to events
      </Link> 

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start"> 
        <section className="lg:col-span-2 flex flex-col gap-4">
          <span className="self-start text-xs bg-slate-100 text-slate-700 rounded-full px-2 py-0.5 capitalize">
            {event.category}
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">{event.title}</h1>
          <p className="text-sm text-slate-600">
            {formatDate(event.date)} · {formatTime(event.startTime)} · {event.location}
          </p>
          <p className="text-sm text-slate-600">
            Hosted by {event.organizerName} · {event.price === "free" ? "Free" : "Paid"}
          </p>
          <div className="border-t border-slate-200 pt-4">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">About this event</h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>
        </section>

        <aside className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4 lg:sticky lg:top-24">
          <div>
            <div className="flex justify-between items-center text-sm text-slate-600 mb-2">
              <span>
                {taken} of {event.capacity} spots taken
              </span>
              {status === "almost-full" && (
                <span className="text-xs rounded-full px-2 py-0.5 bg-amber-100 text-amber-800">
                  Almost full
                </span>
              )}
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600" style={{ width: `${percent}%` }} />
            </div>
          </div>

          {renderRsvp()}
          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            onClick={() => toggleSave(event.id)}
            aria-pressed={isSaved}
            className="w-full px-4 py-2 text-sm rounded-lg border border-slate-300 hover:bg-slate-50 cursor-pointer"
          >
            {isSaved ? "Saved" : "Save"} 
          </button>
        </aside>
      </div>
    </main>
  );
}