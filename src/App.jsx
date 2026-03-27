import { useState } from "react";

function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(URL.createObjectURL(file));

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
                image: {
                  content: base64,
                },
                features: [
                  {
                    type: "LABEL_DETECTION",
                    maxResults: 5,
                  },
                ],
              },
            ],
          }),
        });

        const data = await response.json();

        console.log("RESPOSTA:", data);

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
    };

    reader.readAsDataURL(file);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>CicloEco MVP</h1>

      <input type="file" onChange={handleImage} />

      {image && (
        <div>
          <h3>Imagem:</h3>
          <img src={image} alt="preview" width="250" />
        </div>
      )}

      {result && (
        <div>
          <h3>Resultado da IA:</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default App;