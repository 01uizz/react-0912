import "../src/CSS/global.css"
import Header from './Components/Header.jsx'
import Pageinicio from './Components/Pageinicio.jsx'
import Pageprodutos from './Components/Pageprodutos.jsx'
import Pagesobre from './Components/Pagesobre.jsx'
import Pagecontato from './Components/Pagecontato.jsx'
import Footer from "./Components/Footer.jsx"
function App() {
  return (
    <div>
    <div>
      <Header /> 
    </div>
    <Pageinicio /> 
    <Pageprodutos />
    <Pagesobre />
    <Pagecontato />
    <div>
      <Footer /> 
    </div>
</div>
  )
}

export default App
