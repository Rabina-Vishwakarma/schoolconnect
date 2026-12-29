function Footer() {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot-cta">
          <h2>Ready to find their school?</h2>
          <a className="head-cta" href="#schools">Browse schools <i className="bi bi-arrow-right"></i></a>
        </div>
        <div className="row g-4 py-5">
          <div className="col-md-6">
            <h3>SchoolConnect</h3>
            <p>Helping parents compare schools and send admission enquiries.</p>
          </div>
          <div className="col-6 col-md-3">
            <h4>Explore</h4>
            <a href="#schools">Schools</a>
            <a href="#how">How it works</a>
            <a href="#about">About</a>
          </div>
          <div className="col-6 col-md-3">
            <h4>Cities</h4>
            <span>Mumbai</span>
            <span>Pune</span>
            <span>Delhi</span>
          </div>
        </div>
        <p className="foot-note">© {new Date().getFullYear()} SchoolConnect. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
