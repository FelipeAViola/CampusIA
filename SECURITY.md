# Credenciais e revisão para publicação

Não envie segredos ou dados pessoais em issues públicas. Para um problema que envolva credencial, contate o responsável pelo projeto por um canal privado já acordado pelo grupo; nenhum endereço de contato privado é publicado aqui.

## Revisão desta organização

Foram examinados os arquivos versionados, novos arquivos destinados à publicação e o histórico Git alcançável recuperado da hospedagem. A revisão combinou leitura do código/configuração e uma busca automatizada por padrões de chaves, tokens, chaves privadas, conexão de banco com senha, identificadores pessoais rotulados e arquivos de ambiente/banco potencialmente sensíveis. Os metadados dos seis commits de origem usam autoria técnica `Codex` e endereço institucional, sem contato pessoal do grupo.

Não foram identificadas credenciais reais ou registros acadêmicos pessoais nos fontes examinados. Nomes e notas da interface são exemplos fictícios; os nomes nos créditos vêm do documento acadêmico fornecido pelo grupo. Não foram incluídos documentos acadêmicos integrais, conversas ou conteúdo de armazenamento do navegador.

Os testes usam uma credencial fictícia conhecida e geram material criptográfico em tempo de execução. Isso não corresponde a uma chave real do grupo. Segredos da hospedagem não fazem parte do código e não foram exportados para a publicação.

## Repetir a verificação

```sh
npm run audit:publication
```

O script examina o estado de trabalho e objetos Git alcançáveis (blobs, commits e tags). O resultado informa categorias e localizações sem imprimir o valor encontrado. Ele termina com erro quando detecta um padrão suspeito. A exceção é limitada à credencial fictícia exata já usada nos testes.

A auditoria é uma heurística, não uma prova de ausência de segredos. Ela não inspeciona outros computadores, cópias de segurança, segredos do provedor, histórico remoto que não foi obtido ou documentos fora dos fontes analisados. Revise o diff, os nomes dos arquivos e o conteúdo antes de novos pushes. Históricos rasos limitam a revisão; o workflow solicita o histórico completo.

## Se um segredo for encontrado

Interrompa a exposição, revogue/rotacione o segredo no provedor e avalie com o responsável como remover os dados do histórico e de cópias externas. Apenas apagar o arquivo em um novo commit não remove versões anteriores. Não reescreva o histórico do grupo sem coordenar a recuperação.

O seletor Aluno/Professor não oferece controle de acesso. Não utilize este protótipo para notas reais. A rota paga de IA requer identidade confiável e lista de contas; ao mudar de hospedagem, implemente essa fronteira antes de configurar segredos.
