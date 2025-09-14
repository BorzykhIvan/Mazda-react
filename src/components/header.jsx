import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../utils/auth";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Получаем текущего пользователя при монтировании
  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    window.location.href = "/login"; // редирект на страницу логина
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="container">
          <div className="navbar__wrap">
            <div className="hamb" onClick={() => setMenuOpen(!menuOpen)}>
              <div className="hamb__field" id="hamb">
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
              </div>
            </div>

            <Link to="/" className="logo" id="logo">
              <img src="/images/MAZDALOGO1.svg" alt="mazdalogo" />
            </Link>

            <ul className={`menu ${menuOpen ? "open" : ""}`} id="menu">
              <li><Link to="/">Mazda</Link></li>
              <li><Link to="/mazda6gg">GG</Link></li>
              <li><Link to="/mazda6gh">GH</Link></li>
              <li><Link to="/mazda6gj">GJ</Link></li>

              {currentUser ? (
                <>
                  <li className="user-info">{currentUser.login}</li>
                  <li>
                    <button className="logout-button" onClick={handleLogout}>
                      Wyloguj
                    </button>
                  </li>
                </>
              ) : (
                <li><Link to="/login">Login</Link></li>
              )}
            </ul>
          </div>
        </div>
      </nav>
      <div className="popup" id="popup"></div>
    </header>
  );
}
