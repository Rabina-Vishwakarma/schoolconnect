import SchoolCard from "./SchoolCard";

const boards = ["All", "CBSE", "ICSE"];

function SchoolList({ schools, board, onBoardChange, onSelect }) {
  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h2 className="mb-0">Explore schools</h2>
        <div className="btn-group" role="group" aria-label="Filter by board">
          {boards.map((item) => (
            <button key={item} type="button" aria-pressed={board === item}
              className={`btn ${board === item ? "btn-brand" : "btn-outline-brand"}`}
              onClick={() => onBoardChange(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>

      {schools.length === 0 ? (
        <p className="text-muted">No schools found. Try another name, city or board.</p>
      ) : (
        <div className="row g-4">
          {schools.map((school) => (
            <div className="col-md-6 col-lg-4" key={school.id}>
              <SchoolCard school={school} onSelect={onSelect} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default SchoolList;
