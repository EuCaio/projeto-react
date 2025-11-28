# 📇 Gerenciador de Contatos

Uma aplicação moderna de gerenciamento de contatos desenvolvida com **React**, **TypeScript** e **Vite**.

## 🎯 Sobre o Projeto

Este projeto foi desenvolvido como exercício final do módulo de React, demonstrando o domínio dos principais conceitos do framework:

- ✅ Componentes funcionais reutilizáveis
- ✅ Hooks (useState e useEffect)
- ✅ Formulários controlados
- ✅ Interação entre componentes (props e lifting state up)
- ✅ Estilização organizada com CSS
- ✅ TypeScript para tipagem estática
- ✅ Persistência de dados com localStorage

## 🚀 Funcionalidades

- **Adicionar Contatos**: Cadastre novos contatos com nome, email, telefone e categoria
- **Editar Contatos**: Atualize informações de contatos existentes
- **Excluir Contatos**: Remova contatos da lista
- **Buscar Contatos**: Pesquise por nome, email ou telefone
- **Filtrar por Categoria**: Visualize apenas contatos pessoais ou de trabalho
- **Persistência**: Dados salvos automaticamente no localStorage
- **Estatísticas**: Visualize o total de contatos por categoria

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca para construção de interfaces
- **TypeScript** - Superset JavaScript com tipagem estática
- **Vite** - Build tool e dev server ultra-rápido
- **CSS3** - Estilização moderna e responsiva

## 📁 Estrutura do Projeto

```
projeto-final-react/
├── src/
│   ├── components/
│   │   ├── ContactCard.tsx      # Componente de exibição de contato
│   │   ├── ContactCard.css
│   │   ├── ContactForm.tsx      # Formulário controlado
│   │   ├── ContactForm.css
│   │   ├── ContactList.tsx      # Lista de contatos
│   │   ├── SearchBar.tsx        # Barra de busca e filtros
│   │   └── SearchBar.css
│   ├── types/
│   │   └── Contact.ts           # Interfaces TypeScript
│   ├── App.tsx                  # Componente principal
│   ├── App.css
│   ├── main.tsx                 # Entry point
│   └── index.css                # Estilos globais
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Componentes

### 1. ContactCard
Componente reutilizável que exibe as informações de um contato individual.

**Props:**
- `contact`: Objeto com dados do contato
- `onEdit`: Função callback para edição
- `onDelete`: Função callback para exclusão

### 2. ContactForm
Formulário controlado para adicionar ou editar contatos.

**Props:**
- `onSubmit`: Função para processar dados do formulário
- `onCancel`: Função para cancelar operação
- `initialData`: Dados iniciais para edição (opcional)

**Recursos:**
- Validação de campos obrigatórios
- Validação de formato de email
- Feedback visual de erros

### 3. ContactList
Container que renderiza a lista de ContactCards.

**Props:**
- `contacts`: Array de contatos a exibir
- `onEdit`: Handler para edição
- `onDelete`: Handler para exclusão

### 4. SearchBar
Componente de busca e filtro de contatos.

**Props:**
- `onSearch`: Callback com termo de busca
- `onCategoryFilter`: Callback com categoria selecionada

## 🔧 Hooks Utilizados

### useState
- Gerenciamento de lista de contatos
- Estado do formulário (aberto/fechado)
- Contato em edição
- Termo de busca
- Filtro de categoria
- Dados do formulário

### useEffect
- **Carregamento inicial**: Busca contatos do localStorage ao montar o componente
- **Persistência**: Salva contatos no localStorage quando a lista é atualizada
- **Filtragem**: Atualiza lista filtrada quando busca ou categoria mudam

## 💻 Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório ou navegue até a pasta do projeto:
```bash
cd projeto-final-react
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Acesse no navegador:
```
http://localhost:5173
```

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## 📱 Design Responsivo

A aplicação é totalmente responsiva e se adapta a diferentes tamanhos de tela:
- **Desktop**: Layout em grid com múltiplas colunas
- **Tablet**: Grid adaptativo
- **Mobile**: Layout em coluna única

## 🎯 Conceitos React Demonstrados

1. **Componentes Funcionais**: Todos os componentes utilizam a sintaxe de função
2. **Props**: Comunicação entre componentes pai e filho
3. **Lifting State Up**: Estado gerenciado no App.tsx e distribuído via props
4. **Controlled Components**: Inputs controlados pelo estado React
5. **Hooks**: useState para estado local e useEffect para efeitos colaterais
6. **Conditional Rendering**: Renderização condicional do formulário e estado vazio
7. **Lists & Keys**: Renderização de listas com keys únicas
8. **Event Handling**: Manipulação de eventos de formulário e cliques

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais.

---

Desenvolvido com ❤️ usando React + TypeScript + Vite
