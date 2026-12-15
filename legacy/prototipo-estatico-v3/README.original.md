# CampusIA — protótipo acadêmico, versão 2

Projeto de Empreendedorismo e Inovação da UFU. Protótipo independente, sem integração institucional, com dados fictícios.

## Executar
Sirva `dist/` com um servidor HTTP estático. Sem instalação ou build. `app.js` contém os dados demonstrativos e os recursos de avaliações; `campus.js` aplica a identidade CampusIA, os fluxos por perfil, a Central do Campus e os relatos. `styles.css` reúne os estilos responsivos.

## Recursos
- Aluno: desempenho individual, notas publicadas, simulador de pontuação, assistente demonstrativo, Central do Campus e relatos simulados.
- Professor: tema próprio, indicadores de turmas e pendências, cadastro/edição de todas as disciplinas do perfil, edição de blocos e visão coletiva de notas.
- Notas: limites por avaliação, rascunho/publicação, exportação CSV e preservação de valores ao editar metadados.
- Blocos: alteração do máximo rejeitada quando inferior a qualquer nota lançada; notas existentes preservadas.
- Central: busca e filtros de serviços, perguntas frequentes e links para fontes institucionais.
- Relatos: categoria, campus, destino sugerido, exemplo fictício, revisão antes de simular e histórico local. Não gera protocolo oficial e não envia mensagens.
- Assistente: respostas locais e determinísticas, com fontes em dúvidas institucionais. Sem API de IA.

## Documentos incorporados
Leitura dos arquivos `analiseDeMercado.docx` e `modelo de insercao - CampusIA.docx` fornecidos em 3 de novembro de 2026. Incorporadas as propostas de orientação institucional com fontes, acolhimento de ingressantes, entidades estudantis e implantação gradual. Não foram apresentados números de mercado como indicadores do CampusIA, nem presumidas parcerias com a instituição ou entidades.

## Identidade e fontes
- Marca e manual oficiais: https://comunica.ufu.br/marca-ufu
- Cor de referência no manual: #3B3174.
- PNG da UFU, preservado sem edição: https://comunica.ufu.br/sites/default/files/imagem/2023-08/logo-ufu%5B1%5D.png
- Ouvidoria: https://ufu.br/ouvidoria-geral
- Atendimento acadêmico: https://prograd.ufu.br/atendimento
- Assistência estudantil: https://proae.ufu.br
- Acolhimento FACIC (exemplo específico, não calendário geral): https://facic.ufu.br/system/files/conteudo/programacao_atividades_recepcao_ingressantes_2026-2_final_2.pdf

A marca UFU é referência ao contexto acadêmico; o produto não é um portal oficial da universidade. A identidade CampusIA não altera a marca UFU.

## Dados e limites
Estado em localStorage (`campusia-demo-v2`), com migração do exemplo anterior quando disponível. Conversas temporárias e separadas por perfil. Relatos e alterações ficam no navegador; o seletor não é autenticação e não garante proteção em dispositivo compartilhado. Usar somente informações fictícias. Não há recebimento de relatos pela UFU, banco remoto, API de IA, recuperação de notas ou integração com o Portal UFU. Fontes tipográficas usam Google Fonts.

A arquitetura React/Next.js, PostgreSQL/Supabase, Vercel, OpenAI e pgvector continua sendo uma proposta futura do Grupo 2. O piloto real exige autorização, autenticação, permissões no servidor, políticas de privacidade/retenção e governança.

## Verificação
- `node --check` nos dois arquivos JavaScript.
- Navegador: troca de temas e navegação por perfil; edição de disciplina preserva avaliações/notas; máximo inferior a nota é rejeitado; aumento do máximo preserva as notas dos seis alunos.
- Relatos: exemplo, revisão, simulação, histórico e ausência dessa área na interface docente.
- Assistente: sugestão docente e resposta sobre Ouvidoria com link oficial.
- Central: filtro de apoio retorna Assistência estudantil e Ouvidoria.
- Prévia responsiva em 390 px: aluno, professor e relatos sem exceder a largura interna de 375 px.
