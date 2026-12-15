# Origem e comparação de versões

## Fontes consultadas

- Fontes Git vinculados à demonstração Sites, recuperados com o histórico completo de seis commits.
- Repositórios visíveis da conta conectada `FelipeAViola`: não havia repositório CampusIA na consulta inicial; foi criado um repositório dedicado.
- Documento acadêmico final “Cópia de Template PN_Sistemas de Informação.docx”, disponível na conversa, além do inventário de materiais anteriores de apresentação. Eles descrevem a proposta, não substituem o código para comprovar implementação.
- Histórico disponível da conversa: apresentação em sala e configuração opcional da API, com bloqueio por falta de créditos no último teste real.

Não foi possível acessar a pasta de um computador pessoal. Nenhum caminho local ou ZIP atualizado foi fornecido nesta solicitação. A escolha abaixo é a versão mais recente **entre as fontes acessíveis**, e pode ser reavaliada caso o grupo envie uma pasta posterior.

## Comparação do histórico recuperado

| Commit original | Data | Papel na evolução |
| --- | --- | --- |
| `38753ee` | 02/11/2026 | Primeiro protótipo estático de acompanhamento acadêmico |
| `44104d6` | 03/11/2026 | Revisão do protótipo inicial |
| `c93a671` | 04/11/2026 | Identidade CampusIA, áreas de aluno/professor e recursos locais; referência estática preservada em `legacy/` |
| `c25e0c5` | 09/12/2026 | Fontes organizados em `public/`, apresentação em sala, servidor opcional e testes |
| `a81189d` | 09/12/2026 | Suporte à credencial de IA cifrada no servidor |
| `3fca55b` | 09/12/2026 | Tratamento mais específico dos erros de créditos e limites da API; base principal escolhida |

Os hashes completos, autores e conteúdo original permanecem no histórico Git. Os autores técnicos dos commits originais são registros de geração dos fontes; a autoria acadêmica do grupo está creditada no README.

## Decisão

A raiz usa `3fca55bb79da89d8b6077ea640c4fb57ec86feae` como base porque reúne as funcionalidades de apresentação, o código do servidor e as correções mais recentes. A organização acrescenta documentação, capturas reais, configuração de ferramentas e verificações sem alterar as regras de negócio.

O protótipo `c93a671f67a010db9c31c8b2727a9895b526842f` é uma alternativa relevante por funcionar como site estático anterior. Seus arquivos `dist/` foram copiados integralmente para [legacy/prototipo-estatico-v3/site](../legacy/prototipo-estatico-v3/site), junto do README original. As versões iniciais permanecem acessíveis nos commits, evitando confundir cópias desatualizadas com a versão atual.

Documentos privados, anexos acadêmicos integrais, conversas, arquivos de ambiente reais e dados de navegador não foram incluídos. A publicação usa sínteses técnicas e os recursos visuais já integrantes dos fontes.
