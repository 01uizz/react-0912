import "../CSS/header.css";
function Header() {
  return (
    <header className="headerstyle">
      <div className="headerlogocontainer">
        <img
  src="/img/coffee.webp"
  alt=""
  className="logoheader"
/>

        <span className="logotext">Coffee Delivery</span>
      </div>
      <nav className="navmenu">
        <a href="#inicio" className="navlink">
          {" "}
          Inicio
        </a>
        <a href="#sobre" className="navlink">
          {" "}
          Sobre
        </a>
        <a href="#produtos" className="navlink">
          {" "}
          Produtos
        </a>
        <a href="#contato" className="navlink">
          {" "}
          Contato
        </a>
      </nav>
    </header>
  );
}

export default Header;
