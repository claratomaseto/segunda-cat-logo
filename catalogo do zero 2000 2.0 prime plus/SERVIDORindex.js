const express = require('express');
const mysql = require('mysql2');
const app = express();

// Middlewares
app.use(express.json());
app.use(express.static('site'));

// Configuração da Conexão com o MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'ifsp',
    database: 'dc',
    allowPublicKeyRetrieval: true
});

// Conectar ao Banco de Dados
db.connect((erro) => {
    if (erro) {
        console.error('Erro ao conectar ao MySQL:', erro);
    } else {
        console.log('Conectado com sucesso ao MySQL!');
    }
});

// Rota GET: Consulta todas as obras na tabela
app.get('/api/lista', (req, res) => {
    const sql = 'SELECT * FROM obras';

    db.query(sql, (erro, resultados) => {
        if (erro) {
            console.error('Erro na consulta SELECT:', erro);
            return res.status(500).json({ erro: 'Erro ao buscar dados no banco' });
        }
        res.json(resultados);
    });
});

// Rota POST: Insere uma nova obra na tabela
app.post('/api/lista', (req, res) => {
    const { titulo, descricao, imagem, descImagem } = req.body;

    const sql = 'INSERT INTO obras (titulo, descricao, imagem, descImagem) VALUES (?, ?, ?, ?)';
    const valores = [titulo, descricao, imagem, descImagem];

    db.query(sql, valores, (erro, resultado) => {
        if (erro) {
            console.error('Erro no INSERT:', erro);
            return res.status(500).json({ erro: 'Erro ao salvar no banco de dados' });
        }

        res.json({
            status: "sucesso",
            id: resultado.insertId
        });
    });
});

// Inicia o Serveridor
app.listen(3000, () => {
    console.log("rodando em http://localhost:3000");
});