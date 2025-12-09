import "../src/CSS/global.css";
import Header from "./Components/Header.jsx";
import Pageinicio from "./Components/Pageinicio.jsx";
import Pageprodutos from "./Components/Pageprodutos.jsx";
import Pagesobre from "./Components/Pagesobre.jsx";
import Pagecontato from "./Components/Pagecontato.jsx";
import Footer from "./Components/Footer.jsx";

function App() {
  return (
    <div className="app-wrapper">
      <Header />

      <main className="main-content">
        <Pageinicio />
        <Pageprodutos />
        <Pagesobre />
        <Pagecontato />
      </main>

      <Footer />
    </div>
  );
}

export default App;
