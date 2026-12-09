# CampusIA — apresentação final

Protótipo acadêmico independente da UFU, atualizado a partir de `Cópia de Template PN_Sistemas de Informação.docx` em 9 de dezembro de 2026. Todos os registros acadêmicos são fictícios.

## Executar e verificar

Sem dependências de aplicação ou instalação de pacotes.

```sh
npm run dev
npm test
npm run build
node scripts/validate-artifact.mjs
```

Os fontes estáticos estão em `public/`, a API em `worker/index.mjs`. O build incorpora os arquivos no Worker ESM `dist/server/index.js`, incluindo as marcas fornecidas e o QR Code. A prévia local não emula login nem aceita cabeçalhos de identidade enviados por visitantes.

## Funcionalidades alinhadas ao plano final

| Área | Implementação demonstrável |
| --- | --- |
| Entrada | Escolha de aluno/professor e introdução ao CampusIA |
| Aluno | Disciplinas, notas publicadas, pendências e progresso |
| Professor | Disciplinas/turmas, blocos, notas parciais, rascunhos e publicação |
| Exportação | CSV de resultados individuais ou da turma, com neutralização de fórmulas |
| Simulador | Cenário por avaliação, meta ajustável, distribuição automática e cálculo em centésimos |
| Agenda | Pendências, histórico e referência ao calendário oficial |
| Central | Matrícula, documentos, calendário, assistência, RU, Intercampi, bibliotecas, acolhimento e comunidade |
| Assistente local | Perguntas por tema e disciplina, referências e encaminhamento |
| Qualidade | Feedback, dúvidas sem orientação, revisão de fontes locais e histórico de alterações |
| Voz do Estudante | Categoria, campus, destino, revisão, simulação e histórico local |
| Apresentação | Roteiro de sete passos, ampliação para projetor e QR Code |
| Sobre | Equipe, orientador, proposta de negócio, implantação e arquitetura futura |

## IA opcional

O modo conectado usa a Responses API da OpenAI, com modelo configurado no servidor, `store: false`, respostas limitadas e timeout. Os segredos ficam nas variáveis hospedadas. Nunca colocar a chave no frontend, Git ou formulários do protótipo.

- `OPENAI_API_KEY`: segredo local provisionado pelo fluxo de OpenAI Developers. No servidor, a configuração segura também aceita `OPENAI_API_KEY_ENCRYPTED` e `OPENAI_API_KEY_PRIVATE_KEY`, ambos secretos, para abrir a credencial somente na memória do Worker.
- `OPENAI_MODEL`: opcional; padrão `gpt-4.1-mini`.
- `AI_ALLOWED_EMAILS`: contas autorizadas, separadas por vírgula. A conexão exige identidade autenticada da plataforma Sites; Aluno/Professor continua sendo navegação demonstrativa.

Sem chave ou contas autorizadas, `/api/ai/status` informa `configured: false` e a interface mantém o modo local. Não simula uma chamada de IA. O acesso público ao protótipo permanece preservado.

A recuperação conectada seleciona por palavras-chave resumos curados no servidor. Não é indexação vetorial, busca web ao vivo ou leitura integral de documentos. Edições da curadoria atualizam somente o modo local. Supabase/pgvector, ingestão de documentos e autenticação acadêmica pertencem à próxima etapa.

A API valida origem, método, tamanho da entrada e conta autenticada, limita a saída a 650 tokens e aplica um limite por instância de 8 pedidos por minuto por usuário, com uma requisição simultânea por usuário. Isso não é uma cota global de faturamento: configure também as restrições do projeto no provedor antes de ampliar o público. Uma pergunta explícita no modo conectado envia somente a pergunta e os resumos selecionados, sem notas, relatos ou histórico do navegador. Perguntas numéricas de notas permanecem no cálculo determinístico local.

## Roteiro para 12 a 15 minutos

1. **1 minuto — proposta e entrada.** Explique a informação fragmentada e selecione Aluno.
2. **2 minutos — acompanhamento.** Mostre pontuação, progresso e agenda.
3. **2 minutos — simulador.** POO: 48 pontos; para 60 faltam 12 de 30. Use “Distribuir o necessário”. Meta 90 excede o limite de 78.
4. **3 minutos — professor.** Arquitetura: salve 8 pontos da Prova 2 em rascunho. Aluno continua com 55. Publique, mostre 63 e o CSV.
5. **2 minutos — orientação.** Pergunte sobre biblioteca e Intercampi, mostre fontes e avalie. Se ativada, experimente a IA com a conta autorizada.
6. **2 minutos — escuta e revisão.** Revise e registre um relato fictício; mostre feedback/curadoria na área docente.
7. **1 minuto — próximos passos.** Equipe, modelo de negócio, arquitetura futura e QR Code.

O roteiro não altera notas automaticamente. Pode ser encerrado e reiniciado. “Restaurar demonstração” pede confirmação e recupera os dados fictícios iniciais neste navegador.

## Dados e limites

O estado `campusia-demo-v2` é mantido e atualizado para versão interna 3, preservando disciplinas, notas e datas editadas. Apenas quatro datas originais inalteradas migram para dezembro. Notas, relatos, dúvidas, feedback e revisões são locais e não sincronizam entre visitantes. Conversas são temporárias e separadas por perfil; perguntas também ficam na lista local de revisão. O seletor não controla acesso a registros acadêmicos reais.

Não há envio de relatos, protocolo institucional ou integração com o Portal UFU. O piloto real exige governança, autenticação acadêmica, autorização por recurso no servidor, retenção e validação institucional. Referências dos serviços foram consultadas em 09/12/2026; horários, valores e prazos não são incorporados como fatos atuais. Fontes externas continuam sendo as da identidade anterior (Google Fonts).

## Validação

Os testes cobrem aritmética decimal, cenários, distribuição proporcional, publicação, migração, seleção de tema, orientação pausada, autenticação/autorização da API, limites de entrada e chamadas, origem, referências e erros do provedor. Chamadas do provedor nos testes são simuladas e não comprovam conexão real.

Navegador: entrada, roteiro, simulador, rascunho oculto, publicação ao aluno, fonte, feedback, dúvida sem resposta, revisão local, relato revisado e QR Code. A IA real só pode ser considerada validada após provisionar a credencial e consultar o ambiente publicado.
