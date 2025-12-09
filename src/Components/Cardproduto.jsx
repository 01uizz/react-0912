import { useState } from "react";
import "/src/CSS/cardproduto.css";

function Cardproduto({ imagem, titulo, preco, onComprar }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleComprar = () => {
    if (onComprar) {
      onComprar({ titulo, preco });
    } else {
      console.log(`Comprando: ${titulo} - ${preco}`);
    }
  };

  return (
    <div
      className="cardproduct"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={
          imagem ||
          "https://m.media-amazon.com/images/I/91yEPgRcELL._AC_UL320_.jpg"
        }
        className="cardimage"
        alt={titulo || "Produto"}
      />
      <h3 className="cardtitle">{titulo || "Produtos Selecionados"}</h3>
      <span className="cardprice">{preco || "R$ 39,99"}</span>
      <button className="cardbutton" onClick={handleComprar}>
        {isHovered ? "Adicionar ao Carrinho" : "Comprar"}
      </button>
    </div>
  );
}

export default Cardproduto;
