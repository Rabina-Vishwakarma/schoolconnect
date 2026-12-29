const links = [["Schools", "#schools"], ["How it works", "#how"], ["About", "#about"]];

function Navbar() {
  return (
    <div className="head-wrap sticky-top">
      <nav className="navbar navbar-expand-lg head container">
        <a className="logo" href="/">
          <span className="crest"><i className="bi bi-mortarboard-fill"></i></span>
          <span>School<em>Connect</em></span>
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
          data-bs-target="#navbarMenu" aria-label="Open menu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            {links.map(([label, href]) => (
              <li className="nav-item" key={href}>
                <a className="nav-link head-link" href={href}>{label}</a>
              </li>
            ))}
            <li className="nav-item">
              <a className="head-cta" href="#schools">Apply now <i className="bi bi-arrow-right"></i></a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
