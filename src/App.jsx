import { BrowserRouter, Routes, Route } from "react-router-dom";
import { EventsProvider } from "./context/EventsContext";
import Header from "./components/Header";
import BrowsePage from "./pages/BrowsePage";
import EventDetailPage from "./pages/EventDetailPage";
import SavedPage from "./pages/SavedPage";
import CreateEventPage from "./pages/CreateEventPage";
import CalendarPage from "./pages/CalenderPage";

export default function App() {
  return (
    <EventsProvider>
      <BrowserRouter>
        <div className="min-h-screen w-full bg-[#FAF7F2]">
          <Header />
          <Routes>
            <Route path="/" element={<BrowsePage />} />
            <Route path="/events/:id" element={<EventDetailPage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="/create" element={<CreateEventPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="*" element={<p className="p-10 text-center">Page not found.</p>} /> 
          </Routes>
        </div>
      </BrowserRouter>
    </EventsProvider> 
  );
}