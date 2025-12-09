// ATENÇÃO: SUBSTITUA ESTA CHAVE PELA SUA CHAVE DE API REAL DO TMDB
const TMDB_API_KEY = '9e64130cb366f23a3398f4f7c8e982c0'; // Ex: 'a1b2c3d4e5f67890...'
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

/**
 * Realiza a busca de filmes/séries no TMDB com base no termo digitado.
 */
function searchTMDB() {
    const query = document.getElementById('tmdbSearch').value.trim();
    const resultsContainer = document.getElementById('tmdb-results');
    resultsContainer.innerHTML = ''; // Limpa resultados anteriores

    if (query.length < 3) {
        resultsContainer.innerHTML = '<p style="padding: 10px; color: #888;">Digite pelo menos 3 caracteres.</p>';
        return;
    }

    const url = `${TMDB_BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=pt-BR`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.results && data.results.length > 0) {
                data.results.forEach(item => {
                    // Ignora itens sem título ou tipo (geralmente perfis de pessoas)
                    if (!item.title && !item.name) return;
                    
                    const title = item.media_type === 'movie' ? item.title : item.name;
                    const year = item.release_date ? item.release_date.substring(0, 4) : 
                                 item.first_air_date ? item.first_air_date.substring(0, 4) : 'N/A';
                    const typeLabel = item.media_type === 'movie' ? 'Filme' : 'Série';

                    const resultItem = document.createElement('div');
                    resultItem.className = 'result-item';
                    resultItem.textContent = `${title} (${year}) - ${typeLabel}`;
                    
                    // Adiciona evento de clique para selecionar o item
                    resultItem.addEventListener('click', () => selectVod(item));
                    
                    resultsContainer.appendChild(resultItem);
                });
            } else {
                resultsContainer.innerHTML = '<p style="padding: 10px; color: red;">Nenhum resultado encontrado.</p>';
            }
        })
        .catch(error => {
            console.error('Erro na busca do TMDB:', error);
            resultsContainer.innerHTML = '<p style="padding: 10px; color: red;">Erro ao se comunicar com a API do TMDB.</p>';
        });
}

/**
 * Preenche o formulário com o item selecionado do TMDB.
 * @param {object} item - Objeto de dados do filme/série do TMDB.
 */
function selectVod(item) {
    const title = item.media_type === 'movie' ? item.title : item.name;
    const year = item.release_date ? item.release_date.substring(0, 4) : 
                 item.first_air_date ? item.first_air_date.substring(0, 4) : '';
    
    // Preenche os campos ocultos e de exibição
    document.getElementById('vodTitle').value = `${title} (${year}) - ${item.media_type === 'movie' ? 'Filme' : 'Série'}`;
    document.getElementById('tmdbId').value = item.id;
    document.getElementById('posterPath').value = item.poster_path || '';
    
    // Limpa os resultados da busca
    document.getElementById('tmdb-results').innerHTML = '';
    
    // Exibe o poster
    const posterContainer = document.getElementById('posterContainer');
    posterContainer.innerHTML = '';
    if (item.poster_path) {
        const posterUrl = `${IMAGE_BASE_URL}${item.poster_path}`;
        const img = document.createElement('img');
        img.id = 'poster';
        img.src = posterUrl;
        img.alt = `Poster de ${title}`;
        posterContainer.appendChild(img);
    }
}

/**
 * Lida com o envio do formulário.
 */
document.getElementById('vodRequestForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // 1. Coleta os dados para envio
    const pedidoData = {
        title: document.getElementById('vodTitle').value,
        tmdb_id: document.getElementById('tmdbId').value,
        poster_path: document.getElementById('posterPath').value,
        quality: document.getElementById('quality').value,
        comments: document.getElementById('comments').value,
        requester_name: document.getElementById('requesterName').value,
        requester_email: document.getElementById('requesterEmail').value
    };

    console.log("--- Pedido de VOD Coletado ---");
    console.log(pedidoData);

    // *****************************************************************
    // 2. AÇÃO REAL NECESSÁRIA (BACK-END):
    // Aqui você faria uma requisição `fetch` (POST) para o seu servidor 
    // real, onde os dados seriam salvos em um banco de dados e um e-mail 
    // de confirmação seria enviado.
    // fetch('/api/pedidos', { method: 'POST', body: JSON.stringify(pedidoData) });
    // *****************************************************************
    
    alert(`Pedido de "${pedidoData.title}" enviado com sucesso! Você será notificado em ${pedidoData.requester_email}.`);
    
    // Reseta o formulário
    event.target.reset();
    document.getElementById('posterContainer').innerHTML = '';
});