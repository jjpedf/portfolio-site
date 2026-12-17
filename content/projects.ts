import type { L } from '@/lib/i18n/config'
import assets from './work-assets.json'

export type GroupId = 'warehouse' | 'netsuite' | 'bi' | 'tools'
export type ContextId = 'containers' | 'medical'

export type Project = {
  slug: string
  /** Order in the portfolio (matches the numbered folders of the source material). */
  n: string
  group: GroupId
  context: ContextId
  /** Where the screen lives. */
  platform: string
  stack: string[]
  /** The number or fact that proves the outcome. */
  proof: { value: L; label: L }
  title: string
  tagline: L
  /** The pain, in the words of the people who had it. */
  quote: L
  problem: L<string[]>
  solution: L
  built: L<string[]>
  result: L
  /** Captions for the screenshots, in the order of content/work-assets.json. Optional. */
  captions?: L<string[]>
  /** Unlisted YouTube video id for the walkthrough. Leave undefined until it is uploaded. */
  youtubeId?: string
}

export const groupOrder: GroupId[] = ['warehouse', 'netsuite', 'bi', 'tools']

const POWER_BI: L = {
  en: 'Power BI on a star schema, with DAX measures over ERP, customs-system and warehouse data consolidated in a SQL data warehouse.',
  pt: 'Power BI com modelo em estrela e medidas DAX sobre dados do ERP, do sistema aduaneiro e do armazém consolidados em um data warehouse SQL.',
}

