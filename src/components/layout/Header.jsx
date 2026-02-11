import SessionBadge from "./SessionBadge";

const Header = ({ isLoggedIn, email }) => (
  <header className="header">
    <div className="header__logo">
      <div className="header__logo-icon">🗄️</div>
      <span className="header__logo-text">
        Redis<em>Session</em>
      </span>
    </div>

    <div className="header__right">
      <SessionBadge isLoggedIn={isLoggedIn} email={email} />
    </div>
  </header>
);

export default Header;
