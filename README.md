# Home do Observatório de Justiça Climática

**Equipe 10** - Governo Aberto (ACH3778) - Projeto Integrador 2026

## Sobre o projeto

Este repositório contém os artefatos desenvolvidos pela Equipe 10 para o módulo **Página Inicial** do Observatório de Justiça Climática de São Vicente. Nosso objetivo é criar um protótipo navegável que sirva como porta de entrada do observatório, apresentando a iniciativa, seus módulos, indicadores de destaque e ferramentas de busca e navegação.

## Integrantes

- Bruno Henrique Ferreira Correia - 11796926
- João Gabriel De Senna Lamolha - 14777879
- Guilherme Secundo Santos - 14760297
- Cauã Gabriel Muniz dos Santos - 14564405
- Pedro Henrique Marchi de Freitas Branco - 12543075
- Leonel Gabriel Muniz - 147778136

## Dados e origem

- **Bairros:** setores censitários do **Censo 2022 (IBGE)** dissolvidos por `NM_BAIRRO`.
  `renda` = média ponderada pela população (R$); `pop` = soma; `densidade` = hab/km².
- **Vulnerabilidade climática (0–100):** índice composto, transparente:
  `0.40·(renda invertida) + 0.15·densidade + 0.15·inundação + 0.15·deslizamento + 0.15·favela`.
  Ajuste os pesos no script de preparação dos dados, se quiser.
- **Escolas:** INEP (lat/long). **Saúde:** CNES/DATASUS (coordenadas corrigidas; ~97 sem
  coordenada usam o centro do bairro como aproximação — marcadas com "(aprox.)").
- **Inundação / favelas:** polígonos. **Deslizamento / contaminadas:** pontos.

## Identidade visual

Cores e tipografia oficiais Coop Clima São Vicente estarão em `css/identidade.css`.

## Frameworks e bibliotecas

Site estático em **HTML/CSS/JavaScript**, com mapa em [Leaflet](https://leafletjs.com/).

## Publico alvo

- Sociedade Civil
- Organizações não governamentais
- Prefeituras
- Jornalistas
- População de São Vicente
- Estudantes
- Professores
- Mundo inteiro
- Humanos
- Animais


## Ideias

- Mapa interativo de bairros com dados de vulnerabilidade climática, escolas e saúde.
- Facilitar o compatibilidade com os projetos dos outros grupos.
- Visual agradavel e intuitivo.
-
