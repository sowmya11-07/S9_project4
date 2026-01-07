import { Link, useLocation } from "react-router-dom";
import "../components/styles.css";

function Master() {
  const location = useLocation();

  return (
    <>
      <div className="head">
        <nav className="nav">
          <Link to="/" state={{ course: "ECE" }}>Main</Link>
          <Link to="/home" state={{ course: "ECE" }}>Home</Link>
          <Link to="/about" state={{ course: "ECE" }}>About</Link>
          <Link to="/contact" state={{ course: "ECE" }}>Contact</Link>
        </nav>

        <h1>This is the main page</h1>
        <p>I belong to ---ECE{location.state?.course}</p>

        <input
          type="text"
          placeholder="Message to destination page"
        />
      </div>
    </>
  );
}

export default Master;
