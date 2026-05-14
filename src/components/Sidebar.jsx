import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="sidebar-logo">
        ISBN & CAESAR CIPHER
      </h2>

      <ul className="sidebar-links">

        <li>
          <Link to="/">🏠 Home</Link>
        </li>

        <li>
          <Link to="/isbn">📚 ISBN</Link>
        </li>

        <li>
          <Link to="/cipher">🔐 Cipher</Link>
        </li>

        <li>
          <Link to="/about">💡 About</Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;