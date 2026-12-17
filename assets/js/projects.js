(()=>{
const projects=[
  {
    "name": "IMA Alagoas",
    "slug": "ima-denuncias",
    "img": "ima-visao.webp",
    "alt": "Plataformas web e aplicativos do Instituto do Meio Ambiente de Alagoas",
    "sector": "Meio ambiente",
    "problem": "Como facilitar o acesso de empresas e cidadãos aos serviços do Instituto do Meio Ambiente de Alagoas?",
    "result": "Desenvolvemos plataformas web e aplicativos para o IMA. Pelo Portal Ambiental, empresas conferem os dados e as taxas de cada requerimento. Também podem consultar boletos e acompanhar manifestos de transporte de resíduos pelo sistema MTR. No celular, o Nossa Praia mostra quais trechos estão próprios para banho. Com o Denuncie, qualquer pessoa pode marcar uma ocorrência no mapa e enviar uma denúncia anônima.",
    "title": "Serviços ambientais digitais em Alagoas.",
    "headline": "Tecnologia a serviço do meio ambiente.",
    "tags": ["app", "web"],
    "start": "#104839",
    "end": "#49976c",
    "logo": "ima-alagoas.png",
    "style": "overview",
    "wideScreens": true,
    "screenTitle": "Plataformas web",
    "mobileScreenTitle": "Aplicativos",
    "screenBackground": "linear-gradient(145deg,#e6f6ee,#c6e8d6)",
    "screens": [
      {"img":"ima-portal.webp","label":"Portal Ambiental","alt":"Entrada no Portal Ambiental com CPF e senha"},
      {"img":"ima-dados.webp","label":"Revisão de dados","alt":"Conferência do requerimento, das taxas e do estudo ambiental exigido"},
      {"img":"ima-mtr.webp","label":"Acesso ao MTR","alt":"Tela de acesso e cadastro no sistema MTR"},
      {"img":"ima-manifestos.webp","label":"MTRs emitidos","alt":"Lista de manifestos de transporte de resíduos e situação de cada documento"},
      {"img":"ima-boletos.webp","label":"Boletos","alt":"Consulta de boletos de licenciamento com filtros e opção de segunda via"},
      {"img":"ima-praia.webp","portrait":true,"label":"Nossa Praia","alt":"Abertura do aplicativo Nossa Praia"},
      {"img":"ima-balneabilidade.webp","portrait":true,"label":"Balneabilidade","alt":"Mapa das condições de banho com a data da última coleta"},
      {"img":"ima-denuncie.webp","portrait":true,"label":"Denuncie","alt":"Início do Denuncie com acesso ao mapa e às denúncias anteriores"},
      {"img":"ima-mapa.webp","portrait":true,"label":"Mapa de denúncias","alt":"Seleção do local de uma ocorrência em Maceió para envio de denúncia"}
    ],
    "light": false
  },
  {
    "name": "RE/MAX Brasil",
    "slug": "remax",
    "img": "remax-extratos.webp",
    "alt": "Extratos do Max Center com saldo, entradas e saídas da conta de royalties",
    "screenTitle": "Por dentro do Max Center",
    "screens": [
      {"img":"remax-login.webp","label":"Login","alt":"Tela de acesso ao Max Center Brasil com e-mail e senha"},
      {"img":"remax-hub.webp","label":"Hub de serviços","alt":"Painel de serviços da rede com atalhos para as ferramentas favoritas"},
      {"img":"remax-extratos.webp","label":"Extratos","alt":"Movimentações por dia, com filtros de período e categoria e opção de exportar o extrato"}
    ],
    "sector": "Mercado imobiliário",
    "problem": "Como reunir os serviços da RE/MAX em um só lugar e facilitar o acompanhamento dos royalties pelas franquias?",
    "result": "Com um único login no Max Center, as franquias acessam os serviços da rede e marcam seus favoritos. Na área financeira, podem consultar o saldo de royalties, filtrar lançamentos por período e categoria e exportar extratos.",
    "title": "Serviços e finanças das franquias em um só lugar.",
    "headline": "Um só acesso aos serviços da rede RE/MAX.",
    "tags": [
      "web"
    ],
    "start": "#052658",
    "end": "#156bc2",
    "logo": "remax.svg",
    "style": "case-notebook",
    "light": false
  },
  {
    "name": "Detran Alagoas",
    "slug": "detran-al",
    "img": "detran-visao.webp",
    "alt": "Visão geral das quatro telas do aplicativo +Detran.AL",
    "screens": [
      {"img":"detran-01.webp","label":"Início","alt":"Veículos cadastrados, débitos e atalhos para consultas"},
      {"img":"detran-02.webp","label":"Veículo","alt":"Dados do veículo e acesso ao licenciamento e às multas"},
      {"img":"detran-03.webp","label":"CNH","alt":"Pontuação, categoria e validade da habilitação"},
      {"img":"detran-04.webp","label":"Multas","alt":"Seleção de infrações e valor total para pagamento"}
    ],
    "sector": "Serviços públicos",
    "problem": "Como levar os serviços de trânsito para o celular do motorista?",
    "result": "Desenvolvemos o +Detran.AL para Android e iOS. No app, o motorista consulta o licenciamento do veículo, confere os pontos e a validade da CNH e seleciona as multas que deseja pagar.",
    "title": "CNH, multas e licenciamento no celular.",
    "headline": "Serviços públicos na palma da mão.",
    "tags": [
      "app"
    ],
    "start": "#073580",
    "end": "#269de3",
    "logo": "",
    "style": "overview",
    "light": false
  },
  {
    "name": "Banco Votorantim",
    "slug": "banco-votorantim",
    "img": "bv-visao.webp",
    "alt": "Cinco telas do BV Cartões, do login ao pagamento da fatura",
    "sector": "Serviços financeiros",
    "problem": "Como ajudar quem tem mais de um cartão a conferir os gastos e pagar a fatura de cada um?",
    "result": "No BV Cartões, o cliente escolhe o cartão e vê quanto do limite já usou e quanto ainda está disponível. Pode conferir as compras por mês e, quando a fatura fecha, consultar o valor total, o pagamento mínimo e as opções de parcelamento. Para pagar, pode copiar a linha digitável ou enviá-la por e-mail.",
    "title": "Limites e faturas do cartão pelo celular.",
    "headline": "A gestão do cartão pelo celular.",
    "tags": [
      "app"
    ],
    "start": "#225c92",
    "end": "#735689",
    "logo": "bv.svg",
    "style": "overview",
    "screenBackground": "linear-gradient(145deg,#e4f2ff,#ddd6f1)",
    "screens": [
      { "img": "bv-01.webp", "label": "Login", "alt": "Acesso ao BV Cartões com usuário e senha e opção de primeiro acesso" },
      { "img": "bv-02.webp", "label": "Cartões", "alt": "Seleção entre os cartões Mastercard e Visa do Banco Votorantim" },
      { "img": "bv-03.webp", "label": "Início", "alt": "Gráfico do limite utilizado e disponível e resumo da próxima fatura" },
      { "img": "bv-04.webp", "label": "Fatura", "alt": "Total parcial da próxima fatura e lista de compras do mês" },
      { "img": "bv-05.webp", "label": "Pagamento", "alt": "Fatura fechada com pagamento mínimo, opções de parcelamento e botão para copiar a linha digitável" }
    ],
    "light": false
  },
  {
    "name": "GOL",
    "img": "gol.webp",
    "alt": "Páginas da GOL em navegador e notebook",
    "screenTitle": "Por dentro do site da GOL",
    "screenBackground": "linear-gradient(145deg,#fff1e6,#ffd4ae)",
    "wideScreens": true,
    "screens": [
      {"img":"gol-voo.svg","label":"Detalhes do voo","alt":"Mapa e informações do voo entre Congonhas e Santos Dumont"},
      {"img":"gol-menu.svg","label":"Menu GOL","alt":"Apresentação do cardápio de bordo da GOL"},
      {"img":"gol-02.webp","label":"Voos e tarifas","alt":"Comparação de datas, preços e benefícios das tarifas"},
      {"img":"gol-10.webp","label":"Complete sua viagem","alt":"Opções para incluir bagagem e refeição na viagem"},
      {"img":"gol-03.webp","label":"Refeição a bordo","alt":"Seleção de refeições e bebidas por passageiro"},
      {"img":"gol-18.webp","label":"Cancelamento","alt":"Confirmação de cancelamento na área Minhas reservas"}
    ],
    "sector": "Aviação",
    "problem": "Como conectar a descoberta de uma oferta à compra de uma passagem?",
    "result": "Desenhamos as páginas de campanha e as telas do fluxo de compra de passagens.",
    "title": "Da oferta à compra da passagem.",
    "headline": "Uma nova experiência para comprar passagens.",
    "tags": [
      "design"
    ],
    "start": "#ff6200",
    "end": "#ffa357",
    "logo": "gol.svg",
    "style": "",
    "light": true
  },
  {
    "name": "Vivara",
    "slug": "vivara",
    "img": "vivara-visao.webp",
    "alt": "App da Vivara com a página inicial, a coleção Life, o produto e o carrinho",
    "screenTitle": "Por dentro do app da Vivara",
    "screenBackground": "linear-gradient(145deg,#fff4eb,#eed4c3)",
    "screens": [
      {"img":"vivara-01.webp","label":"Início","alt":"Campanha My Stone e vitrine de joias da Vivara"},
      {"img":"vivara-02.webp","label":"Life Moments","alt":"Catálogo da linha Life com filtros, preços e opções de parcelamento"},
      {"img":"vivara-03.webp","label":"Produto","alt":"Fotos, preço e quantidade do pingente da coleção Life Pets"},
      {"img":"vivara-04.webp","label":"Carrinho","alt":"Revisão do endereço de cobrança e das peças no carrinho"},
      {"img":"vivara-05.webp","label":"Menu","alt":"Menu lateral com busca, pedidos, favoritos e localização de lojas"}
    ],
    "sector": "Varejo",
    "problem": "Como levar a experiência de compra da marca aos dois principais sistemas móveis?",
    "result": "Desenhamos o aplicativo da Vivara para iOS e Android. Na vitrine, os clientes exploram as coleções e filtram as joias. Antes de fechar o pedido, podem conferir as fotos, o parcelamento e os itens do carrinho.",
    "title": "Uma joalheria no iOS e no Android.",
    "headline": "A experiência da joalheria na palma da mão.",
    "tags": [
      "app",
      "design"
    ],
    "start": "#eed4c3",
    "end": "#fff4eb",
    "logo": "vivara.svg",
    "style": "overview",
    "light": true
  },
  {
    "name": "Hand Talk",
    "slug": "hand-talk",
    "img": "hand-talk-iphone.svg",
    "theme": "hand-talk",
    "alt": "Hugo sinaliza em Libras a frase “oi tudo bem?” na tela do tradutor da Hand Talk",
    "sector": "Acessibilidade",
    "problem": "Como mostrar, na tela do iPhone, os sinais em Libras que correspondem a uma frase em português?",
    "result": "Desenvolvemos uma nova versão do tradutor da Hand Talk para iPhone. Ao digitar “Oi, tudo bem?”, por exemplo, a pessoa vê o Hugo traduzir a saudação em Libras e pode acompanhar os movimentos das mãos e as expressões do avatar.",
    "title": "Tradução de português para Libras no iPhone.",
    "headline": "Do português para Libras no iPhone.",
    "tags": [
      "app"
    ],
    "start": "#f98a24",
    "end": "#ffcd82",
    "logo": "",
    "style": "iphone",
    "light": true
  },
  {
    "name": "Vivo",
    "slug": "vivo-vetty",
    "img": "vetty-visao.webp",
    "alt": "Visão geral do Vetty com as telas de login, Perto, PettMatch e Saúde do pet",
    "screenTitle": "Por dentro do Vetty",
    "screenBackground": "linear-gradient(145deg,#f1eafa,#dfd0ec)",
    "screens": [
      {"img":"vetty-01.webp","label":"Login","alt":"Acesso ao Vetty por e-mail, Facebook ou Google"},
      {"img":"vetty-02.webp","label":"Perto","alt":"Publicações de tutores próximos com fotos, curtidas e comentários"},
      {"img":"vetty-03.webp","label":"PettMatch","alt":"Seleção do pet para encontrar um par no PettMatch"},
      {"img":"vetty-04.webp","label":"Saúde do pet","alt":"Perfil do Milky com peso, vacinas, medicamentos e consultas"}
    ],
    "sector": "Comunidades",
    "problem": "Como aproximar tutores da mesma região e ajudá-los a acompanhar a saúde dos seus pets?",
    "result": "No Vetty, os tutores compartilham fotos, acompanham publicações de quem está por perto e encontram pares para seus animais no PettMatch. O perfil de cada pet reúne registros de peso, vacinas, consultas e lembretes de medicação.",
    "title": "Vetty, uma rede social para tutores de pets.",
    "headline": "Vetty conecta quem cuida de pets.",
    "tags": [
      "app"
    ],
    "start": "#45027d",
    "end": "#9839c5",
    "logo": "vivo.svg",
    "style": "overview",
    "light": false
  },
  {
    "name": "LIDE",
    "slug": "lide",
    "img": "lide-visao.webp",
    "alt": "Cinco telas do aplicativo do LIDE, do login ao perfil da palestrante",
    "sector": "Eventos",
    "problem": "Como ajudar os participantes a escolher os encontros do LIDE e fazer perguntas aos palestrantes?",
    "result": "Desenvolvemos um aplicativo e um sistema web para o LIDE. No app, os participantes consultam a agenda, salvam eventos nos favoritos e conferem quem vai participar de cada encontro. Durante as palestras, podem enviar perguntas pelo perfil de quem está falando e conversar pelo chat.",
    "title": "A agenda do LIDE e o contato com os palestrantes.",
    "headline": "Os encontros do LIDE no celular.",
    "tags": ["app"],
    "start": "#970019",
    "end": "#ee3442",
    "logo": "",
    "style": "overview",
    "screenBackground": "linear-gradient(145deg,#fff1f1,#f5cdd0)",
    "screens": [
      {"img":"lide-01.webp","label":"Login","alt":"Acesso ao LIDE com e-mail, senha e opção de recuperar a senha"},
      {"img":"lide-02.webp","label":"Destaques","alt":"Tela inicial com data e cidade do encontro em destaque"},
      {"img":"lide-03.webp","label":"Eventos","alt":"Agenda por data com número de participantes confirmados e acesso aos favoritos"},
      {"img":"lide-04.webp","label":"Evento","alt":"Detalhes do encontro com local, palestrantes, participantes e patrocinadores"},
      {"img":"lide-05.webp","label":"Palestrante","alt":"Perfil da palestrante com tema da apresentação e botão para enviar uma pergunta"}
    ],
    "light": false
  },
  {
    "name": "run2biz",
    "slug": "run2biz",
    "img": "run2biz-visao.webp",
    "alt": "Lista de chamados, detalhes do atendimento e mapa de agentes da run2biz",
    "sector": "Gestão de TI",
    "problem": "Como acompanhar os chamados de TI e localizar agentes disponíveis longe do computador?",
    "result": "No aplicativo para iOS e Android, a equipe de TI consulta a prioridade e o prazo de cada chamado. Ao abrir uma solicitação, vê a descrição, o responsável e o endereço do atendimento. O mapa mostra os agentes disponíveis e a distância de cada um até o local.",
    "title": "Atendimento de chamados de TI pelo celular.",
    "headline": "Gestão de chamados onde o trabalho acontece.",
    "tags": ["app"],
    "start": "#073063",
    "end": "#407cca",
    "logo": "run2biz.png",
    "style": "overview",
    "screens": [
      {"img":"run2biz-01.webp","label":"Chamados","alt":"Lista de chamados com busca, filtros, prioridades e prazos"},
      {"img":"run2biz-02.webp","label":"Detalhes do chamado","alt":"Solicitação em andamento com prazo, responsável, descrição e local do atendimento"},
      {"img":"run2biz-03.webp","label":"Agentes","alt":"Mapa e lista de agentes disponíveis com distâncias em quilômetros"}
    ],
    "light": false
  },
  {
    "name": "XP Investimentos",
    "slug": "xp-investimentos",
    "img": "xp-visao.webp",
    "alt": "Site da XP para agentes autônomos no notebook e no celular",
    "screenTitle": "Por dentro do site da XP",
    "screenBackground": "#000000",
    "screens": [
      {"img":"xp-01.webp","label":"Agentes autônomos","alt":"Página inicial com simulador de patrimônio por tipo de investimento"},
      {"img":"xp-04.webp","label":"Por que a XP?","alt":"Serviços, ferramentas e suporte oferecidos aos assessores"},
      {"img":"xp-07.webp","label":"Carreiras","alt":"Oportunidades para trabalhar ou empreender com a XP"},
      {"img":"xp-06.webp","label":"Contato","alt":"Formulário de contato com a equipe da XP"},
      {"img":"xp-09.webp","label":"Início no celular","portrait":true,"alt":"Página inicial no celular com formulário de interesse"}
    ],
    "sector": "Mercado financeiro",
    "problem": "Como apresentar a carreira de agente autônomo e facilitar o primeiro contato com a equipe da XP?",
    "result": "Desenhamos um site responsivo que apresenta as oportunidades de carreira e o suporte que a XP oferece aos assessores. No celular, o formulário de interesse aparece logo na página inicial.",
    "title": "A carreira de agente autônomo na XP.",
    "headline": "Conheça a carreira de agente autônomo na XP.",
    "tags": ["design","web"],
    "start": "#000000",
    "end": "#000000",
    "logo": "xp.svg",
    "style": "case-notebook",
    "light": false
  },
  {
    "name": "Valeu",
    "slug": "valeu",
    "img": "valeu-painel.svg",
    "alt": "Cinco telas do Valeu com a lista de eventos no centro",
    "sector": "Esportes",
    "problem": "Como mostrar a dois torcedores o que cada um apostou e o que acontece se a partida terminar empatada?",
    "result": "No Valeu, os torcedores escolhem uma partida e fazem previsões sobre o vencedor ou o número de gols. A tela da aposta mostra os dois palpites lado a lado, os valores e as regras para cada resultado. Na carteira, cada participante pode consultar o saldo e filtrar as movimentações por data, entrada ou saída.",
    "title": "Apostas de futebol entre torcedores.",
    "headline": "Os palpites de cada torcedor, lado a lado.",
    "tags": ["app"],
    "start": "#101e65",
    "end": "#1879bf",
    "logo": "",
    "style": "overview",
    "light": false,
    "screenBackground": "linear-gradient(145deg,#e6f7fc,#bdd5fb)",
    "screens": [
      {"img":"valeu-01.webp","label":"Abertura","alt":"Marca Valeu sobre fundo azul durante o carregamento"},
      {"img":"valeu-02.webp","label":"Boas-vindas","alt":"Apresentação do aplicativo com torcedores acompanhando um jogo"},
      {"img":"valeu-03.webp","label":"Login","alt":"Acesso por e-mail e senha, Facebook ou Google"},
      {"img":"valeu-04.webp","label":"Eventos","alt":"Competições e partidas previstas ou em andamento"},
      {"img":"valeu-05.webp","label":"Aposta","alt":"Palpites para Flamengo e Vasco com valores e critérios de vitória e empate"},
      {"img":"valeu-06.webp","label":"Nova aposta","alt":"Escolha entre vencedor da partida, número de gols ou gols dos dois times"},
      {"img":"valeu-07.webp","label":"Minhas apostas","alt":"Resumo de uma aposta ativa e filtros por situação"},
      {"img":"valeu-08.webp","label":"Carteira","alt":"Saldo, opções de saque e depósito e extrato mensal"}
    ]
  },
  {
    "name": "Ecopar Engenharia",
    "slug": "ecopar-engenharia",
    "img": "ecopar-visao.webp",
    "alt": "Portal da Ecopar Digital entre as telas de solicitações e obras",
    "sector": "Construção civil",
    "title": "Ecopar Digital para a gestão de obras e equipes.",
    "problem": "Como saber quais obras precisam de reforço e quantas pessoas contratar para cada função?",
    "result": "Criamos a Ecopar Digital, um portal que reúne os sistemas da empresa. Na área de Engenharia, os gestores comparam a equipe prevista com a atual e consultam vagas, transferências e saídas por função. Ao aprovar um pedido de reforço, podem ajustar o número de vagas, o salário e a data de início. O histórico preserva o pedido original e os ajustes aprovados.",
    "tags": ["web"],
    "start": "#064332",
    "end": "#12a957",
    "logo": "",
    "style": "case-notebook",
    "light": false,
    "screenTitle": "Por dentro da Ecopar Digital",
    "screenBackground": "linear-gradient(145deg,#e9f8ef,#b5e4cd)",
    "screens": [
      {"img":"ecopar-01.webp","label":"Portal","alt":"Busca de sistemas e atalhos para as áreas de gestão, engenharia e pessoas"},
      {"img":"ecopar-02.webp","label":"Obras","alt":"Lista de obras com responsáveis, situação e comparação entre equipe atual e planejada"},
      {"img":"ecopar-03.webp","label":"Equipe por função","alt":"Detalhe da obra com vagas abertas, transferências, férias e desligamentos"},
      {"img":"ecopar-07.webp","label":"Aprovação de solicitação","alt":"Revisão das vagas, salários, condições de contratação e datas de início antes da aprovação"}
    ]
  },
  {
    "name": "Clinique Brasil",
    "slug": "clinique",
    "img": "clinique.svg",
    "alt": "Ficha ilustrativa no iPad com perfil de cliente, características da pele e histórico de compras na Clinique",
    "sector": "Varejo e beleza",
    "problem": "Como retomar o atendimento de uma cliente na loja sabendo quais produtos ela já comprou e quais são suas preferências?",
    "result": "Criamos um aplicativo para iPad integrado ao sistema da Clinique Brasil. Durante o atendimento, a equipe da loja pode consultar o histórico de compras e as preferências da cliente, conferir as características da pele e registrar a visita para a próxima consulta.",
    "title": "Atendimento personalizado nas lojas da Clinique.",
    "headline": "O histórico de cada cliente no iPad.",
    "tags": ["app"],
    "start": "#a0d5c2",
    "end": "#edf9f4",
    "logo": "clinique.svg",
    "style": "tablet",
    "light": true
  }
]
const featured=[4,5,1,6,7,10]
const specialties={app:'Aplicativos',web:'Plataformas web',design:'Design de produto'}
const get=s=>document.querySelector(s)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const order=[4,5,1,11,9,12,0,3,6,10,13,7,2,8].map(i=>projects[i])
const slug=p=>p.slug||p.img.replace('.webp','')
const description=p=>p.tags.map(t=>specialties[t]).join(' · ')
function projectURL(p,filter='all',view='grade'){
 const query=new URLSearchParams()
 if(p)query.set('projeto',slug(p))
 if(view==='lista')query.set('vista','lista')
 return 'projetos.html'+(query.size?'?'+query:'')+(filter==='all'?'':'#'+filter)
}
const art=p=>'assets/img/projetos/'+p.img
function brand(p){
 return p.logo?'<img class="project-logo" src="assets/img/clientes/'+p.logo+'" alt="'+p.name+'">':'<strong class="project-word">'+p.name+'</strong>'
}
function theme(el,p){
 if(p.theme)el.classList.add(p.theme)
 el.style.setProperty('--start',p.start)
 el.style.setProperty('--end',p.end)
 el.classList.toggle('light-art',p.light)
}
const stage=get('.feature-stage')
if(stage){
 const rail=get('.brand-rail')
 let current=0,origin
 const tabs=featured.map((id,i)=>{
   const p=projects[id],tab=document.createElement('button')
   tab.type='button'
   tab.setAttribute('aria-label',p.name)
   tab.innerHTML=brand(p)
   tab.onclick=()=>select(i)
   rail.append(tab)
   return tab
 })
 const slides=featured.map(id=>{
   const p=projects[id],slide=document.createElement('article')
   slide.className='feature '+p.style
   theme(slide,p)
   slide.innerHTML='<div class="feature-copy">'+brand(p)+'<h3>'+p.headline+'</h3><p>'+p.tags.map(t=>specialties[t]).join(' · ')+'</p><a class="feature-link" href="'+projectURL(p)+'">Conheça o projeto <span aria-hidden="true">↗</span></a></div><div class="feature-art"><img draggable="false" alt="'+p.alt+'" src="'+art(p)+'"></div>'
   stage.append(slide)
   return slide
 })
 function select(i){
   current=(i+featured.length)%featured.length
   tabs.forEach((tab,n)=>{
     tab.setAttribute('aria-pressed',n===current)
     slides[n].inert=n!==current
     slides[n].classList.toggle('chosen',n===current)
   })
   get('.counter').textContent=[current+1,featured.length].map(n=>String(n).padStart(2,'0')).join(' / ')
   stage.style.setProperty('--dx','0px');stage.style.setProperty('--dy','0px')
 }
 document.querySelectorAll('.case-arrows button').forEach((b,i)=>b.onclick=()=>select(current+(i?1:-1)))
 get('.spotlight').addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault()
   const fromSlide=stage.contains(e.target)
   select(current+(e.key==='ArrowRight'?1:-1))
   if(rail.contains(e.target))tabs[current].focus({preventScroll:true})
   else if(fromSlide)stage.focus({preventScroll:true})
 })
 stage.onpointerdown=e=>{
   if(e.target.closest('button,a')||!e.isPrimary)return
   origin={x:e.clientX,y:e.clientY}
   stage.setPointerCapture(e.pointerId)
 }
 stage.onpointerup=e=>{
   if(!origin)return
   const dx=e.clientX-origin.x,dy=e.clientY-origin.y
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)select(current+(dx<0?1:-1))
   origin=null
 }
 stage.onpointercancel=()=>{origin=null}
 stage.onpointermove=e=>{
   if(reduced.matches||e.pointerType!=='mouse')return
   const box=stage.getBoundingClientRect()
   stage.style.setProperty('--dx',((e.clientX-box.left)/box.width-.5)*22+'px')
   stage.style.setProperty('--dy',((e.clientY-box.top)/box.height-.5)*16+'px')
 }
 stage.onpointerleave=()=>{stage.style.setProperty('--dx','0px');stage.style.setProperty('--dy','0px')}
 select(0)
}
document.querySelectorAll('.wall [data-case]').forEach(button=>{
 button.onclick=()=>location.assign(projectURL(projects[Number(button.dataset.case)]))
})
const list=get('.case-list')
if(!list)return
const params=new URLSearchParams(location.search)
const selected=order.find(p=>slug(p)===params.get('projeto'))
let view=params.get('vista')==='lista'?'lista':'grade'
let filter=Object.keys(specialties).includes(location.hash.slice(1))?location.hash.slice(1):'all'
const matches=p=>filter==='all'||p.tags.includes(filter)
if(selected&&!matches(selected))filter='all'

