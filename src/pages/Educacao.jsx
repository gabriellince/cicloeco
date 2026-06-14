import "./Educacao.css";

const materiais = [
  {
    titulo: "Plástico (PET & HDPE)",
    descricao: "Garrafas, recipientes e embalagens com símbolos #1 ou #2.",
    dicas: [
      "Lave e seque bem",
      "Remova todas as tampas",
      "Amasse para economizar espaço"
    ],
    cor: "green"
  },
  {
    titulo: "Vidro (Transparente e Colorido)",
    descricao: "Potes de alimentos, garrafas e embalagens de cosméticos.",
    dicas: [
      "Remova tampas de metal ou plástico",
      "Enxágue resíduos de comida",
      "Não incluir lâmpadas"
    ],
    cor: "blue"
  },
  {
    titulo: "Papel e Papelão",
    descricao: "Jornais, caixas de cereal e embalagens de entrega.",
    dicas: [
      "Mantenha seco e sem gordura",
      "Achate as caixas",
      "Remova partes plásticas"
    ],
    cor: "white"
  },
  {
    titulo: "Metais (Alumínio e Aço)",
    descricao: "Latas, embalagens e folhas metálicas.",
    dicas: [
      "Enxágue líquidos",
      "Cuidado com bordas cortantes",
      "Rótulos podem permanecer"
    ],
    cor: "white"
  },
  {
    titulo: "Resíduos Orgânicos",
    descricao: "Restos de comida e resíduos de jardim.",
    dicas: [
      "Faça compostagem quando possível",
      "Remova adesivos plásticos",
      "Evite carne e laticínios"
    ],
    cor: "white"
  },
  {
    titulo: "Eletrônicos (Lixo Eletrônico)",
    descricao: "Celulares, carregadores e pequenos aparelhos.",
    dicas: [
      "Não descarte no lixo comum",
      "Procure pontos de coleta",
      "Apague seus dados"
    ],
    cor: "gray"
  }
];

export default function Educacao() {
  return (
    <div className="educacao-container">

      <h1 className="titulo">Guia de Descarte</h1>

      <p className="subtitulo">
        Dicas rápidas para materiais comuns. O descarte correto começa com a preparação adequada dos itens.
      </p>

      <input
        className="search"
        placeholder="Buscar materiais (ex: plástico, vidro...)"
      />

      <div className="filtros">
        <button className="ativo">Todos</button>
        <button>Reciclável</button>
        <button>Orgânico</button>
        <button>Perigoso</button>
        <button>Especial</button>
      </div>

      <div className="lista">
        {materiais.map((item, index) => (
          <div key={index} className={`edu-card ${item.cor}`}>
            
            <div className="card-info">
              <h3>{item.titulo}</h3>
              <p>{item.descricao}</p>

              <ul>
                {item.dicas.map((dica, i) => (
                  <li key={i}>✓ {dica}</li>
                ))}
              </ul>
            </div>

            <button className="learn">Saiba mais →</button>

          </div>
        ))}
      </div>

      <div className="cta">
        <div>
          <h3>Não encontrou um item específico?</h3>
          <p>Use nosso identificador de resíduos com IA para obter resultados rápidos.</p>
        </div>
        <button>Ir para upload</button>
      </div>

    </div>
  );
}