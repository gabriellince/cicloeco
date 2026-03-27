import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = "API AQUI";

// ROTA PRINCIPAL
app.post("/analyze", async (req, res) => {
  try {
    const response = await axios.post(
      `https://vision.googleapis.com/v1/images:annotate?key=${API_KEY}`,
      req.body
    );

    res.json(response.data);
  } catch (error) {
    console.error("Erro na API:", error.response?.data || error.message);
    res.status(500).json({ error: "Erro ao processar imagem" });
  }
});

// 🔥 ISSO AQUI É O QUE ESTÁ FALTANDO (quase certeza)
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});