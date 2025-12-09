import "/src/CSS/cardproduto.css"
function Cardproduto() {
  return (
    <div className="cardproduct">
      <img
        src="https://m.media-amazon.com/images/I/91yEPgRcELL._AC_UL320_.jpg"
        className="cardimage"
        alt=""
      />
      <h3 className="cardtitle">Produtos Selecionados</h3>
      <span className="cardprice">R$ 39,99</span>
      <button className="cardbutton">Comprar</button>
    </div>
  );
}

export default Cardproduto;
