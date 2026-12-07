import { useNavigate } from "react-router";
function NavBar() {
  const navigate = useNavigate();
  return (
    <nav className="navbar navbar-expand-lg cine-navbar sticky-top">
      <div className="container">
        <a href="" className="navbar-brand">
          CINEVAULT
        </a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto gap-3">
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={() => navigate("/")}>
                HOME
              </a>
            </li>
            <li className="nav-item">
              <a
                href="#collection"
                className="nav-link"
                onClick={() => navigate("/#collection")}
              >
                COLLECTION
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                ABOUT
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
