import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { todayKey, validateEvent } from "../utils/event";

const categoryOptions = ["music", "tech", "food", "art", "community", "sports"];

const emptyForm = {
  title: "",
  category: "",
  date: "",
  startTime: "",
  location: "",
  description: "",
  capacity: "",
  organizerName: "",
  price: "",
};

const inputClass =
  "px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500";

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

export default function CreateEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState({});

  const errors = validateEvent(form);
  const isValid = Object.keys(errors).length === 0; 

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function touch(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  // Errors only show after the user has left a field.
  function shownError(field) {
    return touched[field] ? errors[field] : undefined;
  }

  // One helper gives each text input its value, onChange, and onBlur.
  function field(name) {
    return {
      value: form[name],
      onChange: (e) => update(name, e.target.value),
      onBlur: () => touch(name),
    };
  } 

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;

    const newId = addEvent({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      organizerName: form.organizerName.trim(),
      capacity: Number(form.capacity),
    });
    navigate(`/events/${newId}`); 
  }

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <h1 className="text-2xl font-semibold text-slate-900">Create an event</h1> 
        <p className="text-sm text-slate-600 mb-6">
          Share it with your community. No account needed. 
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label={`Title (${form.title.length}/80)`} error={shownError("title")}>
            <input type="text" className={inputClass} {...field("title")} />
          </Field>

          <Field label="Category" error={shownError("category")}>
            <select className={inputClass} {...field("category")}>
              <option value="">Choose a category</option>
              {categoryOptions.map((c) => (
                <option key={c} value={c} className="capitalize">
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Date" error={shownError("date")}>
              <input type="date" min={todayKey()} className={inputClass} {...field("date")} />
            </Field>
            <Field label="Start time" error={shownError("startTime")}>
              <input type="time" className={inputClass} {...field("startTime")} />
            </Field>
          </div>

          <Field label="Location" error={shownError("location")}>
            <input type="text" className={inputClass} {...field("location")} />
          </Field>

          <Field
            label={`Description (${form.description.trim().length} of 20 minimum)`}
            error={shownError("description")}
          >
            <textarea rows={4} className={inputClass} {...field("description")} />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Capacity" error={shownError("capacity")}>
              <input type="number" min="1" max="500" className={inputClass} {...field("capacity")} />
            </Field>
            <Field label="Organizer name" error={shownError("organizerName")}>
              <input type="text" className={inputClass} {...field("organizerName")} />
            </Field>
          </div>

          <fieldset className="flex flex-col gap-1">
            <legend className="text-sm font-medium text-slate-700 mb-1">Price</legend>
            <div className="flex gap-6 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="price"
                  value="free"
                  checked={form.price === "free"}
                  onChange={(e) => update("price", e.target.value)}
                  onBlur={() => touch("price")}
                />
                Free
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="price"
                  value="paid"
                  checked={form.price === "paid"}
                  onChange={(e) => update("price", e.target.value)}
                  onBlur={() => touch("price")}
                />
                Paid
              </label>
            </div>
            {shownError("price") && (
              <span className="text-xs text-red-600">{shownError("price")}</span>
            )}
          </fieldset> 

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-4 py-2 text-sm border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed cursor-pointer"
            >
              Publish event
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}