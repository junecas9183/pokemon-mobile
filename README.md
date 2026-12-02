# Pokémon Aleatório

Aplicativo mobile desenvolvido com **Ionic + Angular** para a revisão da AV2 da disciplina de Mobile.

## Autor

| Nome | Matrícula |
| --- | --- |
| José Edeilson da Silva Junior | 01805046 |

## Objetivo

O app consulta a [PokéAPI](https://pokeapi.co/) e mostra um Pokémon aleatório (ID entre 1 e 100) com:

- imagem (sprite oficial);
- nome;
- peso convertido de hectogramas para **kg** (`weight / 10`).

O aplicativo possui **duas telas**, acessadas pelas abas na parte inferior:

| Tela | Rota | Botão |
| --- | --- | --- |
| Tela 1 — Pokémon Aleatório | `/tabs/home` | **Buscar Pokémon** |
| Tela 2 — Outro Pokémon Aleatório | `/tabs/outro-pokemon` | **Buscar Outro Pokémon** |

Cada tela guarda o seu próprio Pokémon e faz a sua própria consulta, de forma independente. Durante a requisição é exibido um indicador de carregamento e, se a consulta falhar (sem internet, erro da API etc.), aparece uma mensagem de erro amigável.

## Tecnologias utilizadas

- [Ionic Framework](https://ionicframework.com/) 9
- [Angular](https://angular.dev/) 22 com **NgModules** (sem componentes standalone)
- TypeScript
- RxJS (`Observable` + `subscribe()`)
- `HttpClient` do Angular
- [PokéAPI](https://pokeapi.co/) — `GET https://pokeapi.co/api/v2/pokemon/{id}`

## Estrutura do projeto

```
src/app/
├── models/
│   └── pokemon.model.ts          # Tipos da resposta da API e do Pokémon exibido
├── services/
│   └── pokemon.service.ts        # Sorteio do ID e comunicação com a PokéAPI (HttpClient)
├── shared/
│   ├── pokemon-card/             # Card com imagem, nome e peso
│   └── shared.module.ts
├── tabs/                         # Navegação por abas entre as duas telas
├── home/                         # Tela 1 — Pokémon Aleatório
├── outro-pokemon/                # Tela 2 — Outro Pokémon Aleatório
├── app-routing.module.ts
└── app.module.ts
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20.19 ou superior (recomendado: versão LTS mais recente)
- npm (instalado junto com o Node.js)
- Ionic CLI (opcional, mas recomendado):

```bash
npm install -g @ionic/cli
```

## Como executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/<seu-usuario>/pokemon-mobile.git
   cd pokemon-mobile
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o aplicativo no navegador:

   ```bash
   ionic serve
   ```

   ou, sem o Ionic CLI:

   ```bash
   npm start
   ```

4. Acesse `http://localhost:8100` (com `ionic serve`) ou `http://localhost:4200` (com `npm start`).
   Para simular um celular, abra as ferramentas do desenvolvedor do navegador (F12) e ative o modo de dispositivo móvel.

## Outros comandos

| Comando | Descrição |
| --- | --- |
| `npm run build` | Gera a versão de produção na pasta `www/` |
| `npm test` | Executa os testes unitários |
| `npm run lint` | Verifica o padrão do código |

## Como usar

1. Na **Tela 1**, toque em **Buscar Pokémon**.
2. Aguarde o carregamento: o app mostra a imagem, o nome e o peso em kg.
3. Toque na aba **Tela 2** e use o botão **Buscar Outro Pokémon** para fazer uma nova consulta independente.
4. Cada novo toque no botão sorteia outro Pokémon.
