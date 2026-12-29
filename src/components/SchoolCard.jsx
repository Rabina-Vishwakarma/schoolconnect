function SchoolCard({ school, onSelect }) {
  return (
    <article className="card school-card h-100">
      <div className="card-photo">
        <img src={school.image} alt={school.name} loading="lazy" />
        <span className="board-tag">{school.board}</span>
      </div>
      <div className="card-body d-flex flex-column">
        <h3 className="h5">{school.name}</h3>
        <p className="text-muted"><i className="bi bi-geo-alt"></i> {school.city}</p>
        <p className="mb-1">Annual fees: <strong>{school.fees}</strong></p>
        <p>Classes: {school.classes}</p>
        <button type="button" className="btn btn-brand w-100 mt-auto"
          onClick={() => onSelect(school)}>
          View details and apply
        </button>
      </div>
    </article>
  );
}

export default SchoolCard;
