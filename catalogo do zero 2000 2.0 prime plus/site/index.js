document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.todosCards');

    if (!container) {
        console.error("Não foi possível encontrar o container '.todosCards'");
        return;
    }

    fetch('/api/lista')
        .then((resposta) => {
            if (!resposta.ok) {
                throw new Error('Erro ao comunicar com o servidor');
            }
            return resposta.json();
        })
        .then((dados) => {
            container.innerHTML = '';

            if (dados.length === 0) {
                container.innerHTML = '<p>Nenhuma obra cadastrada ainda!</p>';
                return;
            }

            dados.forEach(obra => {
                container.innerHTML += `
                    <div class="card">
                        <div class="texto">
                            <h3>${obra.titulo}</h3>
                            <p>${obra.descricao}</p>
                        </div>
                        <div class="img">
                            <img src="${obra.imagem}" alt="${obra.descImagem}">
                        </div>
                    </div>
                `;
            });
        })
        .catch((erro) => {
            console.error("Erro no GET:", erro);
            container.innerHTML = '<p style="color: red;"> Não foi possível carregar as obras, volte mais tarde :( </p>';
        });
});