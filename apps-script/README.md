# Migração para Google Apps Script + Google Sites

Esta pasta contém a versão autossuficiente da aplicação pronta para rodar **exclusivamente no ambiente Google Workspace da empresa**, garantindo controle de acesso corporativo aos modelos oficiais de etiquetas e selos.

## Arquivos
- `Code.gs` — Backend mínimo em Google Apps Script (`doGet` + persistência por usuário via `PropertiesService`).
- `Index.html` — Aplicação completa com as 4 abas (**Selo Troca**, **Eventos**, **Cupom 10%** e **Natal V1/V2**), detecção automática **Ri Happy / PB Kids (`90XX`)** e exportação de PDF no formato exato de impressão térmica (`102mm × 48mm` para Selo Troca e `80mm` para cupons).

---

## Passo 1 — Criar o projeto no Google Apps Script

1. Acesse [script.google.com](https://script.google.com) logado na **conta corporativa** da empresa.
2. Clique em **Novo projeto** e dê um nome (ex.: `Gerador de Selos e Cupons`).
3. No arquivo `Código.gs` (ou `Code.gs`), apague o conteúdo padrão e cole todo o conteúdo de `apps-script/Code.gs`.
4. No menu esquerdo **Arquivos**, clique no botão **`+`** → **HTML**.
5. Nomeie o arquivo exatamente como **`Index`** (o Apps Script cria `Index.html`).
6. Apague o conteúdo padrão e cole todo o conteúdo de `apps-script/Index.html`.
7. Salve o projeto (`Ctrl + S`).

---

## Passo 2 — Publicar com acesso restrito à empresa (Segurança)

1. No canto superior direito, clique em **Implantar** → **Nova implantação**.
2. Clique na engrenagem ao lado de *Selecionar tipo* → escolha **App da Web**.
3. Configure:
   - **Descrição**: `v1 - Produção`
   - **Executar como**: **Eu** *(obrigatório para incorporar no Google Sites sem erro `X-Frame-Options: deny`, pois evita tela de autorização OAuth dentro do iframe)*.
   - **Quem tem acesso**: **Qualquer pessoa em [seu domínio corporativo]** *(garante que somente contas logadas da empresa consigam acessar)*.
4. Clique em **Implantar**, autorize as permissões solicitadas e **copie a URL do app da Web** (`https://script.google.com/a/macros/.../exec`).

> **Importante:** sempre que alterar o código no futuro, vá em **Implantar → Gerenciar implantações → editar (lápis) → Nova versão** para atualizar sem mudar a URL.

---

## Passo 3 — Incorporar no Google Sites

1. Crie ou abra a página no [sites.google.com](https://sites.google.com) na conta corporativa.
2. No menu direito, clique em **Inserir** → **Incorporar** → aba **Por URL**.
3. Cole a **URL do app da Web** copiada no Passo 2 e selecione **Página inteira** → **Inserir**.
4. Redimensione a caixa incorporada para ocupar a largura total da página e altura confortável (ex.: `900px` ou mais) para evitar barra de rolagem dupla.
5. Em **Compartilhar com outras pessoas**, restrinja o acesso do Google Sites apenas ao **domínio da empresa** (ou grupos específicos de lojas).
6. Clique em **Publicar**.

---

## Formatos de PDF gerados
- **Selo Troca**: `selo_troca.pdf` — paisagem `102mm × 48mm` (3 selos de `34mm × 48mm`).
- **Eventos / Cupom 10%**: `etiqueta.pdf` — bobina térmica `80mm` de largura.
- **Campanha de Natal**: `campanha_natal.pdf` — bobina térmica `80mm` de largura (P&B, Versão 1 ou Versão 2).