function gallery(){
 const cards=order.map(p=>{
   const card=document.createElement('article')
   card.className='case-tile '+p.style
   theme(card,p)
   card.innerHTML=`<a><div class="tile-art"><img src="${art(p)}" alt="${p.alt}" loading="lazy"></div>
     <div class="caption"><h2>${p.name}</h2><p>${p.title}</p></div>
     <small>${description(p)}</small><span class="go" aria-hidden="true">↗</span></a>`
   list.append(card)
   return {card,p}
 })
 function render(){
   list.dataset.view=view
   for(const {card,p} of cards){
     card.hidden=!matches(p)
     card.querySelector('a').href=projectURL(p,filter,view)
   }
   document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter))
   document.querySelectorAll('button[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view))
   get('.case-count').textContent=order.filter(matches).length+' projetos'
 }
 document.querySelectorAll('[data-filter],button[data-view]').forEach(b=>b.onclick=()=>{
   filter=b.dataset.filter||filter
   view=b.dataset.view||view
   history.replaceState(null,'',projectURL(null,filter,view))
   render()
 })
 render()
}

function story(p){
 get('.catalog').hidden=true
 const page=get('.story')
 page.hidden=false
 const group=order.filter(matches)
 const index=group.indexOf(p)
 const next=group[(index+1)%group.length]
 const prev=group[(index+group.length-1)%group.length]
 document.title=p.name+' · Projetos · Roga Labs'
 get('.back-home').href=projectURL(null,filter,view)
 if(filter!=='all')get('.back-home').textContent='← '+specialties[filter]
 get('.story-position').textContent=(index+1)+' / '+group.length
 get('.prev-story').href=projectURL(prev,filter,view)
 get('.next-story').href=get('.next-feature').href=projectURL(next,filter,view)
 get('.next-feature strong').textContent=next.name
 get('#client-title').textContent=p.name+'  ·  '+p.sector
 get('.story h1').textContent=p.title
 get('.case-tags').textContent=description(p)
 const image=get('.detail-art')
 image.classList.add(p.style||'standard')
 theme(image,p)
 image.innerHTML=`<img src="${art(p)}" alt="${p.alt}"><span aria-hidden="true">+</span>`
 get('.story-body section:first-child p').textContent=p.problem
 get('.story-body section:last-child p').textContent=p.result
 const zoom=get('.project-zoom')
 theme(zoom,p)
 zoom.querySelector('img').src=art(p)
 zoom.querySelector('img').alt=p.alt
 image.onclick=()=>zoom.showModal()
 if(p.screens)installScreens(p,image,zoom)
 else zoom.onclick=()=>zoom.close()
}

