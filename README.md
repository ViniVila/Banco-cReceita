# 💳 SENAI Bank

Aplicativo mobile de gerenciamento financeiro desenvolvido com **React Native** e **Expo**, criado como projeto acadêmico no SENAI.

O SENAI Bank permite registrar receitas e despesas, acompanhar o saldo disponível e consultar o histórico de movimentações de forma simples e organizada.

---

## 📱 Sobre o Projeto

O **SENAI Bank** foi desenvolvido com o objetivo de simular uma aplicação bancária, permitindo ao usuário controlar suas movimentações financeiras.

### Principais funcionalidades

- 🔐 Tela de Login
- 📊 Dashboard financeiro
- 💰 Cadastro de receitas
- 💸 Cadastro de despesas
- 🧾 Extrato de movimentações
- 🏷️ Categorização de movimentações
- 📈 Cálculo automático do saldo
- 🔢 Contador de movimentações
- ⚠️ Validação de saldo disponível
- 📱 Compatibilidade com Android, iOS e Web

---

## 🚀 Tecnologias Utilizadas

- React Native
- Expo
- JavaScript
- React Hooks
- useState
- useMemo
- React Navigation
- Native Stack Navigator

---

## 📂 Estrutura do Projeto

```text
SENAI-Bank/
│
├── App.js
├── AppOLD.js
├── app.json
├── index.js
│
└── src/
    └── screens/
        ├── LoginScreen.js
        ├── DashboardScreen.js
        ├── MovementFormScreen.js
        └── StatementScreen.js]
🖥️ Telas da Aplicação
🔐 Login

Tela inicial do aplicativo, responsável pelo acesso do usuário.

📊 Dashboard

Apresenta as principais informações financeiras:

Saldo disponível
Total de entradas
Total de saídas
Quantidade de movimentações

Os valores são atualizados automaticamente conforme novas movimentações são cadastradas.

💸 Nova Movimentação

Permite cadastrar uma nova movimentação informando:

Descrição
Valor
Tipo
Categoria
Tipos disponíveis
Receita
Despesa
Categorias disponíveis
Alimentação
Transporte
Educação
Salário
Lazer
Outros
🧾 Extrato

Exibe todas as movimentações cadastradas pelo usuário.

Cada movimentação possui:

ID
Descrição
Valor
Tipo
Categoria
Data
⚙️ Funcionamento

As movimentações são armazenadas utilizando o useState do React.

O saldo é calculado automaticamente de acordo com as movimentações:

Saldo = Receitas - Despesas

As entradas e saídas também são calculadas separadamente.

🛡️ Validação de Saldo

O sistema verifica se o usuário possui saldo suficiente antes de realizar uma despesa.

Exemplo
Saldo disponível: R$ 500,00
Despesa:          R$ 600,00


Resultado:
Pagamento não realizado.

Caso o valor da despesa seja maior que o saldo disponível, uma mensagem de erro é exibida ao usuário.

🔄 Fluxo da Aplicação
             ┌─────────────┐
             │    Login    │
             └──────┬──────┘
                    │
                    ▼
             ┌─────────────┐
             │  Dashboard  │
             └──────┬──────┘
                    │
          ┌─────────┴─────────┐
          ▼                   ▼
 ┌──────────────────┐  ┌───────────────┐
 │ Nova Movimentação│  │    Extrato    │
 └────────┬─────────┘  └───────────────┘
          │
          ▼
 ┌──────────────────┐
 │ Receita/Despesa  │
 └────────┬─────────┘
          │
          ▼
 ┌──────────────────┐
 │  Atualiza Saldo  │
 └──────────────────┘
📦 Instalação
1. Clone o repositório
git clone https://github.com/seu-usuario/senai-bank.git
2. Entre na pasta do projeto
cd senai-bank
3. Instale as dependências
npm install
4. Inicie o projeto
npx expo start
📱 Executando o Aplicativo
Android
npx expo start --android
iOS
npx expo start --ios
Web
npx expo start --web
🧩 Principais Arquivos
App.js

Responsável pelo funcionamento principal da aplicação, incluindo:

Gerenciamento das movimentações
Cálculo do saldo
Cálculo de entradas
Cálculo de saídas
Cadastro de movimentações
Navegação entre as telas
MovementFormScreen.js

Responsável pelo formulário de cadastro de novas movimentações.

DashboardScreen.js

Responsável pela apresentação das principais informações financeiras.

StatementScreen.js

Responsável pela exibição do extrato.

LoginScreen.js

Responsável pela tela inicial de login.

index.js

Responsável por registrar o componente principal App no Expo.

app.json

Arquivo de configuração do projeto Expo.

📊 Status do Projeto
Funcionalidade	Status
Login	✅
Dashboard	✅
Receitas	✅
Despesas	✅
Categorias	✅
Cálculo de saldo	✅
Entradas	✅
Saídas	✅
Extrato	✅
Contador de movimentações	✅
Validação de saldo	✅
Android	✅
iOS	✅
Web	✅
🔮 Melhorias Futuras

Algumas funcionalidades que podem ser adicionadas futuramente:

🔐 Autenticação real de usuários
👤 Cadastro de usuários
🗄️ Banco de dados
☁️ Persistência das movimentações
📊 Gráficos financeiros
🔎 Filtros no extrato
📅 Filtro por período
✏️ Edição de movimentações
🗑️ Exclusão de movimentações
🔔 Sistema de notificações
🌐 Integração com API
🔒 Criptografia de dados
👨‍💻 Projeto Acadêmico

Projeto desenvolvido no contexto do curso de Desenvolvimento de Sistemas do SENAI, com foco na aplicação prática de conceitos de:

Desenvolvimento Mobile
React Native
JavaScript
Navegação entre telas
Gerenciamento de estado
Lógica de programação
Validação de dados
Organização de projetos
📄 Licença

Este projeto foi desenvolvido para fins educacionais e acadêmicos.

<div align="center">
💳 SENAI Bank

Organização financeira na palma da mão.

</div> ```
