const steps = [
  { icon: "bi-search", title: "Search", text: "Find schools by name, city or board." },
  { icon: "bi-list-check", title: "Compare", text: "Check fees and classes side by side." },
  { icon: "bi-send", title: "Enquire", text: "Send your admission enquiry online." },
];

function HowItWorks() {
  return (
    <section id="how" className="steps py-5">
      <div className="container text-center">
        <h2>How it works</h2>
        <p className="text-muted mb-5">Three simple steps to your child’s next school.</p>
        <div className="row g-4">
          {steps.map((step, index) => (
            <div className="col-md-4" key={step.title}>
              <div className="step h-100">
                <span className="step-number">{index + 1}</span>
                <span className="step-badge"><i className={`bi ${step.icon}`}></i></span>
                <h3 className="h5 mt-3">{step.title}</h3>
                <p className="mb-0">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
