# 05 — Geração Automatizada do Currículo PDF

## Objetivo

Integrar o currículo profissional ao portfólio, permitindo gerar uma versão em PDF de forma automatizada.

## Orientações utilizadas com IA

- Criar uma página HTML específica para o currículo.
- Desenvolver um modelo profissional com foco em compatibilidade ATS (Applicant Tracking System).
- Utilizar as informações centralizadas no arquivo `js/dados.js`.
- Organizar formação acadêmica, experiências profissionais, competências e contatos.
- Configurar a exportação do currículo para PDF.
- Automatizar a geração do documento utilizando GitHub Actions.
- Salvar o PDF gerado no diretório `documentos`.
- Configurar o fluxo para atualizar o currículo quando as informações do projeto forem modificadas.

## Arquivos envolvidos

- `curriculo.html`: estrutura visual do currículo.
- `js/dados.js`: fonte das informações profissionais.
- `.github/workflows/gerar-curriculo.yml`: configuração da automação.
- `documentos/Pedro_Henrique_Martins_Ribeiro_CV.pdf`: currículo gerado.

## Tecnologias e ferramentas

- HTML5
- JavaScript
- Playwright
- GitHub Actions
- PDF

## Resultado

Foi implementado um processo automatizado