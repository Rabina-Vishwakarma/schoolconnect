import SearchBar from "./SearchBar";

const cities = ["Mumbai", "Pune", "Delhi"];

function Hero({ searchTerm, onSearchChange, onSearch }) {
  const pickCity = (city) => {
    onSearchChange(city);
    onSearch();
  };

  return (
    <header className="hero hero-split">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <h1>Find the right school for your child</h1>
            <p>Compare boards, fees and classes in one place.</p>
            <SearchBar value={searchTerm} onChange={onSearchChange} onSubmit={onSearch} />
            <div className="d-flex flex-wrap gap-2 mt-3">
              {cities.map((city) => (
                <button key={city} type="button" className="btn btn-sm btn-outline-light rounded-pill"
                  onClick={() => pickCity(city)}>
                  {city}
                </button>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <img src="/images/hero.jpg" alt="Illustration of a school building" className="hero-art" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
