# Fake Store E-commerce

Um e-commerce moderno desenvolvido com Next.js, TypeScript e Tailwind CSS.

## 🚀 Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

- [Next.js](https://nextjs.org/) (v16.0.0) - Framework React para produção
- [TypeScript](https://www.typescriptlang.org/) - Tipagem estática
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utilitário
- [ESLint](https://eslint.org/) - Linting de código
- [Prettier](https://prettier.io/) - Formatação de código
- [Axios](https://axios-http.com/) - Cliente HTTP

## 💻 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) (geralmente vem com Node.js)

## 🏃‍♂️ Executando o projeto

1. Clone o repositório

```bash
git clone [url-do-repositorio]
cd ecommerce-teste
```

2. Instale as dependências

```bash
npm install
```

3. Execute o servidor de desenvolvimento

```bash
npm run dev
```

O projeto estará disponível em [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
ecommerce-teste/
├── public/           # Arquivos estáticos
├── src/
│   ├── app/         # Rotas e layouts do Next.js App Router
│   ├── components/  # Componentes React reutilizáveis
│   │   ├── Product/   # Componentes relacionados a produtos
│   │   └── ...
│   ├── helper/      # Funções auxiliares
│   ├── hooks/       # Custom hooks React
│   └── types/       # Definições de tipos TypeScript
├── .editorconfig    # Configurações do EditorConfig
├── .eslintrc.js     # Configurações do ESLint
├── .prettierrc      # Configurações do Prettier
├── next.config.ts   # Configurações do Next.js
├── tailwind.config.js # Configurações do Tailwind CSS
└── tsconfig.json    # Configurações do TypeScript
```

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter e corrige problemas
- `npm run format` - Formata o código com Prettier

## 🔧 Configurações de Desenvolvimento

O projeto inclui várias configurações para melhorar a experiência de desenvolvimento:

- **EditorConfig**: Mantém a consistência do estilo de código entre diferentes editores
- **ESLint**: Garante a qualidade do código e previne erros
- **Prettier**: Formata o código automaticamente
- **TypeScript**: Oferece tipagem estática para prevenção de erros
- **Tailwind CSS**: Utilizado para estilização com classes utilitárias

## 🤝 Como Contribuir

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
