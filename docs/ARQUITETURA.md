# Arquitetura e persistência

## Interface e servidor

`public/index.html` carrega os estilos e scripts em ordem. `app.js` define o cenário e a navegação; `math.js` concentra operações em centésimos; `campus.js` amplia turmas, serviços e orientação; `demo.js` adapta a experiência para apresentação; `ai.js` acrescenta a opção de IA conectada. Os scripts de interface compartilham funções globais e alguns comportamentos são redefinidos pelos scripts posteriores: preserve a ordem ao refatorar.

Não há React, TypeScript, Python no servidor principal ou dependências npm de aplicação. Os scripts `.mjs` usam módulos nativos do Node.js. O comando `build` incorpora os recursos de `public/` em um módulo Worker com `default.fetch`.

| Caminho | Responsabilidade |
| --- | --- |
| `public/` | Interface e recursos estáticos; não pode conter segredos |
| `worker/index.mjs` | Rotas `/api/ai/status`, `/api/ai/chat`, recursos estáticos e chamada ao provedor |
| `scripts/preview.mjs` | Servidor local anônimo; remove os cabeçalhos de identidade e passa ambiente vazio ao Worker |
| `scripts/build.mjs` | Compilação dos recursos e manifesto Sites |
| `scripts/validate-artifact.mjs` | Validação ESM do módulo gerado |
| `tests/core.test.mjs` | Cálculos, persistência simulada, orientação, rotas e IA simulada |

O manifesto `.openai/hosting.json` existente identifica a hospedagem de origem. Seu identificador não é uma credencial. Publicar o código no GitHub não atualiza automaticamente o site nem configura uma segunda hospedagem.

## Persistência

O banco desta demonstração é **um objeto JSON no armazenamento do navegador**, sem serviço central. A chave atual é `campusia-demo-v2`; a estrutura é migrada para `version: 3`. O carregamento também reconhece a chave histórica `avalia-demo-v1`.

| Campo do estado | Conteúdo |
| --- | --- |
| `subjects` | Disciplinas com identificador, nome, código/turma, professor fictício, campus, meta, cor e avaliações |
| `subjects[].assessments` | Blocos com identificador, nome, tipo, valor máximo, nota do estudante de demonstração, data e sinalizador de publicação |
| `roster` | Notas dos demais estudantes fictícios, associadas aos blocos |
| `reports` | Relatos fictícios da simulação Voz do Estudante |
| `knowledge`, `questions`, `feedback`, `audit` | Orientações locais, perguntas, avaliação de respostas e registro local de mudanças, quando inicializados pela interface |
| `version` | Versão do cenário demonstrativo e de sua migração |

Consulte `initial()` e `save()` em `public/app.js`, as funções de turma em `public/campus.js` e a curadoria em `public/demo.js` para os valores e campos efetivos. Não existem tabelas SQL, migrações SQL, credenciais de banco, Prisma, Supabase conectado ou `pgvector` no código executável.

`sessionStorage` mantém a passagem pela tela inicial e a preferência de projeção. Conversas e cenários de simulação ficam em variáveis de memória durante a execução. A conversa não é um histórico persistente entre sessões.

Consequências: duas pessoas abrindo o mesmo link não compartilham notas; mudar de domínio ou porta muda a origem de armazenamento; limpar os dados do navegador pode apagar o trabalho local. CSV é uma exportação demonstrativa e não um backup completo de todos os recursos. A restauração do rodapé repõe os dados de exemplo após confirmação.

## Notas e perfis

Os pontos publicados compõem o total do aluno. Rascunhos podem compor as visões docentes, mas não o total publicado do aluno. A simulação distribui pontos entre avaliações pendentes sem gravar notas reais. O cálculo trabalha em centésimos para evitar erros como `0.1 + 0.2` no resultado apresentado.

O perfil muda a navegação e as operações disponíveis na interface. O mesmo navegador mantém todos os dados, e não existe isolamento seguro por usuário. A autenticação da hospedagem utilizada pela IA é independente dessa seleção de perfil e não constitui autenticação acadêmica.

## Evolução proposta

A documentação acadêmica prevê persistência compartilhada e recuperação documental com PostgreSQL/Supabase e vetores. Implementá-las exigirá modelo de dados, identidade, permissões no servidor, migrações, revisão dos dados e política de retenção. Nada disso é pré-requisito para executar a demonstração atual.
