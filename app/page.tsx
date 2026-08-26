import Feedback from "./Feedback";

const portalUrl = "https://kixima.net";

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M5 15 15 5M7 5h8v8" /></svg>;
}

function CheckIcon() {
  return <svg aria-hidden="true" viewBox="0 0 18 18"><path d="m4 9 3.1 3L14 5.5" /></svg>;
}

function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`brand ${inverse ? "brand--inverse" : ""}`} href="#inicio" aria-label="KIXIMA.NET — início">
      <img src={inverse ? "/kixima-mark-reversed.png" : "/kixima-mark.png"} alt="" width="489" height="439" />
      <strong>KIXIMA<span>.NET</span></strong>
    </a>
  );
}

const navigation = [
  ["Plataforma", "#plataforma"],
  ["Demonstração", "#demonstracao"],
  ["Para empresas", "#solucoes"],
  ["Como funciona", "#como-funciona"],
  ["Diferenciais", "#diferenciais"],
  ["Sectores", "#sectores"],
  ["Avaliações", "#feedback"],
  ["Roadmap", "#roadmap"],
  ["Sobre", "#sobre"],
];

function Header() {
  return (
    <>
      <div className="utility-bar">
        <div><span>e-Marketplace B2B · Source-to-Pay</span><span>Nascido em Angola · preparado para África</span></div>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <a className="login-link" href={portalUrl}>Entrar</a>
            <a className="button button--primary button--compact" href="#contacto">Solicitar demonstração</a>
          </div>
          <details className="mobile-menu">
            <summary aria-label="Abrir menu"><span></span><span></span><span></span></summary>
            <nav aria-label="Navegação móvel">
              {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
              <a href={portalUrl}>Entrar no portal</a>
              <a className="mobile-cta" href="#contacto">Solicitar demonstração</a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}

function ProductInterface() {
  return (
    <div className="product-window" role="img" aria-label="Visão conceptual da plataforma KIXIMA com pesquisa, pedidos e fornecedores">
      <div className="product-topbar">
        <div><img src="/kixima-mark.png" alt="" width="489" height="439" /><b>KIXIMA</b></div>
        <span>Visão geral</span><span>Mercado</span><span>Fornecedores</span>
        <i></i>
      </div>
      <div className="product-body">
        <aside aria-hidden="true">
          <b>+</b><i></i><i></i><i></i><i></i>
        </aside>
        <div className="product-content">
          <div className="product-greeting"><div><small>BOM DIA</small><b>O que precisa comprar?</b></div><span>AO</span></div>
          <div className="product-search"><span>Pesquisar produtos, serviços ou fornecedores</span><b>Pesquisar</b></div>
          <div className="product-metrics">
            <article><span>CONFORMIDADE</span><b>AO</b><small><i></i> Fiscalidade nativa</small></article>
            <article><span>DUE DILIGENCE</span><b>01×</b><small><i></i> Rede transversal</small></article>
            <article><span>PAGAMENTO</span><b>07d</b><small><i></i> Mecanismo de garantia</small></article>
          </div>
          <div className="product-lower">
            <div className="order-card">
              <div><span>PEDIDO #KX-042</span><b>Equipamento industrial</b></div>
              <div className="order-flow"><span className="done">Pedido</span><i></i><span className="done">Aprovação</span><i></i><span>PO</span><i></i><span>Fatura</span></div>
              <small>Transação documentada de ponta a ponta</small>
            </div>
            <div className="supplier-card">
              <span>FORNECEDOR</span><i></i><b>Verificação completa</b><small>Documentação validada</small>
            </div>
          </div>
        </div>
      </div>
      <div className="product-diamond product-diamond--red" aria-hidden="true"></div>
      <div className="product-diamond product-diamond--gold" aria-hidden="true"></div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><i></i> A fonte dos seus negócios.</div>
          <h1>The state of the art — <em>do procurement à execução.</em></h1>
          <p>Catálogo, credenciamento, ordens de compra, faturação e pagamento numa plataforma que liga compradores a fornecedores qualificados e automatiza o ciclo transacional de ponta a ponta.</p>
          <p className="hero-promise">O Oil &amp; Gas na palma da sua mão — e o seu negócio à distância de um clique.</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#contacto">Solicitar demonstração <ArrowIcon /></a>
            <a className="button button--outline" href={portalUrl}>Registar empresa</a>
          </div>
          <ul className="trust-list">
            <li><CheckIcon /> Credenciamento único</li>
            <li><CheckIcon /> Conformidade fiscal angolana</li>
            <li><CheckIcon /> Garantia de pagamento</li>
          </ul>
        </div>
        <ProductInterface />
      </div>
    </section>
  );
}

const outcomes = [
  ["Menos administração", "Centralize catálogo, aprovações, fornecedores, documentos e estados da transação."],
  ["Mais acesso", "Amplie a procura empresarial e dê visibilidade a fornecedores preparados para entregar."],
  ["Risco estruturado", "Associe credenciamento, seguro, receção e reclamação ao percurso de cada compra."],
  ["Conformidade local", "Calcule IVA e retenção na fonte por linha, preservando o valor fiscal histórico."],
];

function Outcomes() {
  return (
    <section className="section outcomes" id="beneficios">
      <div className="section-shell">
        <div className="section-intro section-intro--wide">
          <span className="overline">RESULTADOS EMPRESARIAIS</span>
          <h2>Transfira o ónus administrativo. <em>Preserve o controlo.</em></h2>
          <p>A KIXIMA reduz a fragmentação entre mercado, fornecedores, documentos, fiscalidade e execução, mantendo cada decisão visível e rastreável.</p>
        </div>
        <div className="outcomes-grid">
          {outcomes.map(([title, copy], index) => (
            <article key={title}><span>0{index + 1}</span><i aria-hidden="true"></i><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}

const demoJourney = [
  "Login seguro",
  "Painel do comprador",
  "Catálogo",
  "Produto",
  "Cesta",
  "Checkout",
];

function DemoVideo() {
  return (
    <section className="section demo-section" id="demonstracao">
      <div className="section-shell">
        <div className="section-intro split-intro demo-head">
          <div><span className="overline overline--gold">DEMONSTRAÇÃO DA PLATAFORMA</span><h2>Veja a KIXIMA <em>em acção.</em></h2></div>
          <p>Uma jornada real pela experiência do comprador — do acesso seguro e pesquisa no catálogo à revisão da cesta e ao checkout.</p>
        </div>
        <div className="demo-stage">
          <div className="demo-frame">
            <video controls playsInline preload="metadata" poster="/kixima-login-checkout-poster.jpg" aria-label="Demonstração da plataforma KIXIMA, do login ao checkout">
              <source src="/kixima-login-checkout.mp4" type="video/mp4" />
              <track kind="captions" src="/kixima-login-checkout.vtt" srcLang="pt" label="Português" default />
              O seu navegador não suporta vídeo HTML5.
            </video>
          </div>
          <div className="demo-meta"><span><i></i> PERCURSO REAL · CONTA ANONIMIZADA</span><b>00:38</b></div>
        </div>
        <ol className="demo-journey" aria-label="Etapas apresentadas no vídeo">
          {demoJourney.map((step, index) => <li key={step}><span>0{index + 1}</span><b>{step}</b></li>)}
        </ol>
        <p className="demo-note">A demonstração termina no checkout. Nenhuma ordem de compra é emitida e nenhum pagamento é iniciado.</p>
      </div>
    </section>
  );
}

function HumanNetwork() {
  return (
    <section className="human-network" aria-label="A rede KIXIMA é feita por pessoas">
      <div className="human-photo"><img src="/kixima-human-network.webp" alt="Empresária fornecedora e comprador empresarial angolanos a analisar uma oportunidade de negócio" loading="lazy" /></div>
      <div className="human-copy"><span className="overline">NEGÓCIOS ENTRE PESSOAS</span><h2>Tecnologia que aproxima <em>capacidade e oportunidade.</em></h2><p>Por detrás de cada catálogo, ordem de compra e entrega estão empresas que querem crescer e profissionais que precisam de comprar com confiança. A KIXIMA existe para tornar essa relação mais simples, visível e segura.</p><div><strong>Compradores</strong><i></i><strong>Fornecedores</strong><i></i><strong>Parceiros</strong></div></div>
    </section>
  );
}

const solutionSuite = [
  { label: "E-MARKETPLACE", title: "Catálogo de produtos e serviços", copy: "Pesquise e publique itens classificados por UNSPSC sem exigir que o utilizador conheça códigos técnicos.", bullets: ["Seleção em cascata", "Stock e disponibilidade", "Preço e prazo de entrega"] },
  { label: "PROCURE-TO-PAY", title: "Transação e documentos", copy: "Automatize ordens de compra, aprovações, aceitação, faturação, receção e processamento do pagamento.", bullets: ["PO e fatura normalizados", "Call-off e fatura consolidada", "Histórico integral"] },
  { label: "SUPPLIER MANAGEMENT", title: "Credenciamento transversal", copy: "Qualifique a empresa uma vez e torne o registo reconhecível pelas empresas compradoras que operam na rede.", bullets: ["Due diligence prévia", "Cobertura de seguro", "Documentação centralizada"] },
  { label: "LOCAL COMPLIANCE", title: "Fiscalidade e garantia", copy: "Aplique a fiscalidade angolana por linha e associe mecanismos de proteção financeira e operacional à transação.", bullets: ["IVA e retenção", "Snapshot fiscal imutável", "Garantia de pagamento"] },
];

function Platform() {
  return (
    <section className="section platform" id="plataforma">
      <div className="section-shell">
        <div className="section-intro split-intro">
          <div><span className="overline">PLATAFORMA INTEGRADA</span><h2>Mais do que um catálogo. <em>Um ecossistema funcional.</em></h2></div>
          <p>Da publicação do item à conclusão financeira, a KIXIMA combina marketplace, procurement, conformidade fiscal e mecanismos de garantia numa única infraestrutura.</p>
        </div>
        <div className="suite-grid">
          {solutionSuite.map((item, index) => (
            <article key={item.title}>
              <div className="suite-top"><span>{item.label}</span><i className={`tone-${index + 1}`}></i></div>
              <h3>{item.title}</h3><p>{item.copy}</p>
              <ul>{item.bullets.map(bullet => <li key={bullet}><CheckIcon /> {bullet}</li>)}</ul>
              <a href="#contacto">Explorar solução <ArrowIcon /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const sectors = [
  ["Oil & Gas", "O ponto de partida e a referência de exigência operacional."],
  ["Energia", "Equipamentos, serviços técnicos e suporte às operações."],
  ["Indústria", "Capacidade produtiva, manutenção e fornecimento especializado."],
  ["Mineração", "Bens, serviços e parceiros para operações extractivas."],
  ["Logística e aviação", "Mobilidade, carga, armazenagem e serviços aeroportuários."],
  ["Agricultura e outros", "Uma infraestrutura preparada para novos mercados."],
];

function Sectors() {
  return (
    <section className="section sectors" id="sectores">
      <div className="section-shell">
        <div className="section-intro split-intro"><div><span className="overline">UMA REDE MULTISSECTORIAL</span><h2>Nascida no Oil &amp; Gas. <em>Preparada para toda a economia.</em></h2></div><p>A mesma disciplina de credenciamento, conformidade e execução pode ligar empresas em diferentes cadeias de valor, sem tornar a marca dependente de um único sector.</p></div>
        <div className="sector-visuals">
          <figure><img src="/kixima-energy-mining.webp" alt="Profissionais africanos nos sectores de energia, Oil & Gas, indústria e mineração" loading="lazy" /><figcaption><span>OPERAÇÕES DE ALTA EXIGÊNCIA</span><b>Energia · Oil &amp; Gas · Indústria · Mineração</b></figcaption></figure>
          <figure><img src="/kixima-logistics-agri.webp" alt="Profissionais africanos nos sectores de logística, aviação, indústria e agricultura" loading="lazy" /><figcaption><span>CADEIAS DE VALOR EM CRESCIMENTO</span><b>Logística · Aviação · Agricultura · Bens e serviços</b></figcaption></figure>
        </div>
        <div className="sector-grid">{sectors.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>
  );
}

function TwoSides() {
  return (
    <section className="section two-sides" id="solucoes">
      <div className="section-shell">
        <div className="section-intro section-intro--wide section-intro--center">
          <span className="overline">UMA REDE. DOIS LADOS.</span>
          <h2>Criada para quem compra.<br />Construída para quem <em>fornece.</em></h2>
        </div>
        <div className="side-grid">
          <article className="side-card side-card--buyer">
            <div className="side-number">01</div><span>PARA COMPRADORES</span>
            <h3>Encontre capacidade.<br />Compre com confiança.</h3>
            <p>Amplie a sua base de fornecedores, automatize aprovações, aplique regras fiscais e acompanhe cada compromisso numa única plataforma.</p>
            <a className="button button--light" href="#contacto">Conhecer solução <ArrowIcon /></a>
          </article>
          <article className="side-card side-card--supplier">
            <div className="side-number">02</div><span>PARA FORNECEDORES</span>
            <h3>Ganhe visibilidade.<br />Aceda ao mercado.</h3>
            <p>Publique produtos e serviços, aceite ordens de compra, emita faturas automaticamente e receba com maior previsibilidade.</p>
            <a className="button button--dark" href={portalUrl}>Registar como fornecedor <ArrowIcon /></a>
          </article>
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["01", "Pesquisar", "O comprador encontra produtos e serviços no catálogo UNSPSC."],
  ["02", "Emitir PO", "A seleção é transformada numa ordem de compra documentada."],
  ["03", "Aprovar", "O administrador da empresa aprova ou rejeita a ordem."],
  ["04", "Aceitar", "O fornecedor confirma a ordem e assume a execução."],
  ["05", "Faturar", "A plataforma gera a fatura e discrimina os impostos por linha."],
  ["06", "Receber", "A empresa confirma a receção ou regista uma divergência."],
  ["07", "Pagar", "O financeiro processa o pagamento com histórico rastreável."],
];

function Process() {
  return (
    <section className="section process" id="como-funciona">
      <div className="section-shell">
        <div className="section-intro split-intro">
          <div><span className="overline">CICLO TRANSACIONAL</span><h2>Da pesquisa ao pagamento, <em>tudo ligado.</em></h2></div>
          <p>Sete etapas sequenciais, cinco perfis de utilizador e um registo documental completo para cada transação.</p>
        </div>
        <div className="process-grid process-grid--extended">
          {steps.map(([number, title, copy], index) => (
            <article key={number}><div><span>{number}</span><i className={index === steps.length - 1 ? "complete" : ""}></i></div><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
        <div className="persona-bar" aria-label="Perfis de utilizador da plataforma">
          <span>Comprador</span><i></i><span>Company Admin</span><i></i><span>Fornecedor</span><i></i><span>Financeiro</span><i></i><span>Administrador do Sistema</span>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="trust-section" id="confianca">
      <div className="trust-inner">
        <div className="trust-copy">
          <span className="overline overline--gold">CONFIANÇA KIXIMA</span>
          <h2>A confiança não é um selo.<br /><em>É a infraestrutura.</em></h2>
          <p>O nosso modelo combina verificação documental, cobertura de seguro, conformidade fiscal e rastreabilidade para reduzir risco sem retirar controlo à empresa compradora.</p>
          <a className="button button--gold" href="#contacto">Conhecer os critérios <ArrowIcon /></a>
        </div>
        <div className="verification-panel">
          <div className="verification-head"><div><img src="/kixima-mark-reversed.png" alt="" width="489" height="439" /><span><b>FORNECEDOR VERIFICADO</b><small>PERFIL EMPRESARIAL</small></span></div><strong><i></i> ACTIVO</strong></div>
          <div className="verification-body">
            {["Documentação verificada", "Cobertura de seguro validada", "Fiscalidade por linha", "Histórico transacional auditável"].map((item, index) => <div key={item}><span>0{index + 1}</span><CheckIcon /><b>{item}</b></div>)}
          </div>
          <div className="verification-foot"><span>VISÃO DO FORNECEDOR</span><b>360°</b></div>
        </div>
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="metrics-section" aria-label="Princípios operacionais KIXIMA">
      <div className="metrics-inner">
        <article><strong>01×</strong><div><b>Due diligence</b><p>Reconhecimento transversal entre compradores.</p></div></article>
        <article><strong>0</strong><div><b>Subscrição obrigatória</b><p>O modelo assenta na transação realizada.</p></div></article>
        <article><strong>360°</strong><div><b>Rastreabilidade</b><p>Documentos e estados de ponta a ponta.</p></div></article>
      </div>
    </section>
  );
}

const differentiators = [
  {
    label: "CONFORMIDADE LOCAL",
    title: "Motor fiscal angolano nativo",
    copy: "IVA e retenção na fonte são calculados por linha da transação, com preservação imutável do enquadramento aplicado no momento da emissão da ordem de compra.",
  },
  {
    label: "GARANTIA TRANSACIONAL",
    title: "Proteção para os dois lados",
    copy: "O mecanismo de seguro apoia a previsibilidade de pagamento ao fornecedor e o tratamento de atrasos ou desconformidades de qualidade na execução.",
  },
  {
    label: "REDE PARTILHADA",
    title: "Uma qualificação, vários compradores",
    copy: "O credenciamento centralizado reduz a repetição da due diligence e facilita o acesso da empresa fornecedora às oportunidades disponíveis na rede.",
  },
];

function Differentiators() {
  return (
    <section className="section differentiators" id="diferenciais">
      <div className="section-shell">
        <div className="section-intro split-intro">
          <div><span className="overline">O QUE TORNA A KIXIMA DISTINTA</span><h2>Um conceito global. <em>Uma solução local.</em></h2></div>
          <p>A diferença não está apenas na interface. Está na combinação de mercado electrónico, regras locais, credenciamento partilhado e mecanismos de garantia.</p>
        </div>
        <div className="differentiator-grid">
          {differentiators.map((item, index) => (
            <article key={item.title}><div><span>0{index + 1}</span><i></i></div><small>{item.label}</small><h3>{item.title}</h3><p>{item.copy}</p></article>
          ))}
        </div>
        <p className="risk-note"><b>Nota:</b> os mecanismos de proteção operam dentro dos limites contratuais e da cobertura de seguro aplicável a cada relação, não representando uma assunção ilimitada de responsabilidade por incumprimentos de terceiros.</p>
      </div>
    </section>
  );
}

const roadmapItems = [
  {
    label: "CATEGORY MANAGEMENT",
    title: "Categorias como unidades de gestão",
    copy: "Visibilidade consolidada sobre catálogo, fornecedores credenciados e contratos-quadro associados a cada categoria de compra.",
  },
  {
    label: "UNSPSC → CENTRO DE CUSTO",
    title: "Classificação ligada à contabilidade",
    copy: "Mapeamento configurável entre códigos UNSPSC e centros de custo para atribuição automática e relatórios de gasto por empresa.",
  },
  {
    label: "SOURCE-TO-LEDGER",
    title: "Integração com ERP do cliente",
    copy: "Sincronização de centro de custo e plano de contas, com conectores previstos para SAP S/4HANA e Primavera e geração do lançamento contabilístico após o pagamento.",
  },
];

function Roadmap() {
  return (
    <section className="section roadmap" id="roadmap">
      <div className="section-shell">
        <div className="roadmap-head">
          <div className="section-intro"><span className="overline">ROTEIRO PÓS-LANÇAMENTO</span><h2>Do e-market ao <em>source-to-ledger.</em></h2></div>
          <div className="roadmap-status"><i></i><div><b>PLANEADO</b><span>Ainda não disponível em produção</span></div></div>
        </div>
        <div className="roadmap-grid">
          {roadmapItems.map((item, index) => (
            <article key={item.title}><span>FASE 0{index + 1}</span><small>{item.label}</small><h3>{item.title}</h3><p>{item.copy}</p><div><i></i> Pós-lançamento comercial</div></article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="section story" id="sobre">
      <div className="story-layout">
        <div className="story-graphic" aria-hidden="true"><div className="story-grid"></div><i></i><i></i><i></i><div><b>KIXIMA</b><span>significa fonte</span></div></div>
        <div className="story-copy">
          <span className="overline">A NOSSA ORIGEM</span>
          <h2>Uma inquietação transformada em <em>infraestrutura.</em></h2>
          <p>A KIXIMA nasceu de uma pergunta simples: por que razão uma pequena empresa do Cazenga, capaz de fornecer com qualidade, não consegue aceder às oportunidades das grandes operações?</p>
          <p>Começámos pelo Oil &amp; Gas, onde os requisitos são exigentes. Construímos uma plataforma para levar fornecedores qualificados até aos compradores e dar às empresas locais a visibilidade e a confiança necessárias para competir.</p>
          <a className="text-link" href="#contacto">Conheça o nosso impacto <ArrowIcon /></a>
        </div>
      </div>
    </section>
  );
}

const resources = [
  ["GUIA", "Preparar a sua empresa para fornecer", "Credenciamento, documentação e apresentação da capacidade."],
  ["VISÃO", "Procurement africano com alcance global", "Como ligar conteúdo local, tecnologia e parceiros estratégicos."],
  ["HISTÓRIA", "Por que criámos a KIXIMA", "A inquietação que acompanhou mais de 20 anos de experiência."],
];

function Resources() {
  return (
    <section className="section resources" id="recursos">
      <div className="section-shell">
        <div className="section-intro split-intro">
          <div><span className="overline">RECURSOS EM DESTAQUE</span><h2>Conhecimento para decidir <em>melhor.</em></h2></div>
          <p>Conteúdo prático para compradores, fornecedores e parceiros que querem criar relações comerciais mais fortes.</p>
        </div>
        <div className="resource-cards">
          {resources.map(([label, title, copy], index) => <a href={index === 2 ? "#sobre" : "#contacto"} key={title}><span>{label}</span><h3>{title}</h3><p>{copy}</p><small>Ler mais <ArrowIcon /></small></a>)}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["O que é a KIXIMA.NET?", "É um e-marketplace B2B que liga compradores a fornecedores e automatiza o ciclo de aprovisionamento, desde o catálogo e a ordem de compra até à fatura, receção e pagamento."],
  ["A KIXIMA serve apenas o sector de Oil & Gas?", "Não. O Oil & Gas é o ponto de partida e a referência de exigência, mas a infraestrutura foi concebida para crescer para energia, indústria, logística, mineração, aviação e outros sectores."],
  ["Como funciona o credenciamento único?", "A empresa submete dados, documentos e evidência da cobertura de seguro para due diligence. Uma vez validado, o registo é reconhecido transversalmente pelas empresas compradoras que operam na plataforma."],
  ["A utilização exige uma subscrição obrigatória?", "Não. O modelo descrito para a KIXIMA não exige uma subscrição obrigatória de acesso; a receita está associada à transação efectivamente realizada."],
  ["Como é tratada a fiscalidade angolana?", "A plataforma calcula IVA e retenção na fonte por linha da transação e preserva o valor fiscal histórico aplicado no momento da emissão da ordem de compra."],
  ["Category Management e integração ERP já estão disponíveis?", "Ainda não. Estas capacidades fazem parte do roteiro pós-lançamento. Incluem mapeamento UNSPSC-centro de custo e integração source-to-ledger prevista para sistemas como SAP S/4HANA e Primavera."],
];

function FAQ() {
  return (
    <section className="section faq">
      <div className="section-shell faq-layout">
        <div className="section-intro"><span className="overline">PERGUNTAS FREQUENTES</span><h2>O essencial sobre a <em>KIXIMA.</em></h2></div>
        <div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final-cta" id="contacto">
      <div className="final-pattern" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div><span>A FONTE DOS SEUS NEGÓCIOS.</span><h2>Transforme a forma como a sua empresa <em>compra e vende.</em></h2></div>
      <div className="final-actions"><a className="button button--light" href={portalUrl}>Registar empresa <ArrowIcon /></a><a className="button button--ghost-light" href="mailto:geral@kixima.net">Solicitar demonstração</a></div>
    </section>
  );
}

const footerColumns = [
  { title: "KIXIMA", links: [["Sobre nós", "#sobre"], ["A nossa origem", "#sobre"], ["Carreiras", "mailto:geral@kixima.net"], ["Recursos", "#recursos"]] },
  { title: "SOLUÇÕES", links: [["Marketplace", "#plataforma"], ["Procure-to-pay", "#plataforma"], ["Para compradores", "#solucoes"], ["Para fornecedores", "#solucoes"]] },
  { title: "CONFIANÇA", links: [["Credenciamento", "#confianca"], ["Fiscalidade", "#diferenciais"], ["Garantias", "#diferenciais"], ["Roadmap", "#roadmap"]] },
  { title: "SUPORTE", links: [["Entrar na conta", portalUrl], ["Centro de ajuda", "mailto:suporte@kixima.net"], ["Contactos", "mailto:geral@kixima.net"], ["Termos de utilização", "#inicio"]] },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Logo inverse /><p>A fonte dos seus negócios. Um e-market B2B nascido em Angola.</p><span>Luanda · Angola</span></div>
        <div className="footer-columns">{footerColumns.map(column => <div key={column.title}><b>{column.title}</b>{column.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>)}</div>
      </div>
      <div className="footer-bottom"><span>© 2026 KIXIMA.NET. Todos os direitos reservados.</span><div><i></i><span>CAPACIDADE</span><i></i><span>CONFIANÇA</span><i></i><span>OPORTUNIDADE</span></div></div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Saltar para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Outcomes />
        <DemoVideo />
        <HumanNetwork />
        <Platform />
        <Sectors />
        <TwoSides />
        <Process />
        <Trust />
        <Metrics />
        <Differentiators />
        <Roadmap />
        <Story />
        <Feedback />
        <Resources />
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
