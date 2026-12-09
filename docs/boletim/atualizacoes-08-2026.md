---
title: 'Atualizações - Ago/26'
description: 'Atualizações ZEROUM de Agosto/2026 — melhorias de produto padrão e novos recursos modulados do VendaAI.'
hide_title: true
---

import BoletimHeader from '@site/src/components/boletim/BoletimHeader';
import HabilitarMelhorias from '@site/src/components/HabilitarMelhorias';
import Selo from '@site/src/components/shared/Selo';
import Fluxo from '@site/src/components/shared/Fluxo';
import PrintPontos from '@site/src/components/shared/PrintPontos';

<BoletimHeader dataPublicacao="agosto de 2026">

Este documento apresenta melhorias padrão e novos recursos modulados disponibilizados no **VendaAI**, com foco em facilitar o uso e oferecer mais recursos operacionais aos usuários.

</BoletimHeader>

---

## Melhorias de Produto Padrão

As melhorias abaixo já estão prontas e podem ser habilitadas gratuitamente sob demanda. Todas passam por validação junto ao time de suporte e testes antes da ativação definitiva.

---

### 1. Tela de Login com carrossel

<Selo tipo="padrao" />

A tela de login do VendaAI ganhou um novo layout com carrossel de imagens, permitindo que cada empresa personalize a página de acesso com a sua identidade visual, campanhas e comunicados.

