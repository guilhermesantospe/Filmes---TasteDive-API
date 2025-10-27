const express = require("express");
const fetch = require("node-fetch");
const app = express();
const PORT = 3000;


app.use(express.static("index"));


app.get("/api/filmes", async (req, res) => {
  const nome = req.query.nome;
  const limit = req.query.limit || 5;
  const apiKey = "YOUR_API_KEY"; 

  if (!nome) {
    return res.status(400).json({ error: "Nome do filme não fornecido" });
  }

  const apiUrl = `https://tastedive.com/api/similar?q=${encodeURIComponent(nome)}&type=movies&info=1&limit=${limit}&k=${apiKey}`;

  try {
    const resposta = await fetch(apiUrl);
    const data = await resposta.json();
    res.json(data);
  } catch (error) {
    console.error("Erro ao buscar na API:", error);
    res.status(500).json({ error: "Erro ao buscar dados da API TasteDive" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em: http://localhost:${PORT}`);
});
