# 🚀 TaskOps - API REST com FastAPI & Integração de Banco de Dados

Um sistema completo de gerenciamento de tarefas (CRUD) construído do zero. Este projeto foi desenvolvido como um laboratório prático para aprofundar meus conhecimentos em desenvolvimento de **Back-End**, construção de APIs e modelagem de banco de dados relacional (1:N). O foco principal foi construir uma arquitetura robusta e realizar a integração completa com uma interface web.

## 🎯 Meu Foco e Aprendizado (Back-End)
Toda a infraestrutura de dados e rotas da API foi desenvolvida manualmente por mim, enfrentando e resolvendo desafios reais de engenharia de software e integração:

* **Construção de API REST:** Desenvolvimento de rotas CRUD completas usando **FastAPI** e Python.
* **Banco de Dados Relacional:** Modelagem com **SQLite3**, lidando com chaves estrangeiras (`FOREIGN KEY`) e construindo consultas SQL complexas utilizando `LEFT JOIN` para cruzar dados de Tarefas e Usuários em uma única requisição, otimizando a performance.
* **Resolução de CORS (Cross-Origin Resource Sharing):** Configuração de middlewares no FastAPI para permitir a comunicação segura e fluida entre o cliente (navegador/Live Server) e o servidor.
* **Lógica de Integração Avançada:** Implementação de regras para captura de IDs dinâmicos de novos usuários inseridos no banco (usando `cursor.lastrowid`) e delegação da geração de datas de criação diretamente para o motor do banco de dados (através da constraint `DEFAULT CURRENT_TIMESTAMP`).

## 🤖 A Interface Gráfica (Front-End)
Como o meu objetivo central de estudo para este projeto era dominar a lógica de Back-End (Python/SQL) e a construção de APIs, toda a parte visual do projeto (estruturação em HTML, estilização com CSS e consumo da API via Fetch com JavaScript) foi **gerada com o auxílio de Inteligência Artificial**. 

Ter essa interface construída rapidamente pela IA me permitiu ter um ambiente real e interativo para testar minha API na prática, mantendo meu foco 100% direcionado na engenharia de dados, segurança e nas regras de negócio do servidor. Além de incluir boas práticas de UX, como a desativação de histórico intrusivo (`autocomplete="off"`).

## 🛠️ Tecnologias e Ferramentas Utilizadas

**Back-End (Desenvolvimento Principal):**
* Python 3
* FastAPI (Framework web de alta performance)
* Uvicorn (Servidor ASGI)
* SQLite3 & SQLiteStudio (Gerenciamento e Modelagem do Banco de Dados)

**Front-End (Gerado via IA para testes da API):**
* HTML5, CSS3 (Design responsivo e variáveis)
* JavaScript (ES6+, Fetch API, Async/Await)

## 🚀 Como rodar o projeto localmente

### 1. Pré-requisitos
* Python instalado na máquina.
* Uma IDE como o VS Code (recomendado usar a extensão *Live Server*).

### 2. Configurando o Backend
No terminal da pasta do projeto, instale as dependências necessárias:
```bash
pip install fastapi uvicorn
Inicie o servidor do FastAPI:

Bash
uvicorn main:app --reload
A API estará rodando em http://127.0.0.1:8000

3. Rodando o Frontend
Com o backend rodando e o terminal aberto, vá até o arquivo index.html, clique com o botão direito e selecione "Open with Live Server" (geralmente rodando na porta 5500). O sistema abrirá automaticamente no seu navegador.

Desenvolvido por Cauã como projeto prático de Arquitetura de Software e APIs.