![Tela de Login com carrossel](https://imgur.com/ONirQtN.png)

**Menu → Administração → Configurações Visuais → Tela de login**

Basta escolher entre o layout **Clássico** e o layout **Carrossel** e adicionar até 5 imagens nos formatos JPG, PNG ou WEBP, que são ajustadas automaticamente pelo sistema. Enquanto nenhuma imagem for cadastrada, o carrossel apresenta uma imagem padrão do VendaAI. O carrossel é exibido em computadores; em tablets e celulares, a tela mostra apenas o formulário de acesso, como em um aplicativo.

Com essa melhoria, a tela de login passa a ser também um espaço de comunicação com a equipe, reforçando a marca da empresa logo no primeiro acesso.

---

### 2. Horários de Acesso por autorização

<Selo tipo="padrao" />

O VendaAI passa a permitir a definição de horários de acesso ao sistema por autorização, garantindo que os usuários acessem a plataforma somente nos dias e períodos permitidos pela empresa.

![Horários de Acesso](https://imgur.com/xA0PtWj.png)

**Menu → Administração → Autorizações → Horários de Acesso**

Para cada autorização, basta ativar a opção e selecionar os dias da semana liberados, informando o horário de início e de término do acesso. Com a opção **Copiar para todos**, o mesmo horário é aplicado a todos os dias de uma só vez.

Com essa melhoria, a empresa ganha mais controle sobre o uso do sistema, alinhando o acesso dos usuários à jornada de trabalho de cada equipe.

---

## Novos Recursos Modulados

### 3. Roteirização

<Selo tipo="modulado" />

Sua equipe comercial na rua com o roteiro certo, todos os dias. Com a Roteirização do VendaAI, o gestor monta as rotas em poucos cliques, o sistema sugere os clientes que mais valem a visita e o vendedor recebe a agenda pronta: menos quilômetros rodados, mais clientes atendidos e mais pedidos fechados.

<Fluxo
  titulo="Ciclo da rota, do cadastro à visita concluída"
  passos={[
    {icone: 'users', titulo: 'Regras no cadastro', texto: 'Jornada do vendedor, prioridade e frequência de visita do cliente', onde: 'Registros → Vendedores · Clientes'},
    {icone: 'calendar', titulo: 'Planejamento', texto: 'Sugerir rota monta a sequência de visitas do dia', onde: 'Roteirização → Planejamento', status: 'Rascunho'},
    {icone: 'check', titulo: 'Publicação', texto: 'O gestor ajusta a ordem e publica para o vendedor', status: 'Publicada'},
    {icone: 'map', titulo: 'Rota do dia', texto: 'Check-in, pedido e navegação em cada parada', onde: 'Roteirização → Rota do dia', status: 'Em execução'},
    {icone: 'chart', titulo: 'Resultado', texto: 'Taxa de conclusão, pedidos e distância percorrida', status: 'Concluída'},
  ]}
/>

<PrintPontos
  src="https://imgur.com/l3R9siZ.png"
  alt="Roteirização – Planejamento"
  pontos={[
    {x: 25.6, y: 32.4, titulo: 'Incluir cliente', texto: 'Adiciona clientes à rota, com sugestões por proximidade, agenda e potencial de compra.'},
    {x: 33.9, y: 32.4, titulo: 'Rotas anteriores', texto: 'Rotas já feitas por dia, semana ou mês, que podem ser copiadas para novos dias.'},
    {x: 61.5, y: 32.4, titulo: 'Sugerir rota', texto: 'Monta a melhor sequência de visitas, com chegada e saída previstas e distância entre as paradas.'},
    {x: 93.8, y: 22.6, titulo: 'Publicar', texto: 'Envia a rota ao vendedor. Até lá, ela fica como Rascunho.'},
    {x: 70.8, y: 71.6, titulo: 'Resumo da rota', texto: 'Total de paradas, distância e tempo estimados, com aviso quando um cliente não coube na jornada.'},
  ]}
/>

**Menu → Roteirização → Planejamento**

Basta escolher o vendedor e o dia. Com o botão **Sugerir rota**, o VendaAI monta automaticamente a melhor sequência de visitas, já com horário previsto de chegada e saída, tempo em cada cliente, distância entre as paradas e prioridade de cada visita. O gestor pode ajustar a ordem como preferir antes de publicar a rota para o vendedor.

O resumo mostra na hora o total de paradas, a distância e o tempo estimados, e avisa quando algum cliente não coube na jornada do dia.

Na hora de incluir clientes, o VendaAI indica quem visitar:

- Clientes próximos ao vendedor ou à rota já montada, com raio de busca configurável
- Clientes com visita prevista para o dia ou há mais tempo sem visita
- Clientes que costumam comprar naquele dia da semana
- Clientes Curva A e de maior potencial de compra
- Clientes sem pedido recente, para recuperar vendas
- Clientes de rotas vizinhas, aproveitando o deslocamento

![Roteirização 2](https://imgur.com/wRuRLjh.png)

E nada de começar do zero: as rotas anteriores ficam disponíveis por dia, semana ou mês, com taxa de conclusão, pedidos realizados e distância percorrida, e podem ser copiadas para novos dias.

**Regras de cadastro que organizam e automatizam as visitas**

O grande diferencial está nas regras definidas no cadastro do vendedor e do cliente. Configuradas uma única vez, elas passam a ser respeitadas em todas as sugestões de rota.

**Menu → Registros → Vendedores → Roteirização**

![Roteirização - Vendedor](https://imgur.com/69YHRyc.png)

- Jornada de trabalho e horário de almoço
- Máximo de visitas por dia e duração padrão da visita
- Dias da semana em que o vendedor atende
- Endereço de partida das rotas (se não informado, a rota parte da filial)

**Menu → Clientes → Editar perfil de rota do cliente**

![Roteirização - Perfil de rota do cliente](https://imgur.com/QUPS807.png)

- Prioridade de visita: Baixa, Normal, Alta ou Crítica
- Frequência de visita: Semanal, Quinzenal, Mensal, Sob demanda ou Personalizada
- Janela de atendimento, ou seja, o horário em que o cliente recebe o vendedor, e duração média da visita
- Dias preferenciais de visita e dias de compra
- Endereço preferido para a visita
- Acompanhamento da última visita e da próxima visita prevista

Para agilizar a implantação, o perfil de rota pode ser aplicado a vários clientes de uma só vez, pela opção **Editar perfil de rota do cliente em massa**.

**Menu → Roteirização → Rota do dia**

Com a rota publicada, o vendedor tem tudo na mão: as visitas em sequência, com horário previsto, tempo de permanência e status de cada parada. Direto da visita, ele faz o check-in, consulta o cadastro, liga para o cliente, abre o endereço no mapa e já inicia o pedido, sem sair da rota.

![Roteirização 3](https://imgur.com/mewpAed.png)

Pela aba **Mapa**, a execução é acompanhada de perto: visitas concluídas e pendentes, progresso da rota, pedidos realizados, quilômetros percorridos e próxima visita, com acesso direto à navegação.

Com a Roteirização, sua empresa ganha tempo no planejamento, reduz custos de deslocamento e transforma mais visitas em pedidos, com visibilidade total da produtividade da equipe em campo.

---

### 4. Painel de Atendimento: WhatsApp, E-mail, Telefone, Telegram e Instagram

<Selo tipo="modulado" />

Tudo em um único lugar. Com o Painel de Atendimento do VendaAI, sua equipe conversa com os clientes por WhatsApp, e-mail, telefone, Telegram e Instagram sem sair do CRM. Cada mensagem, e-mail e ligação ficam registrados junto ao cliente e ao negócio, e a inteligência artificial grava, transcreve e resume as conversas para que nenhuma informação se perca.

- Todos os canais de atendimento em uma só tela
- Telefone integrado: ligue para o cliente com um clique, pelo ramal da empresa
- Gravação, transcrição e resumo das ligações com IA
- Cada conversa vinculada ao cliente, ao contato e ao negócio
- Novos prospects, contatos e negócios criados direto do atendimento

**Menu → Prospecção → Vendas → Conversas**

![Painel de Atendimento - Conversas](https://imgur.com/fqUX2Jc.png)

As conversas de WhatsApp, Telegram e Instagram chegam em uma única fila, separadas entre aguardando, em atendimento e em atendimento automático por bot. O vendedor busca por nome, telefone ou mensagem, ouve os áudios, responde e finaliza o atendimento ali mesmo, com o histórico completo do cliente.

E o telefone está sempre à mão: pelo discador integrado, o vendedor liga para o cliente usando o ramal da empresa e consulta as últimas ligações sem trocar de tela.

**Menu → Prospecção → Vendas → Caixa de entrada**

![Painel de Atendimento - Caixa de entrada](https://imgur.com/Fds2nex.png)

Os e-mails da equipe também chegam ao VendaAI. Direto da mensagem, é possível responder, responder a todos e encaminhar, além de vincular o e-mail a um cliente, contato ou negócio já existente, ou cadastrar na hora um novo prospect, contato ou negócio. O e-mail deixa de ficar perdido na caixa pessoal e passa a fazer parte do histórico comercial.

**Menu → Prospecção → Vendas → Ligações**

![Painel de Atendimento - Ligações](https://imgur.com/qpagdTe.png)

Toda ligação fica registrada com data, duração, direção e status. As chamadas são **gravadas** e podem ser ouvidas em outras velocidades ou baixadas, e a **transcrição** automática mostra quem disse o quê, minuto a minuto, com busca dentro da conversa. Com a **inteligência artificial**, cada ligação ganha um **resumo** com os principais pontos tratados. E o VendaAI ainda sugere o cliente certo a partir dos contatos da ligação, para vincular com um clique.

**Menu → Conversas → Canais de atendimento**

![Painel de Atendimento - Canais](https://imgur.com/3cvlRi4.png)

Para começar, basta conectar os canais da empresa: números de WhatsApp pelo QR code ou pela API oficial do WhatsApp Business (Meta Cloud API), bots do Telegram, contas do Instagram e contas de e-mail, com escolha das pastas sincronizadas e Cco inteligente. Cada canal mostra o seu status de conexão e tem os membros definidos.

Com o Painel de Atendimento, o relacionamento com o cliente fica concentrado em um só lugar: menos tempo trocando de ferramenta, nenhuma conversa perdida e o histórico completo de cada negociação.

---

## Habilitar Melhorias

<HabilitarMelhorias />
