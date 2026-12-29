import EnquiryForm from "./EnquiryForm";

function SchoolDetails({ school, onBack }) {
  return (
    <>
      <button type="button" className="btn btn-outline-brand mb-4" onClick={onBack}>
        <i className="bi bi-arrow-left"></i> Back to schools
      </button>
      <div className="row g-4">
        <div className="col-lg-6">
          <span className="board-tag">{school.board}</span>
          <h2 className="mt-3">{school.name}</h2>
          <dl className="row mt-4">
            <dt className="col-5">Location</dt><dd className="col-7">{school.city}</dd>
            <dt className="col-5">Annual fees</dt><dd className="col-7">{school.fees}</dd>
            <dt className="col-5">Classes</dt><dd className="col-7">{school.classes}</dd>
          </dl>
          <p className="text-muted">This is a demonstration school profile.</p>
        </div>
        <div className="col-lg-6">
          <EnquiryForm schoolName={school.name} schoolId={school.id} />
        </div>
      </div>
    </>
  );
}

export default SchoolDetails;