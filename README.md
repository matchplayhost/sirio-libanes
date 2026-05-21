# Pack compatibilizado — Login + Planejamento

Este pacote une a tela de **Login** e a tela inicial de **Planejamento** em um único projeto React/Vite.

## Estrutura

```txt
sirio_obras_app_pack/
├─ index.html
├─ package.json
├─ public/
│  └─ assets/
│     ├─ logos
│     ├─ imagem do prédio
│     └─ referências visuais
└─ src/
   ├─ App.jsx
   ├─ main.jsx
   ├─ pages/
   │  ├─ LoginPage.jsx
   │  └─ PlanejamentoPage.jsx
   └─ styles/
      ├─ login.css
      └─ dashboard.css
```

## Como rodar

No terminal, dentro da pasta do projeto:

```bash
npm install
npm run dev
```

Depois abra o endereço exibido pelo Vite.

## Como funciona

- A aplicação abre primeiro na tela de login.
- Ao clicar em **Entrar**, ela navega para a tela **Planejamento**.
- Ainda não existe backend/autenticação real; o fluxo é apenas visual para prototipação.

## Como pedir para o Claude aplicar no seu projeto

Use este prompt:

```txt
Tenho este pack React/Vite com duas telas já compatibilizadas: LoginPage e PlanejamentoPage.
Quero aplicar no meu projeto atual sem quebrar backend, autenticação, Electron ou Supabase.
Analise a estrutura e me diga exatamente:
1. quais arquivos copiar;
2. onde colar cada arquivo;
3. quais imports ajustar;
4. quais assets mover;
5. quais dependências instalar.
Não substitua package.json, main.js, preload.js, arquivos do Electron, .env ou backend sem minha autorização.
```

## Dependência importante

A tela de Planejamento usa `lucide-react` para os ícones.

```bash
npm install lucide-react
```
