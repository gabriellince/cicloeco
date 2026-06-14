import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Upload.css";

function Upload() {
  const [image, setImage] = useState(null);
  const [fileData, setFileData] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null); // ✅ AGORA NO LUGAR CERTO
  const navigate = useNavigate();

  const handleImage = (file) => {
    if (!file) return;

    setImage(URL.createObjectURL(file));
    setFileData(file);
    setResult("");
  };

  const handleAnalyze = async () => {
    if (!fileData) return;

    setLoading(true);
    setResult("");

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result.split(",")[1];

      try {
        const response = await fetch("http://localhost:3000/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            requests: [
              {
                image: { content: base64 },
                features: [{ type: "LABEL_DETECTION", maxResults: 5 }],
              },
            ],
          }),
        });

        const data = await response.json();
        const labels = data.responses?.[0]?.labelAnnotations;

        if (labels && labels.length > 0) {
          setResult(labels[0].description);
        } else {
          setResult("Não foi possível identificar");
        }
      } catch (error) {
        console.error(error);
        setResult("Erro na API");
      }

      setLoading(false);
    };

    reader.readAsDataURL(fileData);
  };

  return (
    <div className="upload-container">

      {/* VOLTAR */}
      <button className="back-button" onClick={() => navigate("/dashboard")}>
        ← Voltar
      </button>

      <h1 className="upload-title">Enviar Foto do Resíduo</h1>
      <p className="subtitle">
        Tire ou envie uma foto clara do item. A IA irá identificar o material.
      </p>

      <div className="upload-card">

        {!image ? (
          <>
            <div className="upload-area">
              <p>Arraste ou clique para enviar</p>
              <span>JPG, PNG até 10MB</span>

              {/* INPUT ESCONDIDO */}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={(e) => handleImage(e.target.files[0])}
              />

            </div>

            <div className="divider">OU</div>

            <button className="camera-btn">
              📷 Usar câmera
            </button>
          </>
        ) : (
          <div className="upload-preview">
            <img src={image} alt="preview" />
          </div>
        )}

        {/* BOTÃO ANALISAR */}
        <button
          className="analyze-btn"
          onClick={handleAnalyze}
          disabled={!fileData || loading}
        >
          {loading ? "Analisando..." : "Identificar Material"}
        </button>

        {/* RESULTADO */}
        {result && (
          <div className="upload-result">
            Resultado: <strong>{result}</strong>
          </div>
        )}

        {/* PRIVACIDADE */}
        <div className="privacy">
          🔒 Suas imagens não são armazenadas sem permissão
        </div>

      </div>

      {/* DICAS */}
      <div className="tips">
        <div className="tip">
          <h4>Boa iluminação</h4>
          <p>Deixe o objeto bem visível</p>
        </div>

        <div className="tip">
          <h4>Um item por vez</h4>
          <p>Evita confusão da IA</p>
        </div>

        <div className="tip">
          <h4>Rótulos visíveis</h4>
          <p>Ajuda na identificação</p>
        </div>
      </div>

    </div>
  );
}

export default Upload;