# Como contribuir

O CampusIA é um trabalho acadêmico de grupo. Abra uma issue descrevendo o problema, comportamento esperado, passos para reproduzir e uma captura com dados fictícios, se ajudar. Nunca inclua chave de API, e-mail privado, nota real ou documento pessoal.

Para propor uma alteração:

1. Crie uma branch a partir de `main` e mantenha o escopo pequeno.
2. Execute o sistema com Node.js 24 ou superior e `npm run dev`; não há dependências npm externas para instalar.
3. Atualize a documentação quando mudar configuração ou comportamento. Preserve a ordem dos scripts da interface.
4. Execute `npm test`, `npm run build`, `npm run check:artifact` e `npm run audit:publication`.
5. Confira o diff e descreva no pull request o problema, a mudança e os resultados reais de validação. Não marque recursos planejados como concluídos.

Use apenas dados fictícios. Não comite `.env`, `dist/`, dependências instaladas, bancos locais, logs ou credenciais. A pasta `legacy/` é uma referência histórica; mudanças do produto devem ocorrer nos fontes atuais.

Nenhuma licença foi escolhida nesta organização. A definição de termos de uso e de contribuição depende de decisão dos autores. Não adicione uma licença ou altere créditos sem essa autorização.
