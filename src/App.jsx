
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Home, About, Project, Contact } from "./pages";

function App() {
  return (
    <main className="bg-slate-300/20 h-screen">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </main>
  );
}

export default App;
