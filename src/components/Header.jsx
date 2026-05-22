import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="app-title">Task App</div>

      <nav className="header-nav">
        <Link to="/">Задачи</Link>
        <Link to="/about">О приложении</Link>
      </nav>
    </header>
  );
}

export default Header;
