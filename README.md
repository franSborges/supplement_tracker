# Supplement Tracker

## Sobre o projeto

O Supplement Tracker é uma Progressive Web App (PWA) desenvolvida para auxiliar no gerenciamento e acompanhamento do consumo diário de vitaminas e suplementos, através de lembretes personalizáveis e histórico de consumo.
O projeto surgiu de uma necessidade pessoal: manter uma rotina consistente de consumo de suplementos, evitando esquecimentos ao longo do dia.
A aplicação propõe uma experiência multiplataforma, permitindo receber notificações em dispositivos móveis e desktops, sem a necessidade de desenvolver aplicações nativas ou depender de lojas de aplicativos.
Além de solucionar uma necessidade cotidiana, o projeto tem como objetivo explorar conceitos de engenharia e arquitetura de software, desenvolvimento cloud-native, processamento assíncrono e automação de tarefas.

## Funcionalidades

- Cadastro e gerenciamento de suplementos.
- Configuração de horários e frequência de consumo.
- Notificações push multiplataforma.
- Lembretes recorrentes até a confirmação do consumo.
- Personalização dos intervalos e horários limites dos lembretes.
- Confirmação e adiamento de consumo.
- Histórico diário, semanal e mensal.
- Sincronização de dados entre dispositivos.

## Stack tecnológica

| Tecnologia | Finalidade |
|---|---|
| React | Interface da aplicação |
| TypeScript | Desenvolvimento tipado |
| Vite | Build e ambiente de desenvolvimento |
| PWA | Experiência multiplataforma |
| Service Workers | Processamento de eventos em background |
| Web Push API | Notificações remotas |
| VAPID | Autenticação do servidor de notificações |
| Node.js | Processamento e envio de notificações |
| PostgreSQL | Persistência de dados |
| Supabase | Backend, autenticação e infraestrutura cloud |
| Cloudflare Workers | Hospedagem da aplicação |

## Objetivos de aprendizado

- Progressive Web Apps e Service Workers.
- Arquitetura de software.
- Comunicação orientada a eventos.
- Processamento assíncrono.
- Agendamento e automação de tarefas.
- Arquitetura serverless.
- Segurança e autenticação.
- Modelagem de banco de dados.
- Infraestrutura cloud e CI/CD.

## Status do projeto

🚧 Em desenvolvimento - Proof of Concept (POC).

- [x] Configuração da PWA.
- [x] Deploy no Cloudflare Workers.
- [x] Instalação da aplicação no iOS.
- [x] Configuração das chaves VAPID.
- [x] Implementação de Push Subscriptions.
- [x] Validação de notificações remotas no Windows.
- [x] Validação de notificações remotas no iOS.
- [ ] Integração com Supabase.
- [ ] Modelagem e persistência de dados.
- [ ] Autenticação e autorização.
- [ ] Agendamento de notificações.
- [ ] Implementação das regras de negócio.
- [ ] Desenvolvimento da interface final.
- [ ] Validação do MVP.
