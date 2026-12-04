# Formulário de Inscrição — Programa Trilhas

Página de cadastro responsiva desenvolvida como parte do **Desafio 2: Formulário com Validação** do **Programa Trilhas (INOVA Maranhão)**, reproduzindo fielmente o layout proposto no Figma e aplicando regras de validação em tempo real com JavaScript puro.

## Objetivo do Desafio

Construir em dupla uma interface de inscrição web com conferência obrigatória dos dados digitados antes do envio, exibindo alertas claros logo abaixo de cada campo inválido, além de praticar versionamento colaborativo com Git e GitHub.

## Funcionalidades Implementadas

- **Layout fiel ao Figma:** estrutura em duas colunas (painel de formulário à esquerda e ilustração institucional fixa à direita) com adaptação responsiva para dispositivos móveis.
- **Alternância de Tema (Claro / Escuro):** botão flutuante com persistência no `localStorage` e detecção automática da preferência do sistema operacional (`prefers-color-scheme`) sem *flash* visual ao carregar.
- **Máscaras de Digitação:** formatação automática para **CPF** (`000.000.000-00`) e **Data de Nascimento** (`dd/mm/aaaa`).
- **Validação Completa no Envio e em Tempo Real:** verificação ao sair do campo (`blur`), atualização instantânea durante a correção (`input`) e checagem simultânea de todos os campos no envio (`submit`).

### Regras de Validação dos Campos

| Campo | Regra Conferida |
| :--- | :--- |
| **Telefone** | Exige DDD + número (10 ou 11 dígitos numéricos) e bloqueia letras. |
| **E-mail** | Verifica formato válido com `@` e domínio (ex.: `nome@email.com`). |
| **CPF** | Exige 11 dígitos, bloqueia sequências repetidas (`111.111.111-11`) e valida os dois dígitos verificadores. |
| **Data de nascimento** | Verifica existência real no calendário (ex.: rejeita `31/02`) e impede datas futuras. |

## Estrutura de Arquivos

```text
├── indexP.html        # Estrutura semântica do formulário e painel visual
├── stylep.css         # Estilização, responsividade e variáveis de tema (claro/escuro)
├── script.js          # Máscaras e regras de validação dos campos
├── tema.js            # Controle de alternância e persistência do tema claro/escuro
├── favicon.svg        # Ícone da aba do navegador
├── img/
│   └── ilustracao.png # Ilustração do painel lateral direito
└── README.md          # Documentação do projeto