const apiKey = "api_key=6aecc1837bbe900a633560c56cc2ela"; 

async function buscarFilme() {
  const query = document.getElementById('searchInput').value;
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}&language=pt-BR`;

  const resposta = await fetch(url);
  const dados = await resposta.json();
  const filme = dados.results[0];

  if (filme) {
    mostrarDetalhes(filme);
    buscarAtores(filme.id);
  } else {
    document.getElementById('filmeDetalhes').innerHTML = 'Filme não encontrado.';
  }
}

function mostrarDetalhes(filme) {
  document.getElementById('filmeDetalhes').innerHTML = `
    <h2>${filme.title}</h2>
    <p><strong>Sinopse:</strong> ${filme.overview}</p>
    <p><strong>Data de lançamento:</strong> ${filme.release_date}</p>
    <p><strong>Idioma original:</strong> ${filme.original_language}</p>
  `;
}

async function buscarAtores(filmeId) {
  const url = `https://api.themoviedb.org/3/movie/${filmeId}/credits?api_key=${apiKey}&language=pt-BR`;
  const resposta = await fetch(url);
  const dados = await resposta.json();

  const atores = dados.cast.slice(0, 5).map(ator => `<li>${ator.name} (${ator.character})</li>`).join('');
  document.getElementById('atores').innerHTML = `
    <h3>Atores Principais</h3>
    <ul>${atores}</ul>
  `;
}
