
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SchoolList from "./components/SchoolList";
import SchoolDetails from "./components/SchoolDetails";
import About from "./components/About";
import Footer from "./components/Footer";
import HowItWorks from "./components/HowItWorks";
import {useEffect, useState} from "react";

const scrollToSchools = () =>
  document.getElementById("schools").scrollIntoView({ behavior: "smooth" });

function App() {
  const [schools, setSchools] = useState([]);

useEffect(() => {
  fetch(`${import.meta.env.VITE_API_URL}/api/schools`)
    .then((res) => res.json())
    .then(setSchools)
    .catch(() => alert("Could not load schools. Is the backend running?"));
}, []);
  const [searchTerm, setSearchTerm] = useState("");
  const [board, setBoard] = useState("All");
  const [selectedSchool, setSelectedSchool] = useState(null);

  const query = searchTerm.trim().toLowerCase();
  const filteredSchools = schools.filter(
    (school) =>
      (board === "All" || school.board === board) &&
      (school.name.toLowerCase().includes(query) ||
        school.city.toLowerCase().includes(query))
  );

  const handleSearch = () => {
    setSelectedSchool(null);
    scrollToSchools();
  };

  const handleSelect = (school) => {
    setSelectedSchool(school);
    scrollToSchools();
  };

  return (
    <>
      <Navbar />
      <Hero
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearch={handleSearch}
      />
      <main id="schools" className="container py-5">
        {selectedSchool ? (
          <SchoolDetails
            school={selectedSchool}
            onBack={() => setSelectedSchool(null)}
          />
        ) : (
          <SchoolList
            schools={filteredSchools}
            board={board}
            onBoardChange={setBoard}
            onSelect={handleSelect}
          />
        )}
      </main>
      <About />
      <HowItWorks />
      <Footer />
    </>
  );
}

export default App;
