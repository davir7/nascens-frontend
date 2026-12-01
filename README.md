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

### Configuração da inteligência artificial

O Nascens utiliza a API do Google Gemini para interpretação semântica dos relatos.

Para reproduzir integralmente as funcionalidades de inteligência artificial, é necessário obter uma chave própria no Google AI Studio e configurá-la no ambiente do backend, conforme a configuração da aplicação.

Por motivos de segurança, nenhuma chave de API pessoal é disponibilizada no repositório público.

O projeto também possui testes automatizados e foi validado com cenários fictícios. A execução das funcionalidades dependentes do Gemini exige credenciais válidas.

## Backend

Código-fonte da API e scripts do banco de dados:

https://github.com/davir7/nascens

## Limitações

O Nascens é um protótipo acadêmico experimental. Sua avaliação utiliza relatos fictícios e não substitui atendimento médico, psicológico, jurídico ou assistência profissional. A aplicação ainda depende de validações adicionais antes de qualquer uso com pessoas reais.
