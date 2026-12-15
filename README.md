<p align="center"><img src="public/assets/campusia-logo.jpg" alt="Identidade visual CampusIA" width="104"></p>

# CampusIA

**Sua vida no campus. Com mais clareza.**

Protótipo acadêmico do Campus IA, desenvolvido no contexto do curso de Sistemas de Informação da Universidade Federal de Uberlândia. Reúne acompanhamento de avaliações, planejamento de notas e orientação universitária para estudantes e professores.

[Explorar a demonstração](https://avalia-campus-ufu.carlos161175.chatgpt.site/) · [Executar localmente](#executar-localmente) · [Roteiro da apresentação](docs/DEMONSTRACAO.md) · [Estado das funcionalidades](docs/FUNCIONALIDADES.md)

> Demonstração independente, com dados fictícios. A escolha de perfil não é um login. Não há integração com o Portal UFU. O modo local funciona sem chave; a IA conectada é opcional e depende de configuração, autenticação da hospedagem e créditos de API.

![Entrada real do CampusIA](docs/capturas/01-inicio.jpg)

## Para quem e para quê

Para estudantes que precisam entender seus pontos e planejar as próximas avaliações, e professores que querem demonstrar um fluxo de organização de turmas, lançamento e publicação de resultados. O objetivo é tornar o semestre mais compreensível e aproximar a comunidade de canais institucionais identificados.

O sistema foi preparado para apresentação em sala. Não deve ser usado como registro acadêmico oficial ou para armazenar dados reais de estudantes.

## O que você pode experimentar

| Recurso | Situação nesta versão |
| --- | --- |
| Disciplinas, turmas e avaliações | Cadastro e edição locais; quatro disciplinas e seis estudantes fictícios por turma no cenário inicial |
| Notas e publicação | Lançamento docente, rascunhos e resultados publicados; exportação CSV demonstrativa |
| Desempenho | Soma de pontos, progresso e médias; rascunhos ficam fora do total apresentado ao aluno |
| Simulador | Cenários por avaliação, distribuição dos pontos necessários e indicação de meta impossível |
| Agenda | Avaliações do cenário de dezembro de 2026; sem sincronização institucional |
| Assistente local | Respostas por palavras-chave, fontes identificadas, feedback e curadoria local pelo professor |
| IA conectada | Cliente e servidor OpenAI implementados e testados com respostas simuladas; última chamada real registrada em 09/12/2026 bloqueada por falta de créditos |
| Central do Campus | Atalhos para serviços e fontes oficiais; sem consulta dos sites em tempo real |
| Voz do Estudante | Simulação de relato salvo no navegador; não envia manifestações à UFU |
| Apresentação | Entrada por perfil, roteiro guiado, modo de projeção e compartilhamento por QR |

Autenticação acadêmica, autorização entre perfis, administração central, banco compartilhado, integração com o Portal UFU e busca vetorial são próximos passos. Veja [as evidências no código](docs/FUNCIONALIDADES.md).

## Telas reais

| Acompanhamento do aluno | Gestão do professor |
| --- | --- |
| ![Painel do aluno com dados fictícios](docs/capturas/02-aluno.jpg) | ![Painel do professor com dados fictícios](docs/capturas/04-professor.jpg) |

![Simulador: 48 pontos publicados mais 12 planejados atingem a meta de 60](docs/capturas/03-simulador.jpg)

[Origem e contexto das capturas](docs/capturas/README.md). A identidade visual e as telas são as existentes no projeto.

## Tecnologias e arquitetura

| Camada | Implementação |
| --- | --- |
| Interface | HTML, CSS e JavaScript, sem framework de interface |
| Persistência | JSON em `localStorage`; preferências temporárias em `sessionStorage` |
| Cálculos | JavaScript determinístico em centésimos de ponto |
| Servidor opcional | JavaScript em módulo Worker compatível com a hospedagem Sites |
| IA | OpenAI Responses API; modelo configurável, padrão `gpt-4.1-mini` |
| Ferramentas e testes | Node.js, npm e `node:test`; sem dependências de aplicação instaláveis |

O navegador carrega `public/` e salva o cenário local. O assistente pode usar respostas locais ou chamar `/api/ai/chat`. O Worker valida a requisição, seleciona até três resumos por palavras-chave e consulta a OpenAI com a credencial do servidor. [Arquitetura e dados](docs/ARQUITETURA.md).

## Executar localmente

Pré-requisitos: **Git e Node.js 24 ou superior com npm**. A validação desta publicação usou Node.js 24.24.0 e npm 11.21.3.

```sh
git clone https://github.com/FelipeAViola/CampusIA.git
cd CampusIA
npm run dev
```

Abra **http://localhost:4173** e escolha **Sou estudante** ou **Sou professor**. Não é necessário executar `npm install`: o projeto usa recursos nativos do Node e não declara dependências externas. Para encerrar, use `Ctrl+C` no terminal.

Outra porta ou interface de rede:

```sh
npm run dev -- --host 127.0.0.1 --port 8080
```

As alterações ficam neste navegador e nesta origem. Outro navegador, dispositivo ou porta terá um cenário próprio. Use **Restaurar demonstração** no rodapé para voltar aos exemplos, após confirmar a restauração na tela.

### Verificar e gerar a compilação

```sh
npm test
npm run build
npm run check:artifact
npm run audit:publication
```

`build` gera `dist/server/index.js` com os recursos embutidos e o manifesto de hospedagem. `dist/` é gerado e não precisa ser versionado na versão principal. GitHub Pages serve somente conteúdo estático e não executa o Worker de IA.

## Configurar a IA

O modo local funciona imediatamente. Para IA conectada, configure segredos **na hospedagem do servidor**, nunca em `public/`, no README ou em um commit:

| Variável | Finalidade |
| --- | --- |
| `OPENAI_API_KEY` | Chave de API do projeto OpenAI, mantida no servidor |
| `OPENAI_MODEL` | Modelo disponível no projeto; padrão do código: `gpt-4.1-mini` |
| `AI_ALLOWED_EMAILS` | Contas autorizadas a usar a IA paga, separadas por vírgula |
| `OPENAI_API_KEY_ENCRYPTED` e `OPENAI_API_KEY_PRIVATE_KEY` | Alternativa à chave direta, para configuração cifrada pelo conector; ambos são secretos |

O [.env.example](.env.example) contém somente campos vazios e exemplos de configuração. **O preview local não lê `.env` e desabilita a IA paga deliberadamente.** Copiar esse arquivo não ativa o serviço. Os identificadores de organização e projeto OpenAI não substituem uma chave de API.

A integração atual depende da identidade confiável fornecida pela hospedagem Sites. Em outro provedor é necessário implementar a autenticação no servidor antes de ativar a chave. Nunca aceite cabeçalhos de identidade enviados diretamente pelo navegador. Consulte [a configuração e as limitações da IA](docs/IA.md).

O último teste real registrado retornou `credit_balance_exhausted` em 09/12/2026. Isso não confirma o saldo atual nem uma resposta generativa bem-sucedida. Os testes automatizados usam um provedor simulado e não consomem créditos.

## Banco de dados e privacidade

**Não há banco SQL ou serviço de banco conectado nesta versão.** Disciplinas, avaliações, notas, relatos fictícios e curadoria ficam em JSON no navegador, sob a chave `campusia-demo-v2` (estrutura interna versão 3). Não há sincronização ou backup central. O histórico de conversa fica em memória durante a execução.

PostgreSQL/Supabase e `pgvector` aparecem na proposta acadêmica como evolução, não como infraestrutura já implementada. [Estrutura da persistência](docs/ARQUITETURA.md#persistência).

Não publique nem use dados reais de alunos, senhas ou documentos privados. A revisão desta organização não encontrou credenciais reais nos arquivos e no histórico examinados. [Escopo da revisão](SECURITY.md).

## Validação e limitações

Os **26 testes automatizados existentes passaram** na preparação da publicação. Cobrem cálculos, rascunhos, migração do cenário, recuperação de orientações, limites de requisição, acesso à IA, tratamento de falhas e recursos estáticos. [Resultados reais e limites da cobertura](docs/VALIDACAO.md).

Os perfis são demonstrativos, os dados não são compartilhados e o limite de requisições da IA vale por instância do servidor. O simulador considera pontos; frequência, recuperação e regras oficiais exigem consulta ao plano de ensino. As fontes do assistente são resumos locais e podem precisar de atualização.

## Organização e origem

```text
public/                    Interface, identidade visual e dados fictícios
worker/                    Rotas e integração opcional com OpenAI
scripts/                   Preview, build, validação e auditoria
tests/                     Testes automatizados
docs/                      Arquitetura, IA, demonstração e capturas
legacy/prototipo-estatico-v3/  Versão estática anterior, identificada
.github/workflows/         Verificações automatizadas no GitHub
```

A versão principal deriva dos fontes da demonstração publicada, commit **`3fca55b` de 09/12/2026**, com os seis commits originais preservados. O protótipo estático de 04/11/2026 foi mantido em `legacy/`. Não houve acesso à pasta atual de um computador pessoal; um ZIP posterior ainda pode conter trabalho adicional. [Comparação das versões e decisão](docs/VERSOES.md).

## Próximas etapas

- Validar a proposta com estudantes e professores e revisar acessibilidade.
- Definir autenticação, permissões por turma e administração central.
- Implementar banco compartilhado, migrações, backup e política de dados.
- Validar uma chamada real de IA com configuração e créditos disponíveis.
- Evoluir a base documental com curadoria, versionamento e recuperação verificável.
- Avaliar qualquer integração institucional somente com autorização e especificação técnica.

## Créditos e contribuição

Trabalho acadêmico de Felipe Alves de Assis, Felipe Andrade Viola, Gustavo Ferreira Marinho, Isabela Dantas de Moraes, Kauã Magalhães dos Santos, Micaelly Ferreira Magalhães e Thalita Ferreira Silva Andrade. Orientação: Prof. Dr. Frederico Rafael Vargas Rocha. Créditos transcritos da documentação acadêmica fornecida pelo grupo.

A marca UFU identifica o contexto acadêmico; não representa validação institucional do protótipo. A publicação mantém os recursos visuais recebidos do grupo.

Sugestões e correções são bem-vindas conforme [CONTRIBUTING.md](CONTRIBUTING.md). **Nenhuma licença foi atribuída nesta organização:** cabe aos autores do grupo deliberar sobre os termos de uso e distribuição do trabalho e dos recursos visuais.
