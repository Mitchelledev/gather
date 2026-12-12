import { createContext, useContext, useEffect, useState } from "react"; 
import { mockEvents } from "../data/mockEvents";
import { isEnded } from "../utils/event"; 

export const EventsContext = createContext();

function readStorage(key, fallback) { 
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback; 
  }
}

function sameName(a, b) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

export function EventsProvider({ children }) {
  const [events, setEvents] = useState(() => readStorage("events", []));
  const [savedIds, setSavedIds] = useState(() => readStorage("savedIds", []));

  // Save to storage whenever the data changes.
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("savedIds", JSON.stringify(savedIds));
  }, [savedIds]);

  // Seed the mock events once, only if storage was empty.
  useEffect(() => {
    setEvents((prev) => (prev.length > 0 ? prev : mockEvents));
  }, []);

  function getEvents() {
    return events;
  }

  function getEventById(id) {
    return events.find((e) => e.id === id);
  }

  function getSavedEvents() {
    return events.filter((e) => savedIds.includes(e.id));
  }

  function toggleSave(id) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((savedId) => savedId !== id) : [...prev, id]
    );
  }

  function searchEvents(query, category) {
    const q = query.trim().toLowerCase();
    const c = category.toLowerCase();

    return events.filter((event) => {
      const matchesQuery = q === "" || event.title.toLowerCase().includes(q);
      const matchesCategory = c === "all" || event.category.toLowerCase() === c;
      return !isEnded(event) && matchesQuery && matchesCategory;
    });
  }

  function sortEvents(list, sortBy) {
    const copy = list.slice();

    if (sortBy === "soonest") {
      return copy.sort((a, b) => a.date.localeCompare(b.date));
    }
    if (sortBy === "newest") {
      return copy.sort((a, b) => b.createdAt - a.createdAt);
    }
    return copy;
  }

  function rsvp(id, name) {
    const cleanName = name.trim();
    if (cleanName === "") return "Please enter your name.";

    const event = events.find((e) => e.id === id);
    if (!event) return "Event not found.";
    if (isEnded(event)) return "This event has ended.";
    if (event.attendees.length >= event.capacity) return "This event is full.";
    if (event.attendees.some((a) => sameName(a.name, cleanName))) {
      return "You're already going.";
    }

    const updated = {
      ...event,
      attendees: [...event.attendees, { name: cleanName, rsvpAt: Date.now() }],
    };
    setEvents(events.map((e) => (e.id === id ? updated : e)));
    return true;
  }

  function cancelRsvp(id, name) {
    const event = events.find((e) => e.id === id);
    if (!event) return "Event not found.";
    if (!event.attendees.some((a) => sameName(a.name, name))) {
      return "You're not on the guest list.";
    }

    const updated = {
      ...event,
      attendees: event.attendees.filter((a) => !sameName(a.name, name)),
    };
    setEvents(events.map((e) => (e.id === id ? updated : e)));
    return true;
  }

  function addEvent(eventData) {
    const newEvent = {
      ...eventData,
      id: String(Date.now()),
      createdAt: Date.now(),
      attendees: [],
    };
    setEvents([...events, newEvent]);
    return newEvent.id; 
  }

  const value = {
    events,
    savedIds,
    getEvents,
    getEventById,
    getSavedEvents,
    toggleSave,
    searchEvents,
    sortEvents,
    rsvp,
    cancelRsvp,
    addEvent,
  };

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
}

export function useEvents() {
  return useContext(EventsContext);
}