---
title: 'Sobre o VendaAI'
description: 'O que é o VendaAI, como entrar, como trocar de empresa e o que tem em cada área do painel.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';
import LinksGrid from '@site/src/components/shared/LinksGrid';

<ManualHeader
  titulo="Sobre o VendaAI"
  resumo="Como entrar e o que tem em cada área do painel.">

O **VendaAI** é a plataforma de vendas da empresa: catálogo, pedidos, clientes, CRM e indicadores num só lugar, no computador e no celular.

</ManualHeader>

## Entrar no VendaAI

Abra o endereço que a sua empresa passou. O endereço tem o nome da empresa, por exemplo `empresa.vendaai.com.br`.

![Tela de login do VendaAI](/img/manual/sobre/login.jpg)

<ListaCard>

1. Confira a empresa em **Cliente atual**. Se aparecer "Não selecionado", clique em **Mudar**.
2. Digite o **usuário ou e-mail** e a **senha**.
3. Clique em **Log in**.

</ListaCard>

Para trocar de empresa, clique em **Mudar**, ligue **Mudar para inquilino**, digite o **nome da instância** em letras minúsculas e confirme. O nome da instância é o mesmo do endereço da empresa.

![Janela Trocar de Cliente, com o campo Nome da instância](/img/manual/sobre/trocar-empresa.jpg)

<ListaCard
  items={[
    { titulo: 'Esqueci a senha', desc: 'Clique em "Esqueceu a senha?", digite o e-mail do seu cadastro e siga o link que chega por e-mail.' },
    { titulo: 'Não tenho usuário', desc: 'Peça ao administrador do VendaAI na sua empresa: só ele pode criar usuários.' },
  ]}
/>

:::info Homologação e produção
Algumas empresas têm dois endereços. O de **homologação** (`empresa.homolog.vendaai.com.br`) serve para testes: nada do que você faz nele vale de verdade. O de **produção** (`empresa.vendaai.com.br`) é o oficial.
:::

## O painel

![Painel do VendaAI, com o menu à esquerda e a barra do topo](/img/manual/sobre/painel.jpg)

- **Menu à esquerda:** as áreas do VendaAI. Você vê só as áreas que o seu perfil pode usar.
- **Barra do topo:** idioma, carrinho, notificações, mensagens, tema claro ou escuro, troca de filial e o menu do usuário.
- **Filial:** o nome ao lado do usuário (ex.: "Filial 01 - Matriz") é a filial em que você está trabalhando. Clique no ícone de prédio para trocar.

## As áreas do VendaAI

<LinksGrid
  items={[
    { icon: 'home', titulo: 'Página Inicial', desc: 'Atalhos, comunicados da empresa, aprovações pendentes e atividades do dia.', href: '/manual/paginainicial' },
    { icon: 'chart', titulo: 'Dashboard', desc: 'Vendas, orçamentos, faturamento e metas do período.', href: '/manual/dashboard' },
    { icon: 'kanban', titulo: 'Negócios e Atividades', desc: 'O funil de vendas (CRM) e a agenda de ligações, visitas e reuniões.', href: '/manual/negocios' },
    { icon: 'book', titulo: 'Catálogo', desc: 'Os produtos com o preço e o estoque do cliente escolhido.', href: '/manual/catalogo' },
    { icon: 'users', titulo: 'Clientes', desc: 'A carteira de clientes e prospects.', href: '/manual/clientes' },
    { icon: 'cart', titulo: 'Vendas', desc: 'Criar, acompanhar e exportar pedidos.', href: '/manual/vendas' },
    { icon: 'clipboard', titulo: 'Análise de Pedidos', desc: 'Aprovar ou recusar pedidos bloqueados.', href: '/manual/analisepedidos' },
    { icon: 'search', titulo: 'Consultas', desc: 'Títulos, pedidos do ERP, comissões e outras consultas.', href: '/manual/consultas' },
    { icon: 'folder', titulo: 'Registros', desc: 'Os cadastros que o VendaAI usa: produtos, preços, status, vendedores e outros.', href: '/manual/registros' },
  ]}
/>

## Dúvidas frequentes

<ListaCard
  items={[
    { titulo: 'Não vejo uma área do menu.', desc: 'O menu mostra só o que o seu perfil pode usar e o que a sua empresa contratou. Peça a liberação ao administrador.' },
    { titulo: 'O login diz que o usuário não existe.', desc: 'Confira a empresa em Cliente atual. O mesmo usuário não vale em outra empresa.' },
    { titulo: 'Vejo dados de outra filial.', desc: 'Confira a filial no topo, ao lado do seu nome, e troque se precisar.' },
  ]}
/>
