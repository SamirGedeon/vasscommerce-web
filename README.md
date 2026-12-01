# VassCommerce Web

Painel acadêmico de catálogo para a API VassCommerce. Desenvolvido por Samir Gedeon Machado na atividade de Laboratório de Programação FullStack.

## Vitrine pública

A [vitrine no GitHub Pages](https://samirgedeon.github.io/vasscommerce-web/) tem destaques interativos de setup, monitores e áudio, além de busca, ofertas, ordenação por preço e detalhes dos produtos. O cabeçalho acompanha a rolagem, e os cartões entram em cena ao chegar à área visível. O movimento acompanha a preferência de acessibilidade do navegador.

Os dados vêm de uma exportação da API da atividade. Para reconstruir a publicação, rode `npm ci` e `npm run build:pages`. O GitHub Pages serve a pasta `docs/` da branch `main`.

O modo local abaixo usa a API Java e tem os recursos de cadastro, edição e exclusão.

## Requisitos

- Node.js 22.12 ou mais recente na série 22, ou Node.js 24, com npm.
- JDK 17 ou mais recente.
- Arquivo `vasscommerce-api.jar` fornecido com a atividade.

Confira com `node -v`, `npm -v` e `java -version`.

Se o PowerShell mostrar Java 8 quando já houver um JDK 17 ou mais recente no computador, selecione esse JDK para o terminal da API. Substitua o caminho pelo diretório real do JDK, que contém a pasta `bin`.

```powershell
$jdk = 'C:\caminho\para\jdk-21'
$env:Path = (Join-Path $jdk 'bin') + ';' + $env:Path
java -version
```

## Execução

**Terminal 1 — API.** Navegue até a pasta que contém o JAR. No pacote de código-fonte entregue pelo professor, o arquivo fica em `vasscommerce-api/target`.

```powershell
java -jar vasscommerce-api.jar
```

Aguarde a mensagem `Started VassCommerceApiApplication` e mantenha o terminal aberto. Confira a [lista de categorias](http://localhost:8080/api/categorias) e o [Swagger](http://localhost:8080/swagger-ui.html).

**Terminal 2 — Front-end.** Entre na pasta `vasscommerce-web` e rode:

```powershell
npm ci
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173). No PowerShell, use `npm.cmd` no lugar de `npm` se a política de execução bloquear `npm.ps1`.

O Vite repassa os caminhos `/api` para a porta 8080, tanto em desenvolvimento quanto no preview. Para as requisições de mesma origem do Vite, o proxy envia ao Spring o cabeçalho Origin da API, inclusive no preview da porta 4173. O banco da API fica em memória e começa com Acessórios vazia, como no tutorial. Após reiniciar o Java, cadastre novamente **Hub USB-C de Samir Gedeon Machado** em **Acessórios**, com preço 129,90, promoção 99,90 e estoque 3.

### Verificação e preview

```powershell
npm run lint
npm run build
npm run preview
```

Com a API ainda aberta, acesse [http://localhost:4173](http://localhost:4173).

## Entrega acadêmica

Use a versão local com a API Java para os testes e os quatro prints do tutorial. Entregue no AVA o endereço do repositório ou o ZIP do código-fonte sem `node_modules`, junto com os prints da vitrine, do erro 400, do erro 422 e do cadastro com o nome do aluno e o aviso verde.

## Aparência e imagens

A vitrine usa cabeçalho violeta translúcido, fundo escuro e destaques de setup, monitores e áudio. As fotos ilustrativas ficam em `src/assets/catalogo/`. Nos produtos iniciais, o ID mantém a foto associada após uma edição do nome. Os itens sem imagem exibem “Sem foto”. As descrições, os preços e o estoque vêm da API. A fonte Manrope e sua licença ficam em `src/assets/fontes/`.

A marca horizontal, a versão clara usada no cabeçalho e o favicon ficam na pasta `public/`.

## Telas

- **Vitrine** — lista os produtos, exibe a promoção e o preço original riscado, sinaliza estoque zero e permite buscar por nome, filtrar por categoria, ver ofertas e ordenar pelo preço em vigor. Os cartões abrem os detalhes do produto. Na versão local, também permitem editar e excluir com confirmação.
- **Formulário** — serve para criar e editar. Aceita vírgula ou ponto nos valores e exige número inteiro de unidades. As validações 400 da API aparecem sob os campos, e a mensagem 422 aparece no topo. Quando o produto é salvo, o catálogo volta com o aviso verde.

## Organização

| Caminho | Responsabilidade |
| --- | --- |
| `src/main.jsx` | Monta o React no HTML. |
| `src/App.jsx` | Alterna as duas telas e mantém os avisos de operação. |
| `src/features/catalogo/pages/` | Coordena a vitrine e o formulário. |
| `src/features/catalogo/components/` | Renderiza o filtro, a lista, os cartões e os campos do formulário. |
| `src/features/catalogo/hooks/` | Busca categorias, lista produtos ou carrega um produto, com cancelamento de consultas. |
| `src/features/catalogo/services/` | Expõe as operações REST documentadas de categorias e produtos. |
| `src/features/catalogo/utils/produtoFormulario.js` | Converte campos de texto e JSON nos dois sentidos e verifica campos obrigatórios. |
| `src/shared/api/http.js` | Centraliza o Fetch, o JSON, os códigos HTTP e as falhas de comunicação. |
| `src/shared/components/` e `src/shared/utils/` | Guarda cabeçalho, avisos, campos e formatação de moeda. |
| `src/index.css`, `src/catalogo.css`, `src/formulario.css` | Estilos base, da vitrine e do formulário. |
| `vite.config.js` e `jsconfig.json` | Configuram o proxy e o alias `@` para `src/`. |

Os arquivos `index.js` exportam os componentes e as páginas usados por outras partes do projeto.

## Dependências

`npm ci` instala todo o conjunto a partir de `package-lock.json`.

| Dependência | Uso |
| --- | --- |
| `react` e `react-dom` | Componentes, estado e renderização no navegador. |
| `vite` e `@vitejs/plugin-react` | Servidor, proxy, hot reload e build. |
| `oxlint` | Análise estática com `npm run lint`. |
| `@types/react` e `@types/react-dom` | Tipos fornecidos pelo template para completar código no editor. O projeto usa JavaScript. |

Fetch, AbortController e Intl fazem parte da plataforma web. A navegação segue o estado do React.
