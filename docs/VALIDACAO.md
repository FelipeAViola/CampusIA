# Resultados de validação

Verificação local em 15/12/2026, com Node.js 24.24.0 e npm 11.21.3. A execução não utilizou credenciais reais nem chamou a API paga.

| Verificação | Resultado observado |
| --- | --- |
| `npm test` | 26 testes passaram; zero falhas |
| `npm run build` | Compilação do Worker e incorporação dos recursos estáticos concluídas |
| `npm run check:artifact` | Módulo gerado válido em ESM, exportando `default.fetch`; manifesto JSON válido |
| `npm run audit:publication` | Nenhum padrão de credencial real encontrado nos arquivos e no histórico analisados |
| Navegação visual | Entrada, perfil do aluno, simulador e perfil do professor acessados no preview |
| Cenário do simulador | POO: 48 publicados, 30 disponíveis; distribuição de 12 resultou em 60 pontos |
| Capturas | Quatro imagens reais com dados fictícios em `docs/capturas/` |

## O que os testes verificam

- Soma fracionária, distribuição em centésimos, metas alcançadas/impossíveis e divisão por zero.
- Rascunhos fora do total publicado, migração das datas e pendências dos demais estudantes.
- Seleção de fontes com acentos, exclusão de orientações pausadas e contexto de disciplina.
- Status da IA sem exposição de segredo; acesso anônimo ou não autorizado e origem diferente negados.
- Validação de corpo e tamanho da pergunta; pedido ao provedor com referências e geração limitada.
- Falhas do provedor, falta de créditos, resposta vazia, decifragem de credencial e configuração incompleta.
- Limitação por instância, conteúdo estático e requisições HEAD.

O provedor é simulado nesses testes. O teste de decifragem gera sua própria chave de teste. A cobertura não comprova segurança completa, acessibilidade, funcionamento em todos os navegadores, autenticação acadêmica ou integração institucional. Não há suíte completa de testes de interface ponta a ponta.

## Limitações conhecidas

Dados e permissões são locais e demonstrativos. O simulador cobre pontos, não frequência, recuperação ou todos os critérios de aprovação. A agenda representa um cenário fixo. Resumos institucionais exigem revisão de atualidade. O controle de frequência de pedidos da IA não é distribuído.

A última chamada real registrada em 09/12/2026 recebeu `credit_balance_exhausted`. A geração real bem-sucedida e o saldo atual não foram validados nesta organização. A execução futura de GitHub Actions tem resultado próprio e não deve ser confundida com esta execução local.
