---
title: 'Pessoas e departamentos'
description: 'Como cadastrar departamentos, dar permissão às pessoas e usar empresas para agrupar clientes.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Pessoas e departamentos"
  resumo="As filas, quem atende cada uma e as empresas dos clientes.">

O **departamento** é a fila. Cada pessoa da equipe atende um ou mais departamentos, e cada assunto manda os chamados para um deles.

</ManualHeader>

## Criar um departamento

Registros > Chamados > **Departamentos** > **Criar novo departamento**. Só nome e código. A lista mostra quantos atendentes e clientes cada um tem.

![Lista de departamentos](/img/zumdesk/departamentos.jpg)

:::warning Criou um departamento novo?

Troque o departamento dos [tipos de problema](./assuntos) que devem ir para ele. Senão, os chamados continuam caindo na fila antiga.

:::

## Dar permissão a uma pessoa

Administração > **Usuários**. As abas filtram **Atendentes** e **Clientes**.

![Lista de usuários](/img/zumdesk/usuarios-lista.jpg)

Em **Ações > Editar**, abra a aba **Autorizações**.

<ListaCard>

1. **Permissões de acesso**: Admin, Atendente ou Cliente.
2. **Perfil de acesso**: Interno, Cliente ou Atendente, o conjunto de telas e ações que a pessoa pode usar.
3. **Departamentos**: as filas que a pessoa atende. Pode ser mais de uma.
4. **Atendentes que acompanha**: de quem ela vê os números no dashboard. Em branco, todos.
5. **Salvar**.

</ListaCard>

Pessoa nova na equipe: Administração > Usuários > **Criar novo usuário**, e depois a aba **Autorizações** acima.

:::tip Clientes não precisam ser criados

Quem acessa com o usuário do VendaAI ganha o usuário sozinho, como **Cliente**. Veja [Acessando o Zumdesk](./acesso).

:::

## Empresas: agrupar clientes

A **empresa** diz que várias pessoas que abrem atendimento trabalham no mesmo cliente. O campo é opcional e só aparece para quem tem a permissão **Cliente**: a equipe se organiza por departamento.

Preencher a empresa liga quatro coisas:

| Recurso                       | Como funciona                                                                |
| ----------------------------- | ---------------------------------------------------------------------------- |
| **Colegas veem os chamados**  | Com **Vincular chamado com**, a pessoa vê e responde os chamados dos colegas |
| **Números por empresa**       | Filtro e ranking por empresa no dashboard                                    |
| **Prazo próprio**             | Um [SLA](./sla) com a empresa em **Onde vale**                               |
| **Nome nas respostas padrão** | A tag `{EMPRESA}` troca pelo nome da empresa do cliente                      |

### Como cadastrar

<ListaCard>

1. Registros > Usuários > **Empresas** > **Criar**: nome e código. Use um código único, como o código do cliente no VendaAI ou o CNPJ.
2. Administração > Usuários > **Editar** > aba **Autorizações** da pessoa > **Empresa**.
3. Se ela deve ver os chamados de colegas, escolha-os em **Vincular chamado com** (só pessoas da mesma empresa).
4. **Salvar**.

</ListaCard>

![Autorizações de um cliente com empresa e colegas vinculados](/img/zumdesk/usuario-autorizacoes.jpg)

Para ver os chamados dos colegas, três coisas precisam estar juntas: **mesma empresa** nas duas pessoas, o **vínculo** no cadastro de quem vai ver e a permissão **Chamados da empresa** no perfil dela. O vínculo é de mão única: para todos se verem, vincule cada um com os outros.

:::info Na dúvida, deixe em branco

Empresa sem uso é só cadastro a mais para manter. Dá para preencher a qualquer momento, sem perder nada. O acesso pelo VendaAI cria o usuário sem empresa.

:::

## Tirar alguém da fila

Para que uma pessoa pare de receber chamados, tire o departamento dela ou desligue **Ativo** no cadastro. Desligar em vez de apagar mantém o histórico.
