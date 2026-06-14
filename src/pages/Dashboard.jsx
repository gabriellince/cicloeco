import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">

      {/* Header */}
      <div className="dashboard-header">
        <span className="tag">VISÃO GERAL</span>

        <h1>
          Bom dia! 👋
        </h1>

        <p>
          Pronto para fazer a diferença hoje? Identifique resíduos através de imagens
          ou explore guias completos para melhorar seus hábitos de reciclagem.
        </p>
      </div>

      {/* Cards */}
      <div className="dashboard-cards">

        {/* Upload */}
        <div className="card green">
          <div className="card-top">
            <div className="card-icon">📸</div>

            <div>
              <h2>Enviar Imagem de Resíduo</h2>
              <p>
                Tire uma foto ou envie uma imagem de qualquer resíduo para receber
                instruções de descarte com ajuda de IA.
              </p>
            </div>
          </div>

          <button onClick={() => navigate("/upload")}>
            Começar Identificação →
          </button>
        </div>

        {/* Guia */}
        <div className="card blue">
          <div className="card-top">
            <div className="card-icon">📘</div>

            <div>
              <h2>Ver Guia de Descarte</h2>
              <p>
                Explore nossa base de dados com materiais e aprenda a melhor forma
                de descartar cada item corretamente.
              </p>
            </div>
          </div>

          <button onClick={() => navigate("/educacao")}>
            Explorar Guias →
          </button>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;