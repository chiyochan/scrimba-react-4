import logo from '../assets/claude-logo.png';

export default function Header() {
  return (
    <header className="header">
      <img src={logo} alt="Chef Claude Logo" />
      <h1>Chef Claude</h1>
      <nav>
        <ul>
          <li><a href="#recipes">Recipes</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}