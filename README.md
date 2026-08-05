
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
- Leonel Marcoantonio Morgado - 147778136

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

## Ideias

- Mapa interativo de bairros com dados de vulnerabilidade climática, escolas e saúde.
- Facilitar o compatibilidade com os projetos dos outros grupos.
- Visual agradavel e intuitivo.
- Hub de informações

## TODO
- [ ] Criação da Planilha para os outros grupos preencherem
- [ ] Compatibilidade com o grupo 1, 2, 4, 5 e 9.
- [ ] Parte de Contato
- [ ] Links Instagram , facebook, outras paginas
- [ ] Videos? 
- [ ] Acessibilidade

## OUTROS GRUPOS
1. Publico alvo :cidadãos de São Vicente, conhecer o bairro melhor,um dashboard, um mapinha, densidade populacional, usar o excel disponibilizados, alguns graficos e mapas. Forma de consulta. Responsivo para mobile. Site. 
2. Publico alvo : gestores, Mapa das Desigualdades, Saneamento básico,  Instutições de ensino publicas e privadas, saude, presença de parques, turismo,mapa da violencia, Vulnerabilidades: Enovoado, Futuro: Prefeitura coletar mais dados, Mapa com varios overlays.
3. Publico alvo : Sociedeadea civil Serviços Publicos : Mapa interativo,  ver oq tem por perto, e quais serviços essa unidade oferece. Municipal, Estadual, PArticular, Ensimo infantil, fundamental ou médio. Visão agregada dos bairros, compara bairros, cruzar habitantes por serviços, cartografia de serviços. Link pro maps para guiar a pessoa até a unidade. Onde tem os remedios, questão de acessibilidade. Saude e Educação , e mais talvez. Poupa tempo, acolhimento a mulher, policia?. Carta de serviços da prefeitura -> Mapa Interativo = Cartografia de serviços.
4. Publico alvo : Cidadãos no geral e o gestores publico, comunidade cientifica, 2 entregas : 1 mais simples com infomações de urgenciae uma visão mais tecnica. Pagina Web PC + Mobile. Risco de inundação e Deslizamento. Historico de chuvas, com base de matérias de jornais. (mapa tambem)
5. Sobreposição de vulnerabilidde social e risco climatico, criar um **score**, um mapa de calor, um ranking.  Publico Alvo: Gestores e Pesquisadores. Decidi onde colocar um hospital, uma escola, onde sofre de enchentes. Panorama de cada bairro, e um relatório no que tange a justiça climatica. Filtrar identificadores no score.
6. Saude e Clima, eventos climaticos afeta os serviços publicos de saude, Publico Alvo: gestores publicos. Unidades saudes proximas das areas de inundações, analises extras, Site para os gestores visualizarem os dados, Mapa interativo, grafico de pizza, listagens, usa dados sugeridos. Quais bairros tem mais ou menos unidades de saudes, quais tipos, perigo de inundação, quais grupos esta nessa area afetada, trabalho futuro -> escolas e unidades de saude que fecham para a consulta, alimentado por dados que as UBS enviariam para o sistema. Sugestão para uso dos dados: Governo pensar para onde direcionar a população caso uma ubs esteja fechada. 
7. Educação e Território. Escolas precisam reportar falta de aulas em caso de eventos climaticos. Publico Alvo: Secretarias de Educação e escolas. Como eventos climaticos afetam a qualidade da educação das escolas. Site com 2 partes, 1 as escolas podem reportar que não teve aula devido a eventos climaticos, um dashboard que crusa informações com quantas crianças foram afetadass, quantos dias, chuvas, etc, por bairro. Os diretores de escola que alimentariam a base. incluir calor. incluir outros. 
8. Publico alvo :  2 viés: 1:converasr com a sociedade se a pessoa esta numa area contaminada ou proxima e os cuidados necessarios. 2: gestores publico e match area contaminada e unidades publicas(creches, escolas, postos de saude) FIGMA, microserviço, backend 
9. Portal de dados abertos. Publico Alvo: tecnico, cruzar dados de bases diferentes(Ibge,cebrae,etc) seria dificil fazer a tradução. Foco em conveniencia, filtros, visualizações, diferentes, boas praticas de acessibilidade, dados atualizados, diminuir a carga cognitiva. interface web, desktop, baixar e pesquisar de forma eficiente. Web semantica.
