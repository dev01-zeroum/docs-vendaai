---
title: 'Clientes'
description: 'Clientes no VendaAI: encontrar um cliente, ver os detalhes, cadastrar clientes e prospects e importar ou exportar pelo Excel.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Clientes"
  resumo="A carteira de clientes e prospects.">

Em **Clientes** fica a sua carteira: os **clientes**, que já compram, e os **prospects**, que você ainda está conquistando.

</ManualHeader>

## A lista de clientes

![Lista de clientes, com as abas Clientes e Prospects, a busca e os filtros](/img/manual/clientes/lista.jpg)

<ListaCard
  items={[
    { titulo: 'Abas Clientes e Prospects', desc: 'Cada aba tem a sua lista. Um prospect não aparece na aba Clientes.' },
    { titulo: 'Pesquisar e Filtros', desc: 'Busque pelo nome, CPF/CNPJ ou código. Em Filtros, refine por vendedor, tipo, região e outros campos.' },
    { titulo: 'Clique no nome', desc: 'Abre os detalhes do cliente.' },
  ]}
/>

O botão **Ações** de cada linha tem os atalhos do cliente:

![Menu Ações do cliente: Visualizar, Editar, Criar novo pedido e Registrar Ticket](/img/manual/clientes/acoes.jpg)

## Os detalhes do cliente

![Detalhes do cliente, com as abas Geral, Endereços, Informações Adicionais, Títulos, Pedidos ERP, Documentos e CRM](/img/manual/clientes/cliente.jpg)

<ListaCard
  items={[
    { titulo: 'Topo', desc: 'O código e a loja do cliente, a data da primeira compra e a data da última atualização do cadastro.' },
    { titulo: 'Geral, Endereços e Informações Adicionais', desc: 'Os dados do cadastro.' },
    { titulo: 'Títulos e Pedidos ERP', desc: 'Os títulos e os pedidos do cliente no ERP da empresa.' },
    { titulo: 'Documentos e CRM', desc: 'Os arquivos do cliente e os negócios dele no funil.' },
    { titulo: 'Botões do rodapé', desc: 'Criar novo pedido, Criar Novo Negócio ou Criar nova atividade já com este cliente.' },
    { titulo: 'Histórico', desc: 'No canto superior direito: quem mudou o quê no cadastro.' },
  ]}
/>

## Cadastrar um cliente

Clique em **Criar novo cliente**. O cadastro tem cinco passos: **Ficha Cadastral**, **Dados dos Sócios**, **Outros Endereços**, **Info. Complementares** e **Anexos**.

![Primeiro passo do cadastro: Informações Gerais e Endereço](/img/manual/clientes/novo-cliente.jpg)

<ListaCard>

1. Digite o **CPF / CNPJ**. Com um CNPJ, o VendaAI busca os dados da Receita e preenche o que encontrar.
2. Confira **Física/Jurid.**, **Nome**, **Contato**, **Telefone** e **Email**.
3. Digite o **CEP** para preencher o endereço.
4. Clique em **Próximo** para seguir pelos passos, ou em **Finalizar** quando terminar.

</ListaCard>

Os campos com <span style={{color: '#ef4444'}}>*</span> são obrigatórios. Cada empresa escolhe quais campos pede, por isso a sua tela pode ter campos diferentes. Para cadastrar um prospect, use a aba **Prospects** e o botão **Criar novo prospect**.

## Importar e exportar pelo Excel

![Menu Operações no Excel, com Exportar e Importar](/img/manual/clientes/excel.jpg)

<ListaCard
  items={[
    { titulo: 'Exportar para o Excel', desc: 'Baixa a lista de clientes, com os filtros que estão aplicados.' },
    { titulo: 'Importar do Excel', desc: 'Cadastra ou atualiza vários clientes de uma vez. Use o arquivo de exemplo do link "Clique aqui" para montar a planilha.' },
  ]}
/>

## Dúvidas frequentes

<ListaCard
  items={[
    { titulo: 'Não acho um cliente.', desc: 'Você vê só os clientes da sua carteira e da sua filial. Confira também a aba Prospects e os filtros.' },
    { titulo: 'O cadastro pede um campo que não tenho.', desc: 'A empresa define os campos obrigatórios. Fale com o administrador se o campo não fizer sentido para o seu cliente.' },
    { titulo: 'Os Títulos ou os Pedidos ERP estão vazios.', desc: 'Essas abas buscam os dados no ERP. Elas ficam vazias quando o cliente ainda não tem código no ERP ou quando a empresa não usa essa consulta.' },
  ]}
/>
