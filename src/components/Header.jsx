

import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">✓</div>
        <div>
          <h1>TaskFlow</h1>
          <p>Plan your day. Complete your goals.</p>
        </div>
      </div>
      <div className="header-label">MY WORKSPACE</div>
    </header>
  );
}

export default Header;
