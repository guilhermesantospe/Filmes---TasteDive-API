const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const resultsDiv = document.getElementById("results");
const limitSelect = document.getElementById("limitSelect");

searchBtn.addEventListener("click", async () => {
  const nome = movieInput.value.trim();
  const limit = limitSelect.value;

  if (!nome) {
    alert("Digite o nome de um filme!");
    return;
  }

  resultsDiv.innerHTML = "<p> Buscando recomendações...</p>";

  try {
    const res = await fetch(`/api/filmes?nome=${encodeURIComponent(nome)}&limit=${limit}`);
    const data = await res.json();

    if (!data.Similar || data.Similar.Results.length === 0) {
      resultsDiv.innerHTML = "<p>Nenhum filme encontrado.</p>";
      return;
    }

    resultsDiv.innerHTML = "";
    data.Similar.Results.forEach(filme => {
      const div = document.createElement("div");
      div.classList.add("result-item");
      div.innerHTML = `
        <h3>${filme.Name}</h3>
        <p><strong>Tipo:</strong> ${filme.Type}</p>
        <p>${filme.wTeaser || "Sem descrição disponível."}</p>
        ${filme.yUrl ? `<a href="${filme.yUrl}" target="_blank"> Ver trailer</a>` : ""}
        ${filme.wUrl ? `<a href="${filme.wUrl}" target="_blank"> Ver mais</a>` : ""}
      `;
      resultsDiv.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    resultsDiv.innerHTML = "<p>Erro ao carregar filmes. Tente novamente.</p>";
  }
});