export const projects: Project[] = [
  {
    slug: 'payment-release-tower',
    n: '01',
    group: 'tools',
    context: 'containers',
    platform: 'NetSuite Suitelet',
    stack: ['NetSuite', 'SuiteScript 2.1', 'SuiteQL'],
    proof: {
      value: { en: '4 tabs → 1 screen', pt: '4 abas → 1 tela' },
      label: {
        en: 'the manual spreadsheet replaced. v1 in user testing with the COO.',
        pt: 'a planilha manual substituída. v1 em teste com o COO.',
      },
    },
    title: 'Payment Release Tower',
    tagline: {
      en: 'Which vendors to pay today so customer orders can ship, inside a daily cash cap.',
      pt: 'Quais fornecedores pagar hoje para liberar os pedidos dos clientes, dentro de um teto diário de caixa.',
    },
    quote: {
      en: 'Every morning, someone had to decide which vendors to pay so customer orders could ship. The answer lived in a four-tab spreadsheet, rebuilt by hand.',
      pt: 'Toda manhã alguém precisava decidir quais fornecedores pagar para os pedidos saírem. A resposta estava em uma planilha de quatro abas, refeita à mão.',
    },
    problem: {
      en: [
        'Each sales order depends on up to three purchases (container, transload, delivery), and the link between them was made by hand.',
        'A prepayment to the vendor does not change the purchase order status in the ERP. The order still looked unpaid, with a real risk of paying twice.',
        'Purchase orders shared by several sales orders had their amounts deleted by hand so cash would not be counted twice.',
        'The day’s payment batch was assembled manually against the cash cap.',
      ],
      pt: [
        'Cada pedido de venda depende de até três compras (container, transbordo e entrega), e a ligação entre elas era feita à mão.',
        'Um pré-pagamento ao fornecedor não muda o status da ordem de compra no ERP. A ordem continuava “pendente”, com risco real de pagar duas vezes.',
        'Ordens de compra compartilhadas por vários pedidos tinham o valor apagado à mão para o caixa não contar em dobro.',
        'O lote de pagamento do dia era montado manualmente, respeitando o teto de caixa.',
      ],
    },
    solution: {
      en: 'One read-only screen inside NetSuite, always live, that links every sales order to its purchases, shows what has truly been paid and assembles the day’s payment batch in one click.',
      pt: 'Uma tela dentro do próprio NetSuite, só de leitura e sempre ao vivo, que liga cada pedido às suas compras, mostra o que já foi pago de verdade e monta o lote de pagamento do dia em um clique.',
    },
    built: {
      en: [
        'Five clickable KPIs: urgent cash this week, older backlog, hidden prepayments, possible double payments and open sales orders.',
        'Order Release tab: the full chain of each order on one row, filtered by urgency or by what is blocking it.',
        'Budget & PO Queue: type any daily cap and auto-fill the batch, urgent first, then the oldest backlog. A shared PO appears once.',
        'Cash by Location, Depot & Vendor Health and an audit list of double payments and unlinked POs.',
        'A built-in guide explains every rule and color in business language.',
      ],
      pt: [
        'Cinco KPIs clicáveis: caixa urgente da semana, backlog antigo, pré-pagamentos ocultos, possíveis pagamentos em dobro e pedidos em aberto.',
        'Aba Order Release: a cadeia completa de cada pedido em uma linha, filtrada por urgência ou pelo que está travando.',
        'Budget & PO Queue: digite qualquer teto diário e o lote é montado sozinho, urgentes primeiro, depois o backlog mais antigo. PO compartilhada aparece uma única vez.',
        'Caixa por localidade, saúde de fornecedores e depósitos e uma lista de auditoria de pagamentos em dobro e POs sem pedido.',
        'Um guia dentro da tela explica cada regra e cada cor em linguagem de negócio.',
      ],
    },
    result: {
      en: 'One live screen replaces the four tabs. It reads what is already in the ERP, so there is nothing to copy and nothing it can break. Version 1 is in user testing with the COO.',
      pt: 'Uma tela ao vivo substitui as quatro abas. Ela lê o que já está no ERP, então não há nada para copiar e nada que ela possa quebrar. A versão 1 está em teste com o COO.',
    },
    captions: {
      en: [
        'Order Release: every sales order with its container, transload and delivery purchases',
        'Before: one of the four spreadsheet tabs, colored by hand',
        'Budget queue auto-filled up to the daily cash cap',
        'Two prepayments on the same purchase order: a credit to recover',
        'Cash needed by location, one click back to the orders',
        'Audit list: double payments and purchase orders with no sales order',
      ],
      pt: [
        'Order Release: cada pedido com suas compras de container, transbordo e entrega',
        'Antes: uma das quatro abas da planilha, pintada à mão',
        'Fila de orçamento preenchida até o teto diário de caixa',
        'Dois pré-pagamentos na mesma ordem de compra: um crédito a recuperar',
        'Necessidade de caixa por localidade, a um clique dos pedidos',
        'Auditoria: pagamentos em dobro e ordens de compra sem pedido',
      ],
    },
  },
  {
    slug: 'sale-inventory-availability',
    n: '02',
    group: 'tools',
    context: 'containers',
    platform: 'NetSuite Suitelet',
    stack: ['NetSuite', 'SuiteScript 2.1', 'SuiteQL'],
    proof: {
      value: { en: '6 record types → 1 row', pt: '6 tipos de registro → 1 linha' },
      label: {
        en: 'per SKU and depot, with every number clickable down to the unit.',
        pt: 'por SKU e depósito, com cada número clicável até a unidade.',
      },
    },
    title: 'Sale Inventory Availability',
    tagline: {
      en: '“Do we have one to sell?” answered per SKU and depot, live from NetSuite.',
      pt: '“Temos um desse para vender?” respondido por SKU e depósito, ao vivo do NetSuite.',
    },
    quote: {
      en: 'The sales team had one simple question, “do we have one to sell?”, and answering it meant opening six different record types.',
      pt: 'O comercial tinha uma pergunta simples, “temos um para vender?”, e responder exigia abrir seis tipos de registro diferentes.',
    },
    problem: {
      en: [
        'The answer was spread over assets, sales orders, fulfillment requests, shop work orders, transfers between depots and purchase orders.',
        '“In stock” did not mean “available”: damaged units, units in the shop or waiting for a quote all counted as stock.',
        'Nobody could easily see what was already promised to another customer.',
      ],
      pt: [
        'A resposta estava espalhada em ativos, pedidos de venda, fulfillment requests, ordens da oficina, transferências entre depósitos e pedidos de compra.',
        '“Em estoque” não queria dizer “disponível”: unidades danificadas, na oficina ou aguardando orçamento contavam como estoque.',
        'Ninguém via com facilidade o que já estava prometido para outro cliente.',
      ],
    },
    solution: {
      en: 'A read-only screen inside NetSuite with one row per SKU and depot showing the real balance. Any number opens the records behind it.',
      pt: 'Uma tela só de leitura dentro do NetSuite, com uma linha por SKU e depósito mostrando o saldo real. Qualquer número abre os registros por trás dele.',
    },
    built: {
      en: [
        'On hand, available, committed, backordered, inbound and outbound on a single row, with the net position at the end.',
        'Drill-downs to each unit by container number, with status, days in the yard and cost.',
        'Filters by own or third-party yards, depot, item type, subclass, SKU and container specs.',
        'Global search by container or order number that lands on the right detail.',
        'CSV and Excel export of the table or of any detail, and a guide that explains each formula.',
      ],
      pt: [
        'Em estoque, disponível, comprometido, em backorder, chegando e saindo em uma única linha, com a posição final no fim.',
        'Drill-down até cada unidade pelo número do container, com status, dias no pátio e custo.',
        'Filtros por pátio próprio ou de terceiros, depósito, tipo de item, subclasse, SKU e especificações do container.',
        'Busca global por número de container ou de pedido que cai direto no detalhe certo.',
        'Exportação em CSV e Excel da tabela ou de qualquer detalhe, e um guia que explica cada fórmula.',
      ],
    },
    result: {
      en: 'Sales can see in one row why 18 units on hand can mean zero available, and what is arriving to cover the gap. Nothing to maintain, nothing to export.',
      pt: 'O comercial vê em uma linha por que 18 unidades em estoque podem significar zero disponível, e o que está chegando para cobrir a falta. Nada para manter, nada para exportar.',
    },
    captions: {
      en: [
        'One row per SKU and depot, built live from the records',
        'On hand 18, available zero: where the spreadsheet misled',
        'Every unit on hand by container number, with status and days in the yard',
        'Who each unit is promised to: orders, fulfillment, shop and transfers',
        'What is arriving: purchases, transfers and shop builds',
        'Global search lands on the right detail',
      ],
      pt: [
        'Uma linha por SKU e depósito, montada ao vivo a partir dos registros',
        'Em estoque 18, disponível zero: onde a planilha enganava',
        'Cada unidade em estoque pelo número do container, com status e dias no pátio',
        'Para quem cada unidade está prometida: pedidos, fulfillment, oficina e transferências',
        'O que está chegando: compras, transferências e montagens da oficina',
        'A busca global cai direto no detalhe certo',
      ],
    },
  },
  {
    slug: 'rental-inventory-availability',
    n: '03',
    group: 'tools',
    context: 'containers',
    platform: 'NetSuite Suitelet',
    stack: ['NetSuite', 'SuiteScript 2.1', 'SuiteQL'],
    proof: {
      value: { en: '5 record types → 1 row', pt: '5 tipos de registro → 1 linha' },
      label: {
        en: 'ready, promised, rented and returning units for each SKU and depot.',
        pt: 'unidades prontas, prometidas, alugadas e voltando para cada SKU e depósito.',
      },
    },
    title: 'Rental Inventory Availability',
    tagline: {
      en: '“Can we rent one out today?” when most of the fleet is never in the yard.',
      pt: '“Dá para alugar um hoje?” quando a maior parte da frota nunca está no pátio.',
    },
    quote: {
      en: 'In rentals, most of the fleet is never in the yard. So “can we rent one out today?” was a research project.',
      pt: 'Em locação, a maior parte da frota nunca está no pátio. Então “dá para alugar um hoje?” virava um projeto de pesquisa.',
    },
    problem: {
      en: [
        'The answer meant joining fleet assets, rental status, orders, fulfillment requests and pickup records.',
        '“In the yard” did not mean “ready to rent”: part of it was in inspection or maintenance.',
        'Scheduled pickups stayed open for weeks without anyone noticing.',
        'Finding which customer had a unit meant searching order by order.',
      ],
      pt: [
        'A resposta dependia de juntar ativos da frota, status de locação, pedidos, fulfillment requests e registros de retirada.',
        '“No pátio” não queria dizer “pronto para alugar”: parte estava em inspeção ou manutenção.',
        'Retiradas agendadas ficavam semanas em aberto sem ninguém perceber.',
        'Para saber com qual cliente estava uma unidade, alguém precisava procurar pedido por pedido.',
      ],
    },
    solution: {
      en: 'A read-only screen inside NetSuite with one row per SKU and depot: what is ready, what is promised, what is rented and what is on its way back, all clickable.',
      pt: 'Uma tela só de leitura dentro do NetSuite com uma linha por SKU e depósito: o que está pronto, o que está prometido, o que está alugado e o que está voltando, tudo clicável.',
    },
    built: {
      en: [
        'An “In Field” row per SKU for the fleet that is out earning rent.',
        'On-hand detail by asset with status, idle days, last order and book value.',
        'In-transit pickups with age, urgency, destination and a filter for overdue ones.',
        'Rented units by customer, state, start, end and term.',
        'Global search by asset, pickup or order, plus CSV and Excel export.',
      ],
      pt: [
        'Uma linha “In Field” por SKU para a frota que está na rua gerando aluguel.',
        'Detalhe do estoque por ativo com status, dias parado, último pedido e valor contábil.',
        'Retiradas em trânsito com idade, urgência, destino e filtro para as atrasadas.',
        'Unidades alugadas por cliente, estado, início, fim e prazo.',
        'Busca global por ativo, retirada ou pedido, com exportação em CSV e Excel.',
      ],
    },
    result: {
      en: 'Nine in the yard and zero available stops being a surprise. The conversation moves to which pickup to speed up.',
      pt: 'Nove no pátio e zero disponível deixa de ser surpresa. A conversa passa a ser qual retirada acelerar.',
    },
    captions: {
      en: [
        'One row per SKU and depot, plus the fleet in the field',
        'Nine in the yard, zero available: only five are rent-ready and all are promised',
        'Each asset with status, idle days and book value',
        'Overdue pickups: units that should already be back',
        'Who has each unit: customer, state, start and term',
      ],
      pt: [
        'Uma linha por SKU e depósito, mais a frota que está na rua',
        'Nove no pátio, zero disponível: só cinco estão prontas e todas têm dono',
        'Cada ativo com status, dias parado e valor contábil',
        'Retiradas atrasadas: unidades que já deveriam ter voltado',
        'Quem está com cada unidade: cliente, estado, início e prazo',
      ],
    },
  },
  {
    slug: 'rental-control-tower',
    n: '04',
    group: 'tools',
    context: 'containers',
    platform: 'NetSuite Suitelet',
    stack: ['NetSuite', 'SuiteScript 2.1', 'SuiteQL'],
    proof: {
      value: { en: '5 KPIs, 1 page', pt: '5 KPIs, 1 página' },
      label: {
        en: 'the pulse of the rental fleet, live, for the operations meeting.',
        pt: 'o pulso da frota de locação, ao vivo, para a reunião de operações.',
      },
    },
    title: 'Rental Control Tower',
    tagline: {
      en: 'How the rental fleet is doing: where it is short, where it is idle and what needs action first.',
      pt: 'Como está a frota de locação: onde falta, onde sobra e o que precisa de ação primeiro.',
    },
    quote: {
      en: 'Ask five people how the fleet is doing and you got five answers.',
      pt: 'Pergunte a cinco pessoas como está a frota e você recebia cinco respostas.',
    },
    problem: {
      en: [
        'A real answer needed several reports: utilization, balance by depot, idle units and exceptions.',
        'By the time it was ready, the number was already old.',
        'Nobody could quickly see which depot was short or how long a unit had been idle.',
      ],
      pt: [
        'A resposta de verdade pedia vários relatórios: utilização, saldo por depósito, unidades paradas e exceções.',
        'Quando ficava pronta, o número já estava velho.',
        'Ninguém via rápido qual depósito estava em falta nem há quanto tempo uma unidade estava parada.',
      ],
    },
    solution: {
      en: 'One page inside NetSuite, always live, with the pulse of the fleet: utilization against target, shortage and surplus by depot, idle capital and a queue of what needs action first.',
      pt: 'Uma página dentro do NetSuite, sempre ao vivo, com o pulso da frota: utilização contra a meta, falta e sobra por depósito, capital parado e uma fila do que precisa de ação primeiro.',
    },
    built: {
      en: [
        'Five KPIs at the top: utilization, units rented, ready in the yards, returns in transit and unmet demand.',
        'Regional capacity: ready stock against open demand, depot by depot, worst first.',
        'Aging of idle capital by days in the yard.',
        'A priority queue where exceptions surface on their own.',
        'A ledger by SKU and depot with tabs for deficit, surplus and unassigned orders, searchable and exportable.',
      ],
      pt: [
        'Cinco KPIs no topo: utilização, unidades alugadas, prontas nos pátios, retornos em trânsito e demanda não atendida.',
        'Capacidade regional: estoque pronto contra demanda aberta, depósito por depósito, piores primeiro.',
        'Aging do capital parado por dias no pátio.',
        'Uma fila de prioridades em que as exceções aparecem sozinhas.',
        'Um ledger por SKU e depósito com abas de déficit, sobra e pedidos sem depósito, com busca e exportação.',
      ],
    },
    result: {
      en: 'The executive view of the same data the operational screens use. The meeting starts from one number for utilization and goes straight to which depot to rebalance.',
      pt: 'A visão executiva dos mesmos dados que as telas operacionais usam. A reunião parte de um número só de utilização e vai direto a qual depósito rebalancear.',
    },
    captions: {
      en: [
        'Fleet pulse: five KPIs and the composition of the fleet',
        'Regional capacity: ready stock against open demand, depot by depot',
        'Aging of idle capital in the yards',
        'Operational priority queue',
        'Ledger filtered to depots in deficit',
        'Who is waiting: orders behind a deficit',
      ],
      pt: [
        'Pulso da frota: cinco KPIs e a composição da frota',
        'Capacidade regional: estoque pronto contra demanda aberta, depósito por depósito',
        'Aging do capital parado nos pátios',
        'Fila de prioridades operacionais',
        'Ledger filtrado para depósitos em déficit',
        'Quem está esperando: os pedidos por trás de um déficit',
      ],
    },
  },
  {
    slug: 'data-lakehouse',
    n: '05',
    group: 'warehouse',
    context: 'containers',
    platform: 'BigQuery + dbt',
    stack: ['NetSuite', 'SuiteQL', 'BigQuery', 'dbt Core', 'Cloud Run', 'Cloud Workflows'],
    proof: {
      value: { en: '109 models · 268 tests', pt: '109 modelos · 268 testes' },
      label: {
        en: 'refreshed every 30 minutes, running in production.',
        pt: 'atualizados a cada 30 minutos, rodando em produção.',
      },
    },
    title: 'Data Lakehouse',
    tagline: {
      en: 'One pipeline under every dashboard and every screen: extracted every 30 minutes, modeled once, tested before anyone sees it.',
      pt: 'Um pipeline por baixo de cada dashboard e de cada tela: extraído a cada 30 minutos, modelado uma vez, testado antes de alguém ver.',
    },
    quote: {
      en: 'Every report was its own little pipeline. The same KPI had three values depending on who built the spreadsheet.',
      pt: 'Cada relatório era um pipeline próprio. O mesmo KPI tinha três valores, dependendo de quem montou a planilha.',
    },
    problem: {
      en: [
        'Each report started from a saved search exported by hand, pasted into a spreadsheet, with the business rule rewritten every time.',
        'There was no history and no test: errors were found in the meeting, or by the customer.',
        'Screens inside the ERP were slow because they calculated everything on the spot.',
      ],
      pt: [
        'Cada relatório partia de uma busca salva exportada à mão, colada em planilha, com a regra de negócio reescrita toda vez.',
        'Não havia histórico nem teste: o erro era descoberto na reunião, ou pelo cliente.',
        'As telas dentro do ERP ficavam lentas porque calculavam tudo na hora.',
      ],
    },
    solution: {
      en: 'A single base: ERP data is extracted with SuiteQL every 30 minutes, lands raw in BigQuery and goes through 109 dbt models (staging, intermediate, marts) with 268 automated tests. Dashboards and the screens inside NetSuite read the same tables.',
      pt: 'Uma base única: os dados do ERP são extraídos por SuiteQL a cada 30 minutos, pousam crus no BigQuery e passam por 109 modelos dbt (staging, intermediate, marts) com 268 testes automáticos. Dashboards e telas dentro do NetSuite leem as mesmas tabelas.',
    },
    built: {
      en: [
        'Incremental extraction from NetSuite with SuiteQL.',
        'Orchestration with Cloud Scheduler and Cloud Workflows every 30 minutes, with automatic retries.',
        'dbt Core running as a Cloud Run job: a container, no server to keep up.',
        'BigQuery in layers: raw, staging (36 models), intermediate (40), marts (33).',
        'Everything versioned in Git, with changes reviewed.',
        'Consumers: Looker Studio and the Suitelets inside NetSuite.',
      ],
      pt: [
        'Extração incremental do NetSuite via SuiteQL.',
        'Orquestração com Cloud Scheduler e Cloud Workflows a cada 30 minutos, com retentativa automática.',
        'dbt Core rodando como job do Cloud Run: um container, sem servidor para manter.',
        'BigQuery em camadas: raw, staging (36 modelos), intermediate (40), marts (33).',
        'Tudo versionado em Git, com revisão de mudanças.',
        'Consumo: Looker Studio e os Suitelets dentro do NetSuite.',
      ],
    },
    result: {
      en: 'The rule is written once and every consumer inherits the fix. When a load fails the workflow retries, the tests block the publish and the last good version stays live.',
      pt: 'A regra é escrita uma vez e todo consumidor herda a correção. Quando uma carga falha o workflow tenta de novo, os testes bloqueiam a publicação e a última versão boa continua no ar.',
    },
  },
  {
    slug: 'supply-chain-monthly-review',
    n: '06',
    group: 'bi',
    context: 'containers',
    platform: 'Looker Studio',
    stack: ['BigQuery', 'dbt', 'Looker Studio'],
    proof: {
      value: { en: '1 KPI dictionary', pt: '1 dicionário de KPIs' },
      label: {
        en: 'every indicator with a written definition, an owner and a source.',
        pt: 'cada indicador com definição escrita, dono e fonte.',
      },
    },
    title: 'Supply Chain Monthly Review',
    tagline: {
      en: 'The monthly review of purchasing, dispatch, pickups and stock transfers on one set of definitions.',
      pt: 'A revisão mensal de compras, expedição, coletas e transferências com um único conjunto de definições.',
    },
    quote: {
      en: 'Four teams, four spreadsheets, one meeting. Half of it was spent arguing about whose number was right.',
      pt: 'Quatro times, quatro planilhas, uma reunião. Metade dela ia embora discutindo qual número estava certo.',
    },
    problem: {
      en: [
        'The review was assembled by hand: each area brought its own spreadsheet.',
        'Each team had its own definition of SLA and lead time.',
        'Last month’s history lived on a slide, with no way to open the detail.',
        'Decisions slipped to the next month for lack of a number people trusted.',
      ],
      pt: [
        'A revisão era montada à mão: cada área trazia a própria planilha.',
        'Cada time tinha a sua definição de SLA e de prazo.',
        'O histórico do mês anterior vivia em um slide, sem como abrir o detalhe.',
        'Decisões ficavam para o mês seguinte por falta de um número em que as pessoas confiassem.',
      ],
    },
    solution: {
      en: 'A single Looker Studio report fed by the lakehouse marts, with a KPI dictionary written with the areas before anything was built. Five blocks: purchasing (operations and strategy), dispatch, pickups and stock transfers.',
      pt: 'Um relatório único em Looker Studio alimentado pelos marts do lakehouse, com um dicionário de KPIs escrito junto com as áreas antes de construir. Cinco blocos: compras (operação e estratégia), expedição, coletas e transferências de estoque.',
    },
    built: {
      en: [
        'dbt marts in BigQuery, one per process.',
        'Data dictionary and KPI mapping agreed with each area first.',
        'Looker Studio report with filters by month, depot and analyst.',
        'Refreshed by the pipeline, with no manual export.',
      ],
      pt: [
        'Marts dbt no BigQuery, um por processo.',
        'Dicionário de dados e mapeamento de KPIs acordados antes com cada área.',
        'Relatório em Looker Studio com filtros por mês, depósito e analista.',
        'Atualização pelo pipeline, sem exportação manual.',
      ],
    },
    result: {
      en: 'One review, one set of definitions. The report is ready on the first business day and the meeting is spent on decisions instead of reconciling numbers.',
      pt: 'Uma revisão, um conjunto de definições. O relatório está pronto no primeiro dia útil e a reunião é gasta com decisões, não conciliando números.',
    },
  },
  {
    slug: 'sales-commission',
    n: '07',
    group: 'bi',
    context: 'containers',
    platform: 'Looker Studio',
    stack: ['BigQuery', 'SQL', 'Looker Studio'],
    proof: {
      value: { en: 'Order → invoice → payout', pt: 'Pedido → fatura → pagamento' },
      label: {
        en: 'every commission dollar traces back to an order and an invoice.',
        pt: 'cada dólar de comissão rastreado até um pedido e uma fatura.',
      },
    },
    title: 'Sales Commission',
    tagline: {
      en: 'Commission rules turned into a pipeline, with a monthly statement each salesperson can audit.',
      pt: 'As regras de comissão transformadas em pipeline, com um extrato mensal que cada vendedor consegue auditar.',
    },
    quote: {
      en: '“Why is my commission different?” Every salesperson had a version of the math, and nobody could audit it.',
      pt: '“Por que a minha comissão veio diferente?” Cada vendedor tinha a sua versão da conta, e ninguém conseguia auditar.',
    },
    problem: {
      en: [
        'Commission depended on chained rules: monthly tier, base value, commissionable share, payout only on invoicing, fixed amounts and deductions.',
        'The calculation was done by hand in Excel.',
        'Every closing brought days of back and forth.',
        'Invoices overdue for more than 90 days became deductions with no warning.',
      ],
      pt: [
        'A comissão dependia de regras encadeadas: faixa mensal, valor base, parcela comissionável, pagamento só no faturamento, valores fixos e deduções.',
        'O cálculo era feito à mão, em Excel.',
        'Todo fechamento gerava dias de idas e vindas.',
        'Faturas vencidas há mais de 90 dias viravam dedução sem aviso prévio.',
      ],
    },
    solution: {
      en: 'The rules became a SQL pipeline in BigQuery and a Looker Studio report with four views: payments, monthly statement with the step-by-step per salesperson, order detail and overdue invoices that threaten the commission.',
      pt: 'As regras viraram um pipeline em SQL no BigQuery e um relatório em Looker Studio com quatro visões: pagamentos, extrato mensal com o passo a passo por vendedor, detalhe por pedido e faturas vencidas que ameaçam a comissão.',
    },
    built: {
      en: [
        'Rules documented with finance and sales before any code.',
        'SQL in BigQuery over ERP orders, invoices and payments.',
        'Looker Studio with filters by period and salesperson.',
        'Validation by running the new calculation against months already paid and explaining every difference.',
      ],
      pt: [
        'Regras documentadas com financeiro e comercial antes de qualquer código.',
        'SQL no BigQuery sobre pedidos, faturas e pagamentos do ERP.',
        'Looker Studio com filtro por período e vendedor.',
        'Validação rodando o cálculo novo contra meses já pagos e explicando cada diferença.',
      ],
    },
    result: {
      en: 'The rule lives in one place. Change a tier or a step and the history can be recalculated, and each salesperson sees how the number was reached.',
      pt: 'A regra fica em um lugar só. Muda-se uma faixa ou uma etapa e o histórico pode ser recalculado, e cada vendedor vê como o número foi formado.',
    },
  },
  {
    slug: 'import-kpis',
    n: '08',
    group: 'bi',
    context: 'medical',
    platform: 'Power BI',
    stack: ['Power BI', 'DAX', 'SQL data warehouse'],
    proof: {
      value: { en: '~40 h / month', pt: '~40 h / mês' },
      label: {
        en: 'of manual reporting removed. The monthly slide deck was retired.',
        pt: 'de relatório manual eliminadas. O PowerPoint mensal foi aposentado.',
      },
    },
    title: 'Import KPIs',
    tagline: {
      en: 'What a shipment really cost, from FOB to landed cost, refreshed every morning.',
      pt: 'Quanto um embarque custou de verdade, do FOB ao custo posto, atualizado toda manhã.',
    },
    quote: {
      en: 'What did that shipment really cost? Directors got the answer in a slide deck, one month late.',
      pt: 'Quanto aquele embarque custou de verdade? A diretoria recebia a resposta em um PowerPoint, com um mês de atraso.',
    },
    problem: {
      en: [
        'Import numbers lived in five places: ERP, customs system, freight invoices, an exchange-rate spreadsheet and storage charges.',
        'Building the monthly report took about 40 hours.',
        'Storage and demurrage only showed up after they had been paid.',
      ],
      pt: [
        'Os números da importação ficavam em cinco lugares: ERP, sistema aduaneiro, faturas de frete, planilha de câmbio e cobranças de armazenagem.',
        'Montar o relatório mensal consumia cerca de 40 horas.',
        'Armazenagem e demurrage só apareciam depois de pagas.',
      ],
    },
    solution: {
      en: 'A daily Power BI dashboard with five views: overview, costs (from FOB to landed cost), lead time, targets and customs and storage.',
      pt: 'Um dashboard diário em Power BI com cinco visões: panorama, custos (do FOB ao custo posto), lead time, metas e alfândega e armazenagem.',
    },
    built: {
      en: [
        POWER_BI.en,
        'Cost waterfall: FOB, freight, taxes, broker and storage.',
        'Lead time split into supplier, transit and clearance, against the standard.',
        'A scorecard of cost and lead-time targets.',
      ],
      pt: [
        POWER_BI.pt,
        'Cascata de custo: FOB, frete, impostos, despachante e armazenagem.',
        'Lead time dividido em fornecedor, trânsito e desembaraço, contra o padrão.',
        'Scorecard de metas de custo e prazo.',
      ],
    },
    result: {
      en: 'The import team reviews costs and lead times daily and directors weekly. About 40 hours of manual reporting a month were removed and the monthly slide deck was retired.',
      pt: 'O time de importação acompanha custos e prazos todo dia, e a diretoria toda semana. Cerca de 40 horas de relatório manual por mês foram eliminadas e o PowerPoint mensal foi aposentado.',
    },
  },
  {
    slug: 'import-follow-up',
    n: '09',
    group: 'bi',
    context: 'medical',
    platform: 'Power BI',
    stack: ['Power BI', 'DAX', 'SQL data warehouse'],
    proof: {
      value: { en: '100% tracked', pt: '100% acompanhados' },
      label: {
        en: 'every active import process, from purchase order to warehouse receipt.',
        pt: 'todos os processos de importação ativos, do pedido de compra à entrada no armazém.',
      },
    },
    title: 'Import Follow-Up',
    tagline: {
      en: 'Every import order graded automatically against the target for its stage, from PO to warehouse receipt.',
      pt: 'Cada pedido de importação avaliado automaticamente contra a meta da etapa, da PO à entrada no armazém.',
    },
    quote: {
      en: 'Hundreds of open orders and one shared spreadsheet. We found out about delays when it was already late.',
      pt: 'Centenas de pedidos em aberto e uma planilha compartilhada. A gente descobria o atraso quando já era tarde.',
    },
    problem: {
      en: [
        '“Where is my order?” was answered from a shared spreadsheet with statuses typed by hand.',
        'Each order crossed three systems (ERP, customs, warehouse) and five teams.',
        'There was no alert, and nobody could say which stage was the bottleneck.',
      ],
      pt: [
        '“Onde está meu pedido?” era respondido com uma planilha compartilhada e status digitado à mão.',
        'Cada pedido atravessava três sistemas (ERP, aduaneiro, armazém) e cinco times.',
        'Não havia alerta, e ninguém sabia dizer qual etapa era o gargalo.',
      ],
    },
    solution: {
      en: 'A tracking panel from purchase order to warehouse receipt: every order gets an automatic status (on time, late, critical) per stage, an owner for the next step, and a page dedicated to data quality.',
      pt: 'Um painel de acompanhamento do pedido de compra à entrada no armazém: cada pedido recebe um status automático (no prazo, atrasado, crítico) por etapa, um dono para o próximo passo e uma página só de qualidade de dados.',
    },
    built: {
      en: [
        POWER_BI.en,
        'Six stages with a target in days for each and automatic grading.',
        'Checkpoint history per order.',
        'Data-quality rules checked every day, each issue with an owner.',
      ],
      pt: [
        POWER_BI.pt,
        'Seis etapas com meta de dias por etapa e classificação automática.',
        'Histórico de checkpoints por pedido.',
        'Regras de qualidade de dados verificadas todo dia, cada problema com um dono.',
      ],
    },
    result: {
      en: 'All active import processes are tracked. The team found a recurring bottleneck at customs clearance and renegotiated the SLA with the customs broker using the data.',
      pt: 'Todos os processos de importação ativos são acompanhados. O time identificou um gargalo recorrente no desembaraço e renegociou o SLA com o despachante com base nos dados.',
    },
  },
  {
    slug: 'export-kpis-lead-time',
    n: '10',
    group: 'bi',
    context: 'medical',
    platform: 'Power BI',
    stack: ['Power BI', 'DAX', 'SQL data warehouse'],
    proof: {
      value: { en: '6 stages timed', pt: '6 etapas cronometradas' },
      label: {
        en: 'from order to delivery, each against its own target.',
        pt: 'do pedido à entrega, cada uma contra a sua meta.',
      },
    },
    title: 'Export KPIs & Lead Time',
    tagline: {
      en: 'The export flow mapped from order to delivery, with every stage timed.',
      pt: 'O fluxo de exportação mapeado do pedido à entrega, com cada etapa cronometrada.',
    },
    quote: {
      en: '“Has my order shipped yet?” Nobody on the commercial team could say.',
      pt: '“Meu pedido já saiu?” Ninguém no comercial sabia responder.',
    },
    problem: {
      en: [
        'Tracking lived in people’s memory and in spreadsheets.',
        'In-transit stock and returns to the factory for repair were invisible.',
        'Nobody measured lead time, so nobody knew where the time was lost.',
      ],
      pt: [
        'O acompanhamento vivia na memória das pessoas e em planilhas.',
        'Estoque em trânsito e devoluções para reparo na fábrica eram invisíveis.',
        'Ninguém media o lead time, então ninguém sabia onde o tempo se perdia.',
      ],
    },
    solution: {
      en: 'Value and volume, lead time per stage against target, tracking of each open order (including factory returns) and a before-and-after view of the warehouse system integration.',
      pt: 'Valor e volume, lead time por etapa contra a meta, rastreio de cada pedido aberto (incluindo devoluções para reparo) e a comparação antes e depois da integração com o sistema do armazém.',
    },
    built: {
      en: [
        POWER_BI.en,
        'Six timed stages, each with a target.',
        'Order-level tracking with days open.',
        'A before-and-after page to prove the effect of the process change.',
      ],
      pt: [
        POWER_BI.pt,
        'Seis etapas cronometradas, com meta por etapa.',
        'Rastreio por pedido com dias em aberto.',
        'Página antes e depois para provar o efeito da mudança de processo.',
      ],
    },
    result: {
      en: 'The commercial team can answer customers on the spot. In-transit quantities and factory returns are tracked for the first time.',
      pt: 'O comercial responde ao cliente na hora. Quantidades em trânsito e devoluções para a fábrica passaram a ser acompanhadas pela primeira vez.',
    },
  },
  {
    slug: 'service-level-otif',
    n: '11',
    group: 'bi',
    context: 'medical',
    platform: 'Power BI',
    stack: ['Power BI', 'DAX', 'SQL data warehouse'],
    proof: {
      value: { en: 'Monthly → daily', pt: 'Mensal → diário' },
      label: {
        en: 'OTIF used to cost an analyst two to three days every month.',
        pt: 'o OTIF custava de dois a três dias de um analista todo mês.',
      },
    },
    title: 'Service Level (OTIF & OCT)',
    tagline: {
      en: 'OTIF as a daily number you can cut by region, carrier, customer or business unit.',
      pt: 'OTIF como número diário, que abre por região, transportadora, cliente ou unidade de negócio.',
    },
    quote: {
      en: 'OTIF took an analyst two to three days every month, and the number was already a month old.',
      pt: 'O OTIF custava de dois a três dias de um analista todo mês, e o número já nascia velho.',
    },
    problem: {
      en: [
        'OTIF was calculated by hand, crossing the logistics extract with sales orders in Excel.',
        'It was a single final number, with no way to open it by region, carrier or customer.',
        'When OTIF dropped, the answer was “we’ll look into it”.',
      ],
      pt: [
        'O OTIF era calculado à mão, cruzando a extração da logística com os pedidos de venda no Excel.',
        'Era um número final, sem como abrir por região, transportadora ou cliente.',
        'Quando o OTIF caía, a resposta era “vamos verificar”.',
      ],
    },
    solution: {
      en: 'Daily OTIF in Power BI with the three measures made explicit (on time, in full, OTIF), order cycle time split into the internal leg and the carrier leg, stockouts and the detail of every order that failed.',
      pt: 'OTIF diário em Power BI com as três medidas explícitas (no prazo, completo, OTIF), tempo de ciclo do pedido dividido em perna interna e perna da transportadora, rupturas e o detalhe de cada pedido que falhou.',
    },
    built: {
      en: [
        POWER_BI.en,
        'DAX measures with time intelligence: year over year and year to date.',
        'Order cycle in two legs: order to invoice, invoice to delivery.',
        'Order-level detail with a timeline.',
      ],
      pt: [
        POWER_BI.pt,
        'Medidas DAX com inteligência de tempo: ano contra ano e acumulado.',
        'Ciclo do pedido em duas pernas: pedido até fatura, fatura até entrega.',
        'Detalhe por pedido com linha do tempo.',
      ],
    },
    result: {
      en: 'Leadership reviews the current month in the weekly meeting instead of last month. In the launch month the regional team traced late deliveries to a specific carrier and acted on it.',
      pt: 'A liderança analisa o mês corrente na reunião semanal, e não o mês passado. No mês do lançamento o time regional ligou os atrasos a uma transportadora específica e agiu.',
    },
  },
  {
    slug: 'sop-inventory',
    n: '12',
    group: 'bi',
    context: 'medical',
    platform: 'Power BI',
    stack: ['Power BI', 'DAX', 'SQL data warehouse'],
    proof: {
      value: { en: '3 pillars, 1 model', pt: '3 pilares, 1 modelo' },
      label: {
        en: 'demand, replenishment and inventory health read from the same numbers.',
        pt: 'demanda, reposição e saúde do estoque lidas a partir dos mesmos números.',
      },
    },
    title: 'S&OP & Inventory',
    tagline: {
      en: 'Demand, replenishment and inventory health in one model for the S&OP meeting.',
      pt: 'Demanda, reposição e saúde do estoque em um único modelo para a reunião de S&OP.',
    },
    quote: {
      en: 'Hours of prep before every meeting, and the numbers still didn’t match. Every team had its own version.',
      pt: 'Horas de preparação antes de cada reunião, e os números ainda não batiam. Cada time tinha a sua versão.',
    },
    problem: {
      en: [
        'Planning ran on five spreadsheets: demand history, forecast, open purchases, stock position and a KPI workbook rebuilt every month.',
        'Forecast and actuals were never compared the same way twice.',
        'Stockouts and excess lived side by side without anyone seeing where.',
      ],
      pt: [
        'O planejamento rodava em cinco planilhas: histórico de demanda, previsão, compras em aberto, posição de estoque e um caderno de KPIs refeito todo mês.',
        'Previsão e realizado nunca eram comparados do mesmo jeito.',
        'Ruptura e excesso conviviam sem ninguém enxergar onde.',
      ],
    },
    solution: {
      en: 'Demand, replenishment and inventory in a single model: forecast accuracy and bias (wMAPE), open purchase orders, supplier OTIF, coverage and inventory health, and a projection of when each item runs out.',
      pt: 'Demanda, reposição e estoque em um único modelo: acurácia e viés da previsão (wMAPE), carteira de compras, OTIF de fornecedores, cobertura e saúde do estoque e projeção de quando cada item acaba.',
    },
    built: {
      en: [
        POWER_BI.en,
        'Accuracy, wMAPE and bias always calculated the same way.',
        'Inventory health: stockout, below minimum, healthy, excess.',
        'Stock projection combining balance, forecast and purchases in transit.',
      ],
      pt: [
        POWER_BI.pt,
        'Acurácia, wMAPE e viés calculados sempre do mesmo jeito.',
        'Saúde do estoque: ruptura, abaixo do mínimo, saudável, excesso.',
        'Projeção de estoque combinando saldo, previsão e compras em trânsito.',
      ],
    },
    result: {
      en: 'The dashboard became the single source for the S&OP meeting, with no manual assembly beforehand. The health flags show where stockouts and excess sit side by side.',
      pt: 'O painel virou a fonte única da reunião de S&OP, sem montagem manual antes. Os alertas de saúde mostram onde ruptura e excesso convivem.',
    },
  },
  {
    slug: 'acquisition-cost',
    n: '13',
    group: 'bi',
    context: 'medical',
    platform: 'Power BI',
    stack: ['Power BI', 'DAX', 'SQL data warehouse'],
    proof: {
      value: { en: 'Price vs. FX', pt: 'Preço vs. câmbio' },
      label: {
        en: 'supplier price changes separated from the exchange-rate effect.',
        pt: 'variação de preço do fornecedor separada do efeito do câmbio.',
      },
    },
    title: 'Acquisition Cost Management',
    tagline: {
      en: 'Acquisition cost rebuilt line by line, from the supplier price to the shelf.',
      pt: 'O custo de aquisição reconstruído linha a linha, do preço do fornecedor à prateleira.',
    },
    quote: {
      en: 'Costs were up and nobody could say why. Is it the supplier, or the dollar?',
      pt: 'O custo subiu e ninguém sabia dizer por quê. É o fornecedor ou é o dólar?',
    },
    problem: {
      en: [
        'The real cost was scattered across thousands of invoice lines: prices in four currencies, freight and insurance on separate invoices, recoverable and non-recoverable taxes.',
        'Inventory value was a month-end snapshot.',
        'Margin was decided on a guess.',
      ],
      pt: [
        'O custo real estava espalhado em milhares de linhas de nota: preço em quatro moedas, frete e seguro em notas separadas, impostos recuperáveis e não recuperáveis.',
        'O valor do estoque era uma foto de fim de mês.',
        'A margem era decidida no chute.',
      ],
    },
    solution: {
      en: 'Acquisition cost rebuilt line by line: goods cost with a price index with and without the currency effect, inbound cost (freight, insurance, fees, taxes), inventory cost by age and the detail per invoice.',
      pt: 'O custo de aquisição reconstruído linha a linha: custo da mercadoria com índice de preço com e sem efeito do câmbio, custo de internação (frete, seguro, taxas, impostos), custo do estoque por idade e o detalhe por nota.',
    },
    built: {
      en: [
        POWER_BI.en,
        'A price index that separates the supplier’s real change from the currency effect.',
        'A waterfall from the supplier price to the shelf.',
        'Recoverable taxes kept apart from the effective cost.',
      ],
      pt: [
        POWER_BI.pt,
        'Índice de preço que separa a variação real do fornecedor do efeito cambial.',
        'Cascata do preço do fornecedor até a prateleira.',
        'Impostos recuperáveis separados do custo efetivo.',
      ],
    },
    result: {
      en: 'It becomes the negotiation list: which suppliers actually raised prices, and how much of the increase was only the exchange rate.',
      pt: 'Vira a lista de negociação: quais fornecedores realmente aumentaram preço, e quanto do aumento foi só câmbio.',
    },
  },
  {
    slug: 'order-backlog-revenue-forecast',
    n: '14',
    group: 'bi',
    context: 'medical',
    platform: 'Power BI',
    stack: ['Power BI', 'DAX', 'SQL data warehouse'],
    proof: {
      value: { en: 'Every 2 hours', pt: 'A cada 2 horas' },
      label: {
        en: 'the gap to the month’s target, with a cause and an owner per order.',
        pt: 'a lacuna para a meta do mês, com causa e dono por pedido.',
      },
    },
    title: 'Order Backlog & Revenue Forecast',
    tagline: {
      en: '“Will we hit the month?” answered while there is still time to change it.',
      pt: '“Vamos bater o mês?” respondido enquanto ainda dá tempo de mudar.',
    },
    quote: {
      en: 'Will we hit the month? The answer arrived on day 30, too late to change it.',
      pt: 'Vamos bater o mês? A resposta chegava no dia 30, tarde demais para mudar.',
    },
    problem: {
      en: [
        'The backlog was a list exported from the ERP, with no cause and no owner.',
        'Knowing what blocked each order meant checking stock reservations, import arrivals and follow-up notes one by one.',
        'Surprises at month-end.',
      ],
      pt: [
        'A carteira era uma lista exportada do ERP, sem causa nem dono.',
        'Para saber o que travava cada pedido era preciso checar reserva de estoque, chegada de importação e anotações de follow-up, uma a uma.',
        'Surpresas no fechamento.',
      ],
    },
    solution: {
      en: 'The order backlog with a revenue forecast: target, invoiced and gap, the path to the target, every open order with a cause and an owner, aging and a built-in action plan.',
      pt: 'A carteira de pedidos com previsão de faturamento: meta, faturado e lacuna, o caminho até a meta, cada pedido em aberto com causa e dono, envelhecimento e um plano de ação embutido.',
    },
    built: {
      en: [
        POWER_BI.en,
        'Open orders crossed with stock reservations and import arrivals.',
        'The blocking cause classified per order.',
        'An action plan with owner, deadline and status, refreshed every 2 hours.',
      ],
      pt: [
        POWER_BI.pt,
        'Pedidos em aberto cruzados com reservas de estoque e chegadas de importação.',
        'Classificação da causa do bloqueio por pedido.',
        'Plano de ação com responsável, prazo e status, atualizado a cada 2 horas.',
      ],
    },
    result: {
      en: 'A month-end surprise becomes a gap you can still close, with a named owner for each blocked order.',
      pt: 'A surpresa do fechamento vira uma lacuna que ainda dá para fechar, com um dono para cada pedido travado.',
    },
  },
  {
    slug: 'available-stock-proposals',
    n: '15',
    group: 'bi',
    context: 'medical',
    platform: 'Power BI',
    stack: ['Power BI', 'DAX', 'SQL data warehouse'],
    proof: {
      value: { en: '1 answer for sales', pt: '1 resposta para vendas' },
      label: {
        en: 'available to sell, next to every open proposal.',
        pt: 'disponível para venda, ao lado de cada proposta aberta.',
      },
    },
    title: 'Available Stock & Proposals',
    tagline: {
      en: '“Can I promise this by Friday?” answered with stock and open proposals side by side.',
      pt: '“Posso prometer para sexta?” respondido com estoque e propostas abertas lado a lado.',
    },
    quote: {
      en: 'Can I promise this by Friday? Stock said yes. Three other proposals said the same.',
      pt: 'Posso prometer para sexta? O estoque dizia sim. Outras três propostas diziam o mesmo.',
    },
    problem: {
      en: [
        '“In stock” hid different numbers: physical, reserved, quoted in proposals and in transit.',
        'The same unit was quoted twice and expired proposals kept holding stock.',
        'Salespeople phoned the warehouse to confirm.',
      ],
      pt: [
        '“Em estoque” escondia números diferentes: físico, reservado, cotado em propostas e em trânsito.',
        'A mesma unidade era cotada duas vezes e propostas vencidas continuavam segurando estoque.',
        'O vendedor ligava para o armazém para confirmar.',
      ],
    },
    solution: {
      en: 'One number for the salesperson: available to sell. Stock and open proposals side by side, proposals close to expiring at the top and the minimum and maximum stock policy.',
      pt: 'Um número só para o vendedor: disponível para venda. Estoque e propostas abertas lado a lado, propostas perto de vencer no topo e a política de estoque mínimo e máximo.',
    },
    built: {
      en: [
        POWER_BI.en,
        'Physical minus reserved equals available, compared with what is quoted.',
        'A flag per product: OK, over-quoted, out of stock.',
        'CRM proposals with validity and value per salesperson, refreshed every 2 hours.',
      ],
      pt: [
        POWER_BI.pt,
        'Físico menos reservado igual a disponível, comparado com o cotado.',
        'Sinalização por produto: OK, cotado demais, sem estoque.',
        'Propostas do CRM com validade e valor por vendedor, atualizadas a cada 2 horas.',
      ],
    },
    result: {
      en: 'Sales checks availability on its own. When open proposals exceed what is available the panel warns, and the reservation still happens in the ERP.',
      pt: 'O vendedor consulta a disponibilidade sozinho. Quando as propostas abertas passam do disponível o painel avisa, e a reserva continua acontecendo no ERP.',
    },
  },
]

// ── Assets ───────────────────────────────────────────────────────────────────

type Shot = { src: string; width: number; height: number; source?: string }
type AssetEntry = { cover: Shot | null; images: Shot[] }
const manifest = assets as Record<string, AssetEntry>

/** "02-pipeline-runs.png" -> "Pipeline runs" */
function captionFromFile(source = ''): string {
  const base = source.replace(/\.[a-z]+$/i, '').replace(/^\d+-/, '').replace(/-/g, ' ')
  return base.charAt(0).toUpperCase() + base.slice(1)
}

export function getShots(project: Project, lang: 'en' | 'pt') {
  const entry = manifest[project.slug]
  if (!entry) return { cover: null, images: [] as (Shot & { caption: string })[] }
  return {
    cover: entry.cover,
    images: entry.images.map((img, i) => ({
      ...img,
      caption: project.captions?.[lang][i] ?? captionFromFile(img.source),
    })),
  }
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
