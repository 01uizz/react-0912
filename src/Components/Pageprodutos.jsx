import CardProduto from "./CardProduto";
import "/src/CSS/pageproduto.css";

function Pageprodutos() {
  const produtos = [
    {
      id: 1,
      imagem: "/img/futebol.webp",
      titulo: "Bola de Futebol Premium",
      preco: "R$ 89,90",
    },
    {
      id: 2,
      imagem: "/img/futebol.webp",
      titulo: "Chuteira Profissional",
      preco: "R$ 299,90",
    },
    {
      id: 3,
      imagem: "/img/futebol.webp",
      titulo: "Kit de Treino Completo",
      preco: "R$ 159,90",
    },
    {
      id: 4,
      imagem: "/img/futebol.webp",
      titulo: "Camisa Oficial",
      preco: "R$ 189,90",
    },
    {
      id: 5,
      imagem: "/img/futebol.webp",
      titulo: "Luvas de Goleiro Pro",
      preco: "R$ 129,90",
    },
    {
      id: 6,
      imagem: "/img/futebol.webp",
      titulo: "Tênis Esportivo",
      preco: "R$ 249,90",
    },
    {
      id: 7,
      imagem: "/img/futebol.webp",
      titulo: "Bola de Treino",
      preco: "R$ 49,90",
    },
    {
      id: 8,
      imagem: "/img/futebol.webp",
      titulo: "Mochila Esportiva",
      preco: "R$ 119,90",
    },
  ];

  const handleComprar = (produto) => {
    alert(
      `Produto adicionado ao carrinho:\n${produto.titulo}\n${produto.preco}`
    );
  };

  return (
    <div id="produtos" className="pagecontainer">
      <h2 className="sectiontitlecenter">Catálogo de Produtos</h2>

      <div className="productgrid">
        {produtos.map((produto) => (
          <CardProduto
            key={produto.id}
            imagem={produto.imagem}
            titulo={produto.titulo}
            preco={produto.preco}
            onComprar={handleComprar}
          />
        ))}
      </div>
    </div>
  );
}

export default Pageprodutos;
