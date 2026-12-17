import { useState } from "react";
import { useEvents } from "../context/EventsContext";
import EventCard from "../components/EventCard"; 

const categories = ["all", "music", "tech", "food", "art", "community", "sports"];

export default function BrowsePage() {
  const { searchEvents, sortEvents } = useEvents();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("soonest");

  const matched = searchEvents(query, category);
  const visibleEvents = sortEvents(matched, sortBy);
  const filtersActive = query !== "" || category !== "all"; 

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4"> 
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="search"
          placeholder="Search events by title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full min-w-0 flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="soonest">Soonest</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const active = category === c;
          return (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={active}
              className={`text-sm px-3 py-1.5 rounded-full border capitalize cursor-pointer ${
                active
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{visibleEvents.length} events</p>
        {filtersActive && (
          <button
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="text-sm text-indigo-600 hover:underline cursor-pointer"
          >
            Clear filters 
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {visibleEvents.length === 0 ? (
          <p className="col-span-full text-center text-slate-600 py-8">
            No events match your search.
          </p>
        ) : (
          visibleEvents.map((event) => <EventCard key={event.id} event={event} />)
        )}
      </div>
    </main>
  );
} 