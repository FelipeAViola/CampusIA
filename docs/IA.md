# Assistente e IA opcional

## Dois modos

O assistente local seleciona respostas e orientações por palavras-chave no navegador. Ele permite uma demonstração sem rede para geração de texto, embora abrir os links das fontes exija internet. A curadoria docente é salva somente naquele navegador.

O modo conectado usa `POST /api/ai/chat`. O Worker seleciona até três resumos locais de fontes institucionais por palavras-chave e envia esses resumos e a pergunta à **OpenAI Responses API**. A base do Worker é definida no código e não recebe automaticamente a curadoria alterada no navegador.

O código usa `store: false`, `max_output_tokens: 650`, timeout de 20 segundos e o modelo de `OPENAI_MODEL`, com padrão `gpt-4.1-mini`. A resposta é apresentada junto das fontes selecionadas. Não há embeddings, índice vetorial, leitura ao vivo de páginas, ingestão de PDFs nem verificação automática de atualidade.

## Configuração na hospedagem existente

1. No projeto OpenAI do responsável, obtenha uma chave de API com acesso ao modelo escolhido. Identificadores `org-…` e `proj_…` não são chaves. Não cole credenciais em issues, arquivos de código ou conversas públicas.
2. No gerenciamento de segredos do servidor Sites, configure `OPENAI_API_KEY`, `OPENAI_MODEL` e `AI_ALLOWED_EMAILS`. A lista de contas reais deve permanecer privada. O [.env.example](../.env.example) documenta os nomes sem fornecer os valores.
3. Se a conexão entregar a chave cifrada, configure o par `OPENAI_API_KEY_ENCRYPTED` e `OPENAI_API_KEY_PRIVATE_KEY` como segredos do servidor, em vez da chave direta. Ambos precisam estar presentes. A chave privada no formato PKCS#8 é usada para decifrar via RSA-OAEP/SHA-256 somente no servidor.
4. Entre na demonstração pela identidade ChatGPT oferecida pela hospedagem, com uma conta autorizada, selecione a opção de IA conectada e faça uma pergunta sobre uma fonte disponível.
5. Confira a resposta efetiva e as fontes. Um status “configurado” não verifica o saldo nem faz uma chamada ao provedor.

O código depende de `oai-authenticated-user-id` e `oai-authenticated-user-email` fornecidos por uma fronteira confiável de hospedagem. **Nunca habilite segredos em um servidor que aceite esses cabeçalhos diretamente de visitantes.** Em outros provedores, implemente autenticação e autorização reais antes de expor a rota.

## Execução local

`npm run dev` oferece o modo local e os endpoints em estado não configurado. Ele remove os cabeçalhos de identidade recebidos e chama o Worker sem segredos. Não lê `.env`, mesmo se o arquivo existir. Esta organização preserva essa proteção.

Não existe um comando pronto de “IA paga local” nesta versão. Para desenvolver o fluxo, os testes usam `createWorker(assets, fetcher)` com um provedor simulado. Para produção em outro ambiente, será necessário adaptar autenticação, gestão de segredos e publicação do Worker.

## Limites e tratamento de falhas

- Perguntas de até 1.000 caracteres; corpo limitado a 6.000 bytes.
- Exigência de origem correspondente, conteúdo JSON, identidade da hospedagem e conta autorizada.
- Até oito pedidos por minuto e uma chamada simultânea por usuário **por instância**. Não é um controle distribuído de orçamento.
- Falhas de credencial, modelo, créditos, limite temporário e resposta vazia recebem mensagens de indisponibilidade; o modo local permanece acessível.
- Os cálculos de notas pertencem ao simulador determinístico. A IA não lança nem altera notas.

A pergunta enviada ao modo conectado e os resumos selecionados são transmitidos à OpenAI. Não envie nomes, notas reais ou relatos pessoais. `store: false` é a opção enviada na requisição; não constitui garantia geral sobre todas as políticas de retenção do provedor.

## Evidência disponível

Os testes automatizados validam requisição, acesso, limites, decifragem e tratamento de respostas por simulação, sem chamar o serviço real. O último teste real registrado no trabalho anterior, em 09/12/2026, retornou `credit_balance_exhausted`. Nenhuma consulta paga foi realizada durante esta organização. A disponibilidade atual e uma resposta real bem-sucedida permanecem pendentes de validação.
