class ObraDeArte {
    constructor(titulo, descricao, imagem, descImagem) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.imagem = imagem;
        this.descImagem = descImagem;
    }
}

/************************************************************/

const formulario = document.getElementById('meuFormulario');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const novaObra = new ObraDeArte(
        document.getElementById('titulo').value,
        document.getElementById('paragrafo').value,
        document.getElementById('imagem').value,
        document.getElementById('descricao').value
    );

    fetch('/api/lista', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(novaObra)
    })
    .then(resposta => {
        if (!resposta.ok) {
            throw new Error('Falha ao salvar a obra');
        }
        return resposta.json();
    })
    .then(() => {
        alert('Obra cadastrada com sucesso!');
        formulario.reset();
        window.location.href = 'index.html';
    })
    .catch(erro => {
        console.error("Erro no POST:", erro);
        alert('Erro ao cadastrar a obra. Verifique se o servidor e o banco estão ligados.');
    });
});