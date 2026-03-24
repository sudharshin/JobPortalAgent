import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>Govt Exam AI</h2>
      <div>
        <Link to="/">Study</Link>
        <Link to="/doubt">Doubt</Link>
        <Link to="/mock">Mock Test</Link>
        <Link to="/planner">Planner</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#1e293b",
    color: "white",
  },
};

export default Navbar;