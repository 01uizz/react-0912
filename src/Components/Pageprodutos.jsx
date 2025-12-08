import CardProduto from "./CardProduto";
import "/src/CSS/pageproduto.css"
function Pageprodutos() {
  return (
    <div id="produtos" className="pagecontainer">
      <h2 className="sectiontitlecenter">Catálogo de Produtos</h2>
      <div className="cardlistcontainer">
        <CardProduto />
        <CardProduto />
        <CardProduto />
        <CardProduto />
      </div>
    </div>
  );
}

export default Pageprodutos;
