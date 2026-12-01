# Nascens — Frontend

Interface web do **Nascens**, protótipo acadêmico de acolhimento e orientação inicial para estudantes gestantes em situação de vulnerabilidade.

## Tecnologias

- React e TypeScript
- TanStack Start
- Tailwind CSS
- Vite
- Lovable (prototipação inicial da interface)

## Funcionalidades

- Interface de triagem de necessidades
- Integração com API em Java/Spring Boot
- Apresentação de serviços de apoio
- Exibição de alertas em possíveis situações de urgência
- Tratamento de falhas de comunicação e respostas incompletas

## Execução local

É necessário ter Node.js e npm instalados.

1. Execute `npm install`.
2. Configure `VITE_API_BASE_URL` com o endereço do backend, se necessário.
3. Inicie o projeto com `npm run dev`.

Por padrão, a aplicação utiliza `http://localhost:8080` como endereço do backend.

Para executar os testes automatizados, utilize `npm test`.


## Backend

Código-fonte da API e scripts do banco de dados:

https://github.com/davir7/nascens

## Limitações

O Nascens é um protótipo acadêmico experimental. Sua avaliação utiliza relatos fictícios e não substitui atendimento médico, psicológico, jurídico ou assistência profissional. A aplicação ainda depende de validações adicionais antes de qualquer uso com pessoas reais.
