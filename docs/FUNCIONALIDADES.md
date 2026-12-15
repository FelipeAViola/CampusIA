# Estado das funcionalidades

Levantamento dos fontes da versão publicada de 09/12/2026, revistos para esta organização em 15/12/2026. “Implementado localmente” significa funcional no protótipo, não pronto para operação acadêmica real.

| Área | Evidência no código | Estado e limite |
| --- | --- | --- |
| Disciplinas e turmas | `campus.js`: painéis docentes, cadastro e edição | Implementado localmente; seis estudantes de exemplo por turma, sem matrícula institucional |
| Avaliações | `app.js`, `campus.js`: blocos por disciplina, datas, tipos e máximos | Implementado localmente; sem sincronização externa |
| Notas | `campus.js`: lançamento para turma e exportação CSV | Implementado localmente; rascunho/publicação no mesmo armazenamento |
| Visão do aluno | `app.js`, `demo.js`: painéis, disciplinas e avaliações | Implementado localmente; representa um estudante fictício |
| Desempenho | `math.js`, `app.js`, `campus.js` | Soma, metas, gráfico e médias demonstrativas; não calcula situação acadêmica oficial |
| Simulador de aprovação | `math.js`, `demo.js`: `gradeScenario`, distribuição por bloco | Implementado; cenário de pontos, sem frequência ou recuperação |
| Agenda | `demo.js`: migração e datas do cenário | Implementado; dezembro de 2026, sem calendário oficial incorporado |
| Assistente local | `campus.js`, `demo.js` | Implementado por palavras-chave e fontes; resposta local não é geração por modelo |
| Curadoria docente | `campus.js`: orientações, perguntas, feedback e auditoria | Implementado localmente; não é administração central nem publica a curadoria para outros dispositivos |
| IA conectada | `ai.js`, `worker/index.mjs` | Integração escrita e testada com provedor simulado; teste real anterior bloqueado por créditos, sem resposta generativa confirmada |
| Fontes da IA | `worker/index.mjs`: resumos e `retrieve()` | Seleção por palavras-chave; não é busca vetorial, leitura integral de documentos ou consulta online |
| Voz do Estudante | `campus.js`: formulário e histórico | Simulação local; não envia dados à universidade ou à ouvidoria |
| Guia e projeção | `demo.js` e `demo.css` | Implementados para apresentação, com sete etapas e compartilhamento |
| Professor e aluno | Seleção `role`, menus e operações da interface | Perfis de demonstração; sem autenticação ou autorização entre usuários |
| Administrador | Não há interface administrativa independente | Planejado; a área docente de curadoria não equivale a este perfil |
| Banco compartilhado | Não há cliente/servidor de banco no projeto | Planejado; persistência atual em `localStorage` |
| Portal UFU | Nenhum cliente, autenticação ou endpoint institucional implementado | Planejado; links externos não são integração |

O uso de uma fonte identificada não significa validação institucional. A presença da chamada OpenAI no código não comprova disponibilidade de créditos, aceitação da credencial ou sucesso de geração na hospedagem atual.
