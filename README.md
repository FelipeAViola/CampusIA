# Avalia — protótipo acadêmico

Protótipo navegável para o projeto de Empreendedorismo e Inovação da UFU. Nome e identidade visual provisórios.

## Executar
Sirva a pasta `dist/` com um servidor HTTP estático. Não há instalação nem etapa de build.

## Fluxos demonstrados
- Painel com pontos acumulados, metas, disciplinas e avaliações futuras.
- Cadastro de disciplina/turma e criação de blocos no perfil Professor.
- Notas de seis alunos fictícios, com validação por valor máximo, rascunho e publicação.
- Perfil Aluno com notas publicadas de Lucas Carvalho.
- Simulador determinístico: soma de pontos e identificação de metas inviáveis.
- Assistente local com três exemplos de respostas. Nenhuma API de IA é acionada.
- Exportação CSV da disciplina; busca e filtros.
- Armazenamento local da demonstração, restaurável pela interface.

## Limites
Não é sistema de produção. O seletor de perfil não é autenticação nem controle de acesso. Não inserir dados reais. Não existe integração com UFU, Supabase, OpenAI ou outros sistemas. Tipografia carregada pelo Google Fonts; dados fictícios e conversa permanecem no navegador. O simulador não verifica frequência, recuperação nem critérios institucionais.

A arquitetura React/Next.js, PostgreSQL/Supabase, Vercel, OpenAI e pgvector continua sendo uma proposta de evolução, conforme o documento do Grupo 2. Este protótipo estático valida a experiência de interface.

## Verificação realizada
- Sintaxe JavaScript validada com `node --check dist/app.js`.
- Navegador: cadastro de disciplina e avaliação; salvamento em rascunho invisível ao Aluno; publicação visível ao Aluno; cálculo 60 − 55 = 5; cenário inviável 90 > 55 + 30.
- Tela móvel a 390 px em iframe: painel, menu e assistente; conteúdo sem exceder largura interna de 375 px.
