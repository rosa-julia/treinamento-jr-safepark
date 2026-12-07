# Treinamento JR — Safe Park (TI)

Repositório de estudos e exercícios práticos da trilha de desenvolvimento backend (Node.js, integrações com Omie e Pipedrive, e migração para TypeScript).

## 🛠️ Tecnologias Utilizadas

* **Node.js** (ES Modules)
* **Axios** — Requisições HTTP
* **Dotenv** — Gerenciamento de variáveis de ambiente
* **Nodemailer** — Envio de notificações por e-mail

## 📁 Estrutura do Projeto

```text
treinamento-jr-safepark/
├── src/
│   ├── calculadora.js     # Operações matemáticas básicas com validação
│   ├── descontos.js       # Cálculo de descontos por faixa de valor e perfil
│   ├── produtos.js        # Filtro dinâmico de catálogo (categoria, preço e estoque)
│   ├── cep.service.js     # Consulta assíncrona na API ViaCEP via Axios
│   └── exportador.js      # Geração de arquivos JSON locais (fs/promises)
├── index.js               # Arquivo principal que orquestra os módulos
├── .gitignore             # Ignora node_modules/, .env e output/
└── package.json           # Dependências e configurações do projeto