function installScreens(p,cover,zoom){
 const wide=p.wideScreens||p.style==='case-notebook'
 let previous=get('.story-body')
 function addStrip(title,isWide){
   const section=document.createElement('section')
   section.className='app-screens'
   if(p.screenBackground)section.style.setProperty('--screen-background',p.screenBackground)
   section.classList.toggle('wide-screens',isWide)
   section.classList.toggle('split-gallery',!!p.mobileScreenTitle)
   section.innerHTML=`<h2>${title}<span>.</span></h2><div class="screen-strip"></div>`
   previous.after(section)
   previous=section
   return section.querySelector('.screen-strip')
 }
 const mainStrip=addStrip(p.screenTitle||'Por dentro do app',wide)
 const mobileStrip=p.mobileScreenTitle?addStrip(p.mobileScreenTitle,false):mainStrip
 const items=[...p.screens]
 if(!items.some(item=>item.img===p.img))items.unshift({...p,label:'Visão geral'})
 const coverIndex=items.findIndex(item=>item.img===p.img)
 zoom.classList.toggle('wide-viewer',wide)
 const large=zoom.querySelector('img')
 zoom.classList.add('screen-viewer')
 const controls=document.createElement('div')
 controls.className='screen-controls'
 controls.innerHTML='<button aria-label="Imagem anterior">←</button><span aria-live="polite"></span><button aria-label="Próxima imagem">→</button>'
 zoom.append(controls)
 let current=0
 function show(i){
   current=(i+items.length)%items.length
   const item=items[current]
   large.src=art(item)
   large.alt=item.alt
   zoom.classList.toggle('wide-viewer',wide&&!item.portrait)
   large.classList.toggle('individual',!!item.portrait||(!wide&&current!==coverIndex))
   controls.querySelector('span').textContent=item.label+' · '+(current+1)+' / '+items.length
   if(!zoom.open)zoom.showModal()
 }
 cover.onclick=()=>show(coverIndex)
 p.screens.forEach(item=>{
   const button=document.createElement('button')
   if(item.portrait)button.classList.add('portrait')
   button.setAttribute('aria-label','Ampliar tela de '+item.label)
   button.setAttribute('aria-haspopup','dialog')
   button.innerHTML=`<div><img src="${art(item)}" alt="${item.alt}" loading="lazy"></div><span>${item.label}</span><b aria-hidden="true">+</b>`
   button.onclick=()=>show(items.indexOf(item))
   const strip=item.portrait?mobileStrip:mainStrip
   strip.append(button)
 })
 controls.firstElementChild.onclick=()=>show(current-1)
 controls.lastElementChild.onclick=()=>show(current+1)
 zoom.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault()
     show(current+(e.key==='ArrowLeft'?-1:1))
   }
 }
 zoom.onclick=e=>{
   if(!controls.contains(e.target))zoom.close()
 }
}
if(selected)story(selected)
else gallery()
})()
