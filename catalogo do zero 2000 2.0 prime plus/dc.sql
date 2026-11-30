-- 1. Cria a base de dados (caso ainda não exista)
CREATE DATABASE IF NOT EXISTS dc;
USE dc;

CREATE TABLE IF NOT EXISTS obras (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    imagem VARCHAR(255),
    descImagem VARCHAR(255)
);