const points = [
  "School details in one place",
  "Clear annual fees and classes",
  "Quick online admission enquiry",
];

function About() {
  return (
    <section id="about" className="container py-5">
      <div className="about-box row g-4 align-items-center">
        <div className="col-lg-7">
          <h2>About SchoolConnect</h2>
          <p className="mb-0">
            SchoolConnect helps parents discover schools, understand their fees and
            classes, and reach out about admissions without the running around.
          </p>
        </div>
        <ul className="col-lg-5 list-unstyled mb-0">
          {points.map((point) => (
            <li key={point}><i className="bi bi-check-circle-fill"></i> {point}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;
