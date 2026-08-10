-- ============================================================
-- SCRIPT DE CRIAÇÃO DO BANCO DE DADOS MARIADB
-- Projeto: API de Usuários em Camadas (Node.js + TypeScript)
-- ============================================================

CREATE DATABASE IF NOT EXISTS `estudo_api`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `estudo_api`;

-- Tabela de Usuários
CREATE TABLE IF NOT EXISTS `usuarios` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nome` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `senha` VARCHAR(255) NOT NULL,
  `criado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dados Iniciais para Teste (Seed)
INSERT INTO `usuarios` (`nome`, `email`, `senha`) VALUES
('Gabriel Silva', 'gabriel@exemplo.com', 'senha123'),
('Maria Oliveira', 'maria@exemplo.com', 'senha456')
ON DUPLICATE KEY UPDATE `id`=`id`;
