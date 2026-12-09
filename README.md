# Treinamento JR — Safe Park (TI)

Repositório de estudos práticos em Node.js da trilha de desenvolvimento backend (Etapa 2). Cada arquivo na pasta `src/` funciona de forma independente para facilitar os testes direto no terminal.

## Tecnologias Utilizadas

- **Node.js** (ES Modules)
- **Axios** — Requisições HTTP (consulta de CEP)
- **Dotenv** — Gerenciamento de variáveis de ambiente
- **Nodemailer** — Envio de e-mails (próximas etapas)

## Estrutura do Projeto

```text
treinamento-jr-safepark/
├── src/
│   ├── calculadora.js        # Operações matemáticas básicas com if/else
│   ├── calcularDesconto.js   # Cálculo de descontos por faixa de valor
│   ├── filtrarprodutos.js    # Filtro de produtos por ID, nome e estoque
│   └── consultarCep.js        # Consulta de endereço na API ViaCEP
├── .env                      # Variáveis de ambiente
├── .gitignore                # Ignora node_modules/ e .env
└── package.json              # Dependências e configurações do projeto