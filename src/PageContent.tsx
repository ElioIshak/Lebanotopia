import { useState, type ReactNode } from "react";

type PanelProps = {
  path: string;
  state: any;
  setState: (key: any, value: any) => void;
  navigate: (path: string) => void;
};

function ContentSection({ label, title, children }: { label?: string; title: string; children: ReactNode }) {
  return (
    <section className="content-section">
      {label && <span>{label}</span>}
      <h3>{title}</h3>
      <div>{children}</div>
    </section>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow"><i>✳</i>{children}</span>;
}

const foundingPrinciples = [
  ["Equality", "Every person has equal dignity, rights, and protection under the law. No family name, religion, region, or financial status makes someone more deserving than another."],
  ["Education", "Learning is a right, not a privilege. Every person should have access to quality education and opportunities to develop their abilities."],
  ["Meritocracy", "Qualifications, competence, integrity, and experience determine who is suitable for a responsibility. Connections and inherited influence do not."],
  ["Collective Responsibility", "Citizens and institutions share responsibility for public resources, common welfare, and the future of the country."],
  ["Sustainability", "Lebanon's land, water, forests, coastline, and biodiversity are protected for present and future generations."],
];

const regionalContent = [
  {
    name: "North Lebanon",
    place: "NORTH LEBANON",
    summary: "Agriculture · Heritage · Tourism",
    body: "North Lebanon develops its agricultural production, olive industry, food processing, coastal activities, cultural heritage, and tourism. Its towns and villages benefit from improved transportation, local businesses, sustainable agriculture, and investment in regional employment.",
  },
  {
    name: "Mount Lebanon",
    place: "MOUNT LEBANON",
    summary: "Forests · Mountains · Ecotourism",
    body: "Mount Lebanon protects its forests, mountain landscapes, villages, and cultural heritage. Sustainable tourism, environmental research, local businesses, and responsible development create opportunities without destroying the natural environment.",
  },
  {
    name: "Beirut",
    place: "BEIRUT",
    summary: "Research · Technology · Administration",
    body: "Beirut is a center for research, technology, innovation, higher education, entrepreneurship, and public administration. Universities, research institutions, technology companies, and international partnerships create opportunities for scientists, engineers, entrepreneurs, and professionals.",
  },
  {
    name: "Bekaa",
    place: "BEKAA",
    summary: "Agriculture · Food Production",
    body: "The Bekaa remains an important agricultural region. Modern farming, water management, food processing, agricultural research, and sustainable production support farmers and strengthen national food security.",
  },
  {
    name: "South Lebanon",
    place: "SOUTH LEBANON",
    summary: "Agriculture · Heritage · Coastal Development",
    body: "South Lebanon develops agriculture, local industries, heritage tourism, fishing, and sustainable coastal activities. Investment in infrastructure and local employment allows communities to develop without losing their regional identity.",
  },
];

const constitutionArticles = [
  ["EQUAL CITIZENSHIP", "All citizens possess equal dignity and equal protection under the law, regardless of religion, gender, region, family background, financial status, or political opinion."],
  ["FREEDOM OF BELIEF", "Every person has the freedom to practice a religion, change their beliefs, express them, or have no religious affiliation. No religious identity determines a person's political rights or eligibility for public service."],
  ["NO INHERITED POWER", "Political office and public positions are not inherited. Family connections do not create entitlement to political authority or public employment."],
  ["TRANSPARENT PUBLIC APPOINTMENTS", "Public positions must have published qualifications, transparent selection procedures, relevant assessments, and independent oversight."],
  ["INDEPENDENT JUSTICE", "The judiciary must operate independently of political interference. Every citizen and public official is subject to the law."],
  ["ACCOUNTABILITY", "Public officials must disclose relevant conflicts of interest and remain accountable for their decisions, use of public resources, and performance."],
  ["EQUAL ACCESS TO PUBLIC SERVICES", "Education, healthcare, electricity, water, transportation, and other essential public services must be accessible without political or sectarian favoritism."],
  ["EDUCATION AND EMPLOYMENT", "Every citizen has the right to equal educational opportunity and fair access to employment. Workers are entitled to safe conditions, fair compensation, and legal protection."],
  ["ENVIRONMENTAL PROTECTION", "Natural resources, forests, water, agricultural land, and marine environments are protected as a responsibility toward future generations."],
  ["PUBLIC PARTICIPATION", "Citizens have the right to vote, question public decisions, access public information, participate in consultations, and challenge institutional failures."],
];

const economicEngines = [
  ["AGRICULTURE AND FOOD PRODUCTION", "Modern agriculture, olive production, food processing, agricultural research, and sustainable farming strengthen food security and support rural communities."],
  ["TECHNOLOGY AND RESEARCH", "Technology companies, artificial intelligence, scientific research, engineering, and innovation create high-value professional opportunities."],
  ["MANUFACTURING AND INDUSTRY", "Sustainable manufacturing, local production, advanced materials, and industrial development reduce unnecessary dependence on imports and create skilled jobs."],
  ["RENEWABLE ENERGY", "Solar energy, energy storage, grid technology, and renewable-energy industries support energy independence and create new economic sectors."],
  ["TOURISM AND CREATIVE INDUSTRIES", "Cultural tourism, ecotourism, hospitality, food, design, music, literature, and creative businesses allow Lebanon to benefit from its cultural and natural identity."],
];

const environmentSections = [
  ["FORESTS AND BIODIVERSITY", "Cedar forests and native ecosystems are protected through conservation, reforestation, biodiversity monitoring, and fire prevention. Protected natural areas preserve habitats and allow ecosystems to recover."],
  ["WATER AND RIVERS", "Rivers, watersheds, and groundwater are monitored and protected. Wastewater treatment, pollution prevention, and responsible water management preserve water quality and availability."],
  ["SUSTAINABLE AGRICULTURE", "Agricultural development protects soil quality and reduces unnecessary water consumption. Farmers have access to sustainable techniques, research, and responsible land-management practices."],
  ["THE MEDITERRANEAN", "Coastal development respects marine ecosystems. Wastewater treatment, pollution controls, sustainable fishing, and marine protection keep beaches and coastal environments healthy."],
  ["RESPONSIBLE DEVELOPMENT", "Cities and towns include green spaces, sustainable construction, accessible public areas, and environmental planning. Development projects are assessed for their environmental impact. Violations can lead to enforcement, restoration, and legal consequences."],
];

const identitySections = [
  ["CUISINE AND HOSPITALITY", "Lebanese cuisine carries memories across families and generations. Mezze, regional dishes, local ingredients, family recipes, and shared tables remain part of everyday life. Hospitality continues to mean making room for guests, neighbors, and people who need help."],
  ["MUSIC, LITERATURE AND ART", "Lebanese music, poetry, literature, publishing, cinema, and creative work continue to develop. Tradition and innovation coexist. Culture is not frozen in the past; it evolves through the people who create it."],
  ["PLACES AND ARCHITECTURE", "Village stone houses, city balconies, mountain homes, courtyards, coastal streets, and historic buildings remain part of Lebanon's landscape. Heritage is protected while people have access to safe and sustainable modern homes."],
  ["RELIGION AND FREEDOM OF BELIEF", "People remain free to practice their religions, express their beliefs, change them, or have no religious affiliation. Religious diversity is respected without allowing religious affiliation to determine political power, public employment, or access to services."],
  ["REGIONAL IDENTITIES", "People from Beirut, Tripoli, Bcharre, the Bekaa, South Lebanon, and every other region retain their local identities. Being proud of one's region does not make someone less Lebanese or less deserving of equal rights."],
];

const philosophicalEntries = [
  {
    name: "HESIOD",
    source: "Works and Days",
    theme: "The Golden Age and harmony with nature.",
    explanation: "Hesiod describes the Golden Race as living in a mythic age of abundance and relative harmony, before later generations experience hardship and toil. The Golden Age represents an image of a life in which people enjoy material security and live in a closer relationship with nature. It is a mythic ideal, not a historical society that we can simply recreate.",
    interpretation: "We translate the aspiration for abundance into food security, fair access to essential resources, sustainable agriculture, and environmental protection. We do not attempt to return to a mythical past. We use science, technology, and responsible institutions to create better living conditions.",
  },
  {
    name: "OVID",
    source: "Metamorphoses",
    theme: "The Golden, Silver, and Bronze Ages.",
    explanation: "Ovid describes a progression from the Golden Age to the Silver Age and then the Bronze Age. The changing ages reflect a deterioration in human relationships with justice, work, conflict, and the earth. For this project, focus on the Golden, Silver, and Bronze Ages covered in our course.",
    interpretation: "We cannot assume that people will always act generously or responsibly. Institutions therefore need independent courts, public audits, transparent decisions, and environmental limits to address misconduct and prevent the deterioration of society.",
  },
  {
    name: "PLATO",
    source: "The Republic",
    theme: "Justice, education, and the organization of the ideal city.",
    explanation: "Plato investigates justice through the organization of the city and the education of its citizens. His model connects different responsibilities with different abilities and emphasizes the importance of preparing people for the roles they perform. However, Plato's ideal city contains a strong social hierarchy. LebanoTopia does not adopt that hierarchy as a modern political system.",
    interpretation: "Education, competence, and relevant qualifications help prepare people for different responsibilities. A doctor, engineer, teacher, technician, farmer, and public official contribute in different ways. Their professional responsibilities differ, but their human dignity and fundamental rights remain equal.",
  },
  {
    name: "AL-FARABI",
    source: "The Virtuous City",
    theme: "Cooperation and collective happiness.",
    explanation: "Al-Farabi describes the virtuous city as a community whose members cooperate toward a shared goal: achieving human happiness and well-being. The city functions through the contribution of different individuals and professions, rather than through isolated individuals pursuing only their own interests.",
    interpretation: "Lebanon cannot prosper if every institution, region, or individual works only for personal advantage. Education, healthcare, research, agriculture, public service, and economic activity must contribute to the common good. However, the country cannot depend on the assumption that one perfect ruler will guide everyone. It needs institutions that encourage cooperation and remain accountable.",
  },
  {
    name: "ATLANTIS",
    source: "Plato's account in Timaeus and Critias",
    theme: "Prosperity, power, pride, and corruption.",
    explanation: "The Atlantis narrative presents a powerful and prosperous society whose growing ambition and corruption contribute to its downfall. It raises questions about what happens when power, wealth, and success are no longer guided by justice and restraint.",
    interpretation: "Economic success and technological development do not automatically make a society virtuous. LebanoTopia therefore requires limits on political authority, transparent public spending, independent oversight, environmental responsibility, and institutions capable of confronting corruption.",
  },
  {
    name: "COCKAIGNE",
    source: "The medieval Land of Cockaigne tradition",
    theme: "Abundance, pleasure, and the humorous image of an ideal society.",
    explanation: "Cockaigne imagines a world of extraordinary abundance, where food and pleasures are easily available and ordinary hardship disappears. Its exaggerated abundance creates a humorous vision of a society in which people enjoy life without the usual burdens of labor and scarcity.",
    interpretation: "Cockaigne reminds us of the human desire for comfort, abundance, and freedom from unnecessary hardship. LebanoTopia shares the aspiration for a life in which people do not struggle to obtain basic necessities. However, a functioning society cannot rely on endless abundance without work or responsibility. We aim to reduce unnecessary hardship through fair institutions, productive work, and access to essential services.",
  },
];

const challengeEntries = [
  ["CORRUPTION", "A public official attempts to direct a contract toward a company connected to their family.", "Public resources are diverted from the public interest, and citizens lose trust in institutions.", "Transparent procurement, conflict-of-interest disclosures, independent audits, protected whistleblowers, and independent investigations."],
  ["INCOMPETENT LEADERSHIP", "A government leader makes decisions without the necessary knowledge or ignores evidence from qualified professionals.", "Public decisions can damage essential services, waste resources, and create long-term consequences.", "Published qualifications, professional advice, legislative oversight, transparent performance reviews, and lawful removal procedures."],
  ["WEALTH INEQUALITY", "Economic growth benefits some citizens far more than others.", "A wealthy country can still contain citizens who lack access to housing, education, healthcare, and opportunity.", "Fair taxation, social protection, equal access to essential services, worker protections, and regional investment."],
  ["POLITICAL DIVISION", "Citizens disagree about religion, ideology, public policy, and national priorities.", "Disagreement can become discrimination or prevent institutions from functioning.", "Equal citizenship, freedom of expression, democratic participation, independent courts, and fair political representation."],
  ["RESOURCE SCARCITY", "Water shortages, environmental damage, climate change, or unexpected disasters put pressure on shared resources.", "Even a well-organized society cannot create unlimited natural resources.", "Sustainable resource management, conservation, infrastructure maintenance, environmental research, and emergency planning."],
  ["AUTOMATION AND UNEMPLOYMENT", "New technology replaces certain jobs faster than workers can adapt.", "Technological progress can create wealth while leaving some people without stable employment.", "Lifelong learning, retraining, paid transition programs, worker protections, and support for new industries."],
];

export function PageContent({ path, state, setState, navigate }: PanelProps) {
  switch (path) {
    case "/":
      return <HomeContent />;
    case "/explore-lebanon":
      return <ExploreContent selected={state.region} onSelect={(value) => setState("region", value)} />;
    case "/constitution":
      return <ConstitutionContent article={state.article} setArticle={(value) => setState("article", value)} />;
    case "/government":
      return <GovernmentContent view={state.governmentView} setView={(value) => setState("governmentView", value)} />;
    case "/education":
      return <EducationContent />;
    case "/economy":
      return <EconomyContent sector={state.sector} setSector={(value) => setState("sector", value)} />;
    case "/employment":
      return <EmploymentContent />;
    case "/infrastructure":
      return <InfrastructureHealthcareContent />;
    case "/environment":
      return <EnvironmentContent />;
    case "/identity":
      return <IdentityContent />;
    case "/philosophy":
      return <PhilosophyContent />;
    case "/challenges":
      return <ChallengesContent />;
    case "/citizenship":
      return <CitizenshipParticipationContent state={state} setState={setState} />;
    case "/finale":
      return <FinaleContent step={state.finalStep} setStep={(value) => setState("finalStep", value)} choice={state.finalChoice} setChoice={(value) => setState("finalChoice", value)} navigate={navigate} />;
    default:
      return <HomeContent />;
  }
}

function HomeContent() {
  const [tab, setTab] = useState(0);
  const sections = [
    ["WHAT WE KEPT", "We kept what makes Lebanon home: its mountains, coastline, villages, food, hospitality, traditions, languages, music, humor, and cultural and religious diversity. Modernization did not require abandoning our identity. Our traditions are not obstacles to progress; they are part of the future we wanted to protect."],
    ["WHAT WE CHANGED", "We changed the systems that made opportunity depend on family names, political connections, sectarian affiliation, and financial privilege. Public institutions became accountable. Education became accessible. Employment became fairer. Infrastructure became reliable. Healthcare became accessible to all."],
    ["WHAT WE BELIEVE", "We are not trying to create perfect people. We are trying to create a society in which ordinary people can live well, even if they are imperfect. People will continue to disagree, compete, pursue personal interests, and make mistakes. A good society does not depend on everyone becoming perfect. It depends on institutions that protect people, limit abuses of power, and correct mistakes."],
  ];

  return (
    <>
      <div className="opening-quotation">
        <span>THE REPUBLIC OF CEDARS · 2126</span>
        <p>Welcome to LebanoTopia: the Republic of Cedars.</p>
        <p>This is a Lebanon that kept its identity but changed how it was organized. Its mountains, villages, coastline, food, traditions, and diversity remain. What changed are the institutions that determine whether ordinary people can study, work, build a future, and live with dignity.</p>
      </div>
      <div className="panel-tabs">
        {sections.map(([label], index) => (
          <button key={label} className={tab === index ? "active" : ""} onClick={() => setTab(index)}>{label}</button>
        ))}
      </div>
      <div className="panel-feature">
        <span>SECTION 0{tab + 1}</span>
        <p>{sections[tab][1]}</p>
      </div>
      <div className="founding-principles">
        <span className="content-section-label">THE FIVE FOUNDING PRINCIPLES</span>
        {foundingPrinciples.map(([name, description], index) => (
          <article key={name}><span>0{index + 1}</span><div><b>{name}</b><p>{description}</p></div></article>
        ))}
      </div>
      <ContentSection label="CLOSING STATEMENT" title="A country is not transformed by one heroic leader or one magical reform.">
        <p>It is built through institutions, public responsibility, and decisions sustained across generations.</p>
      </ContentSection>
      <div className="motto-chip"><span>MEMORABLE LINE</span><b>The goal was never to create a perfect Lebanon.<br/><i>It was to make Lebanon work for its people.</i></b></div>
    </>
  );
}

function ExploreContent({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const region = regionalContent[Math.min(regionalContent.length - 1, Math.max(0, selected))];
  return (
    <>
      <div className="region-selector">
        {regionalContent.map((item, index) => (
          <button key={item.name} className={selected === index ? "region-active" : ""} onClick={() => onSelect(index)} aria-label={`Explore ${item.name}`}><i/><span>{["N", "M", "B", "V", "S"][index]}</span></button>
        ))}
      </div>
      <div className="selected-region">
        <span>REGION 0{selected + 1} · {region.place}</span>
        <h2>{region.name}</h2>
        <p>{region.body}</p>
      </div>
      <div className="region-opportunities"><span>REGIONAL CONTRIBUTION</span><b>{region.summary}</b></div>
      <ContentSection label="CONNECTED REGIONS" title="Every region is connected through reliable public transportation, education, healthcare, digital services, and economic opportunities.">
        <p>A person's birthplace should not determine the quality of their school, hospital, career opportunities, or public services.</p>
      </ContentSection>
      <p className="micro-note">Development should reach every region, not just the capital.</p>
    </>
  );
}

function ConstitutionContent({ article, setArticle }: { article: number; setArticle: (index: number) => void }) {
  const active = Math.min(constitutionArticles.length - 1, Math.max(0, article));
  const humorousArticles = [
    "Electricity is a public service, not a monthly subscription to a private generator.",
    "A famous surname is not a professional qualification.",
    "Public roads belong to the public, including when the president is late.",
    "Wasta is not an officially recognized recruitment method.",
    "A political promise does not count as proof of implementation.",
  ];
  return (
    <>
      <ContentSection label="CONSTITUTION OF 2126" title="The Constitution establishes rules that protect citizens even when people in power fail to behave responsibly.">
        <p>It establishes equal citizenship, protects individual freedoms, and prevents any government, political group, family, or individual from placing themselves above the law.</p>
      </ContentSection>
      <div className="article-console">
        <div><span>ARTICLE {String(active + 1).padStart(2, "0")} / 10</span><div>
          <button aria-label="Previous constitutional article" onClick={() => setArticle((active + constitutionArticles.length - 1) % constitutionArticles.length)}>←</button>
          <button aria-label="Next constitutional article" onClick={() => setArticle((active + 1) % constitutionArticles.length)}>→</button>
        </div></div>
        <b>{constitutionArticles[active][0]}</b>
        <p>{constitutionArticles[active][1]}</p>
      </div>
      <div className="constitution-satire"><span>HUMOROUS CONSTITUTIONAL ARTICLES</span>{humorousArticles.map((line) => <p key={line}>{line}</p>)}</div>
      <ContentSection label="CLOSING STATEMENT" title="The Constitution does not promise that everyone will behave perfectly.">
        <p>It establishes rules that protect citizens even when people in power fail to behave responsibly.</p>
      </ContentSection>
    </>
  );
}

function GovernmentContent({ view, setView }: { view: number; setView: (index: number) => void }) {
  const [vote, setVote] = useState<string | null>(null);
  const views = ["HOW GOVERNMENT WORKS", "PUBLIC LEADERS", "LIMITS ON POWER", "THE PRESIDENT"];
  const active = Math.min(views.length - 1, Math.max(0, view));
  const proposalAnswers = ["APPROVE", "REJECT", "REQUEST AMENDMENTS"];

  return (
    <>
      <div className="gov-view-tabs government-views">
        {views.map((label, index) => <button key={label} className={active === index ? "active" : ""} onClick={() => setView(index)}>{label}</button>)}
      </div>
      {active === 0 && <div className="government-detail">
        <span>HOW GOVERNMENT WORKS</span><h2>Democratic power remains accountable to citizens.</h2>
        <p>Citizens elect their representatives through fair and transparent elections. Parliament debates, proposes, reviews, and approves legislation. The government implements public policy and manages public institutions.</p>
        <p>Independent courts protect constitutional rights and review unlawful decisions. Independent oversight institutions investigate corruption and misuse of public resources.</p>
      </div>}
      {active === 1 && <div className="government-detail">
        <span>HOW PUBLIC LEADERS ARE SELECTED</span><h2>Competence, integrity, and experience matter.</h2>
        <p>Public leadership requires relevant education or professional qualifications, practical experience, competence, sound judgment, integrity, and accountability.</p>
        <p>A degree alone does not make someone a good leader. A famous surname does not make someone qualified. A person's suitability must be evaluated against the actual responsibilities of the position.</p>
      </div>}
      {active === 2 && <div className="government-detail">
        <span>LIMITS ON POWER</span><h2>No official is above the law.</h2>
        <p>Public procurement and spending are transparent. Conflicts of interest must be disclosed. Independent audits examine public finances. Whistleblowers are protected. Citizens and journalists can access public information and question decisions.</p>
        <p>Officials who abuse their authority can be investigated and removed through lawful procedures.</p>
      </div>}
      {active === 3 && <div className="government-detail">
        <span>THE PRESIDENT</span><h2>The office brings responsibility, not privilege.</h2>
        <p>The president is a citizen entrusted with additional responsibilities. The office does not grant greater human worth, a separate set of fundamental rights, or entitlement to preferential treatment.</p>
        <p>Security measures are proportionate to genuine threats, not used as public displays of status.</p>
      </div>}
      {active === 0 && <div className="motion-card">
        <span>FICTIONAL PARLIAMENTARY PROPOSAL</span>
        <p><b>TRANSPARENT PUBLIC RECRUITMENT LAW</b><br/>All public vacancies must publish their requirements, selection criteria, assessment procedures, and final appointment reasons. Independent review is available to candidates who believe the process was unfair.</p>
        <div className="vote-options">{proposalAnswers.map((answer) => <button key={answer} className={vote === answer ? "vote-active" : ""} onClick={() => setVote(answer)}><span>{answer === "APPROVE" ? "+" : answer === "REJECT" ? "−" : "↻"}</span><b>{answer}</b><i>{vote === answer ? "RECORDED" : "RESPOND"}</i></button>)}</div>
        {vote && <div className="vote-results"><p>A democratic decision is not automatically a perfect decision. Representatives must explain their choices, citizens can challenge them, and laws can be reviewed when their consequences reveal problems.</p></div>}
      </div>}
      <div className="satirical-lines">
        <span>Your CV matters more than your family tree.</span>
        <span>Your father's political career is not professional experience.</span>
        <span>The parliament is no longer a family business.</span>
        <span>Being president means more responsibilities, not more rights.</span>
        <span>The president still has to wait for his coffee.</span>
      </div>
    </>
  );
}

function EducationContent() {
  return (
    <>
      <ContentSection label="ACCESS FOR EVERYONE" title="A person's financial situation does not determine whether they can receive a quality education.">
        <ul><li>High-quality public schools are available throughout Lebanon.</li><li>Public university education is free or heavily subsidized.</li><li>Private education remains available with transparent and regulated tuition.</li><li>Scholarships consider both academic merit and financial need.</li><li>Students have access to affordable accommodation and transportation.</li><li>Rural students have access to the same educational opportunities as urban students.</li></ul>
      </ContentSection>
      <ContentSection label="EDUCATION THAT PREPARES PEOPLE FOR LIFE" title="Knowledge, critical thinking, creativity, and practical skills.">
        <p>Education includes scientific research, technology, medicine, engineering, humanities, arts, business, and vocational training. Universities work with research centers, hospitals, industries, and businesses to connect academic knowledge with practical experience.</p>
      </ContentSection>
      <ContentSection label="RESEARCH AND INNOVATION" title="The opportunity to do meaningful work locally.">
        <p>Lebanon invests in laboratories, research grants, scientific institutions, and international academic partnerships. Students and researchers can develop their work locally rather than being forced to leave because their country offers no research opportunities.</p>
      </ContentSection>
      <ContentSection label="DIFFERENT PATHS, EQUAL DIGNITY" title="A degree is one pathway, not a measure of human worth.">
        <p>University degrees, technical qualifications, vocational education, and professional training are different pathways. A person's educational path determines which responsibilities they are prepared for. It does not determine their human worth.</p>
      </ContentSection>
      <div className="education-satire">
        <p>Education is a right, not a privilege.</p>
        <p>Your university admission depends on your abilities, not your bank account.</p>
        <p>Parents no longer need to sell a kidney to pay university tuition.</p>
        <p>A skilled technician deserves the same human dignity as a university professor.</p>
      </div>
      <ContentSection label="CLOSING STATEMENT" title="The purpose of education is not simply to produce graduates.">
        <p>It is to give people the knowledge and opportunities to build meaningful lives.</p>
      </ContentSection>
    </>
  );
}

function EconomyContent({ sector, setSector }: { sector: number; setSector: (index: number) => void }) {
  const active = Math.min(economicEngines.length - 1, Math.max(0, sector));
  const regions = "Beirut develops research and technology. The Bekaa strengthens agriculture and food production. North Lebanon develops agriculture, heritage, and tourism. Mount Lebanon supports ecotourism and local businesses. South Lebanon develops agriculture, heritage, and coastal activities.";
  return (
    <>
      <div className="economy-sector-tabs">{economicEngines.map(([name], index) => <button key={name} className={active === index ? "active" : ""} onClick={() => setSector(index)}><span>0{index + 1}</span>{name}</button>)}</div>
      <div className="economy-info"><span>ECONOMIC ENGINE 0{active + 1}</span><h2>{economicEngines[active][0]}</h2><p>{economicEngines[active][1]}</p></div>
      <ContentSection label="AN ECONOMY THAT REACHES EVERY REGION" title="Economic opportunity should not be concentrated in one city."><p>{regions}</p></ContentSection>
      <ContentSection label="FAIR AND SUSTAINABLE GROWTH" title="Growth should improve people's lives.">
        <ul><li>Fair and transparent taxation.</li><li>Social protection for vulnerable households.</li><li>Support for small and medium-sized businesses.</li><li>Accessible financing for entrepreneurs.</li><li>Responsible local and international investment.</li><li>International trade and export development.</li><li>Opportunities for the Lebanese diaspora to invest, collaborate, and transfer knowledge.</li></ul>
      </ContentSection>
      <div className="economy-info"><span>MEMORABLE STATEMENT</span><p>The airport is no longer the country's most successful employment agency.</p></div>
      <p className="micro-note">Economic success is not measured only by national wealth. It is measured by whether that wealth creates opportunities and improves people's lives.</p>
    </>
  );
}

function EmploymentContent() {
  return (
    <>
      <ContentSection label="FAIR RECRUITMENT" title="A fair vacancy is open, transparent, and based on relevant qualifications.">
        <p>Public and private employers use transparent recruitment procedures based on relevant qualifications, skills, experience, and competence. Vacancies have published requirements. Candidates are evaluated using consistent criteria. Conflicts of interest are disclosed, and unfair decisions can be challenged.</p>
      </ContentSection>
      <ContentSection label="EQUAL OPPORTUNITY" title="Access to work does not depend on identity or connections.">
        <p>Access to employment does not depend on religion, gender, region, family background, financial status, or political affiliation. People are evaluated according to their ability to perform the job.</p>
      </ContentSection>
      <ContentSection label="FAIR WORKING CONDITIONS" title="Work should provide dignity and protection.">
        <p>Workers receive fair compensation, safe working conditions, reasonable working hours, paid leave, social protection, and legal protection against exploitation.</p>
      </ContentSection>
      <ContentSection label="CAREER DEVELOPMENT" title="People can learn, progress, and change direction.">
        <ul><li>Paid internships and graduate programs.</li><li>Professional training and apprenticeships.</li><li>Continuous education and career development.</li><li>Research and academic positions.</li><li>Entrepreneurship and startup support.</li><li>Opportunities for promotion and professional advancement.</li></ul>
      </ContentSection>
      <ContentSection label="EMPLOYMENT ACROSS LEBANON" title="Opportunity exists beyond Beirut.">
        <p>Jobs are created across regions and industries. Researchers, engineers, doctors, teachers, technicians, farmers, entrepreneurs, and skilled workers can build careers in Lebanon.</p>
      </ContentSection>
      <ContentSection label="RESEARCH AND BRAIN GAIN" title="People can stay, return, collaborate, or work abroad.">
        <p>Research institutions and companies provide opportunities for scientists, engineers, academics, and innovators to work locally. Lebanese professionals abroad can return, collaborate, invest, or contribute remotely.</p>
        <p>People remain free to travel, study, and work internationally. Leaving should be a personal choice, not an economic necessity.</p>
      </ContentSection>
      <div className="education-satire">
        <p>Your future should not depend on who you know, but on what you can do.</p>
        <p>LinkedIn is for professional networking. Parliament is not your recruitment agency.</p>
        <p>Your father's political career is not professional experience.</p>
        <p>The airport is no longer Lebanon's most successful employment agency.</p>
        <p>People leave Lebanon for vacations, not because they cannot find a future here.</p>
      </div>
      <p className="micro-note">A successful country does not need to prevent its citizens from leaving. It needs to give them genuine reasons to stay or return.</p>
    </>
  );
}

function InfrastructureHealthcareContent() {
  return (
    <>
      <ContentSection label="ELECTRICITY AND ENERGY" title="A reliable electricity network operates throughout the day.">
        <p>Renewable energy, solar generation, energy storage, and a modern smart grid reduce dependence on private generators and improve energy security.</p>
      </ContentSection>
      <ContentSection label="TRANSPORTATION" title="Reliable public transportation connects the country.">
        <p>Electric buses and reliable intercity transport connect cities, villages, universities, hospitals, and workplaces. Rail connections are developed where geographically and economically feasible. Routes, fares, schedules, and accessibility standards are publicly available.</p>
      </ContentSection>
      <ContentSection label="WATER AND WASTE" title="Clean water, responsible treatment, and reduced pollution.">
        <p>Clean drinking water is reliably supplied. Wastewater is treated. Water resources are monitored and protected. Waste collection, recycling, and responsible disposal reduce pollution and protect communities.</p>
      </ContentSection>
      <ContentSection label="HEALTHCARE FOR EVERYONE" title="Healthcare is a universal public responsibility.">
        <ul><li>Primary healthcare and preventive medicine.</li><li>Public hospitals and emergency services.</li><li>Essential medicines and treatment.</li><li>Maternal and child healthcare.</li><li>Mental healthcare and rehabilitation.</li><li>Specialized medical services and research.</li></ul>
        <p>Healthcare access does not depend on wealth, political connections, or geographic location. Public hospitals and regional clinics are properly staffed, equipped, and connected through an integrated healthcare system.</p>
      </ContentSection>
      <ContentSection label="DIGITAL PUBLIC SERVICES" title="Public services are accessible online and in person.">
        <p>Citizens can access public information, applications, appointments, and administrative services through secure digital platforms. In-person alternatives remain available for people who need them.</p>
      </ContentSection>
      <div className="arrival-quote">Google Maps finally gives you an actual arrival time, not an optimistic suggestion. Children will ask their grandparents what generator subscriptions were. A hospital appointment is no longer a test of personal connections.</div>
      <ContentSection label="CLOSING STATEMENT" title="Infrastructure is not a luxury.">
        <p>It is the foundation that allows people to live, work, study, and participate in society.</p>
      </ContentSection>
    </>
  );
}

function EnvironmentContent() {
  return (
    <>
      {environmentSections.map(([title, body]) => <ContentSection key={title} label={title} title={title}><p>{body}</p></ContentSection>)}
      <div className="environment-policies">FORESTS <i/> WATER <i/> SOIL <i/> COAST</div>
      <p className="humor-note">The Mediterranean Sea is not a national garbage disposal system.</p>
      <ContentSection label="CLOSING STATEMENT" title="Natural resources are not unlimited property to consume.">
        <p>They are a shared inheritance that must remain available to the generations that follow us.</p>
      </ContentSection>
    </>
  );
}

function IdentityContent() {
  return (
    <>
      {identitySections.map(([title, body]) => <ContentSection key={title} label={title} title={title}><p>{body}</p></ContentSection>)}
      <ContentSection label="WHAT CHANGES AND WHAT REMAINS" title="Unity does not require uniformity.">
        <p>The food, hospitality, music, literature, crafts, village life, languages, dialects, festivals, and regional identities remain alive.</p>
        <p>What changes is the use of identity as a reason to divide citizens or distribute political power unequally.</p>
      </ContentSection>
      <p className="humor-note">People may disagree about religion, politics, football, or the best manoushe. Equal rights are not a debate.</p>
      <div className="identity-motto">Different roots. One homeland.</div>
    </>
  );
}

function PhilosophyContent() {
  return (
    <>
      <div className="philosophy-intro"><b>LebanoTopia is not copied from one philosophical model.</b><p>These ideas inspire questions rather than provide ready-made policies. The philosophical source must remain distinct from our fictional interpretation for Lebanon in 2126.</p></div>
      {philosophicalEntries.map((entry) => (
        <article className="thinker-entry" key={entry.name}>
          <div className="thinker-heading"><span>{entry.source}</span><b>{entry.name}</b><i>{entry.theme}</i></div>
          <p>{entry.explanation}</p>
          <div className="thinker-note"><span>OUR INTERPRETATION IN 2126</span><b>{entry.interpretation}</b></div>
        </article>
      ))}
      <ContentSection label="FINAL PHILOSOPHICAL CONCLUSION" title="We borrowed the questions, not the blueprints.">
        <p>Hesiod invites us to think about abundance and nature. Ovid reminds us that human conditions can deteriorate. Plato connects justice with education and the organization of society. Al-Farabi emphasizes cooperation toward collective happiness. Atlantis warns about the corruption of power. Cockaigne imagines abundance and freedom from hardship.</p>
        <p>LebanoTopia combines these questions into a modern proposal: a society that protects nature, educates its citizens, distributes opportunity fairly, encourages cooperation, and limits the misuse of power.</p>
      </ContentSection>
    </>
  );
}

function ChallengesContent() {
  return (
    <>
      <ContentSection label="THE CENTRAL TEST" title="Can this utopia survive?">
        <p>LebanoTopia does not assume that human beings have become perfect by the year 2126. People still pursue personal interests, compete for influence, make mistakes, disagree, and sometimes abuse power.</p>
        <p>The difference is that society has developed institutions capable of identifying problems, limiting their consequences, and correcting failures.</p>
      </ContentSection>
      {challengeEntries.map(([title, scenario, why, response], index) => (
        <ContentSection key={title} label={`CHALLENGE 0${index + 1}`} title={title}>
          <p>{scenario}</p>
          <p><b>Why it matters:</b> {why}</p>
          <p><b>Response:</b> {response}</p>
        </ContentSection>
      ))}
      <ContentSection label="THE DESIGN PRINCIPLE" title="Disagreement is managed, not wished away.">
        <p>Citizens can compete, disagree, pursue personal interests, and elect leaders who disappoint them. Independent institutions, public information, fair laws, and democratic participation allow people to challenge power without destroying the political community.</p>
      </ContentSection>
      <ContentSection label="THE CENTRAL QUESTION" title="Are we creating a utopia that assumes people will become perfect, or one that accepts that people will remain imperfect?">
        <p>We are creating a society that accepts human imperfection. The success of LebanoTopia does not depend on eliminating every problem. It depends on the ability to recognize problems, confront them, protect citizens, and improve institutions over time.</p>
      </ContentSection>
    </>
  );
}

function CitizenshipParticipationContent({ state, setState }: { state: any; setState: (key: any, value: any) => void }) {
  const quizQuestions = [
    { title: "What is the main qualification for a government position?", options: ["Knowing a minister", "Having a relative in parliament", "Being qualified for the position"], correct: 2, reason: "Public roles are filled through relevant qualifications, experience, transparent criteria, and accountability—not family ties or political favors." },
    { title: "Does a university degree make someone more valuable as a human being?", options: ["Yes, more education means more worth", "No; education qualifies a person for some work, not greater human worth", "Only if it is a doctorate"], correct: 1, reason: "Education can qualify someone for specialized work. It never makes one person more deserving of dignity than another." },
    { title: "Does the president have more fundamental rights than other citizens?", options: ["Yes, the title brings additional rights", "No; the office brings additional responsibilities", "Only when traveling"], correct: 1, reason: "The president is subject to the same laws and fundamental rights as other citizens. Public office adds duties, not human superiority." },
    { title: "Who should public institutions serve?", options: ["All citizens", "The families that funded them", "The political group that appointed them"], correct: 0, reason: "Public institutions exist to serve the public interest, not particular families, religious communities, or political groups." },
  ];
  const quiz = Math.min(quizQuestions.length - 1, Math.max(0, state.quiz));
  const question = quizQuestions[quiz];
  const pickAnswer = (index: number) => {
    setState("selectedAnswer", index);
    setState("quizCorrect", index === question.correct);
  };
  const advanceQuiz = () => {
    if (state.selectedAnswer === null || !state.quizCorrect) return;
    setState("answers", [...state.answers, question.options[state.selectedAnswer]]);
    setState("selectedAnswer", null);
    setState("quizCorrect", null);
    if (quiz < quizQuestions.length - 1) setState("quiz", quiz + 1);
    else {
      setState("quizDone", true);
      const code = window.crypto.getRandomValues(new Uint16Array(1))[0] % 9000 + 1000;
      setState("citizenNumber", `LBN · 2126 · ${code}`);
    }
  };

  return (
    <>
      <ContentSection label="THE CITIZENSHIP CARD" title="The Republic of Cedars · Citizenship · 2126">
        <p><b>Nationality:</b> Lebanese 2126</p>
        <p><b>Religion:</b> Personal Freedom</p>
        <p><b>Status:</b> Equal Citizen</p>
        <p><b>Birthright:</b> Dignity and Opportunity</p>
        <p><b>Education:</b> Accessible to All</p>
        <p><b>Healthcare:</b> Universal Access</p>
        <p><b>Political Connections:</b> Not Required</p>
        <p>This card does not grant a privilege. It represents rights that belong to every citizen.</p>
        <label className="citizen-name-input">OPTIONAL FICTIONAL NAME<input maxLength={24} placeholder="Leave blank to remain anonymous" value={state.name} onChange={(event) => setState("name", event.target.value)} /></label>
        <small>No real personal information is required. The optional name stays in the current experience.</small>
      </ContentSection>

      {!state.quizDone ? <>
        <ContentSection label="CITIZENSHIP QUIZ" title="What does equal citizenship mean in practice?"><p>Citizenship means equal rights, equal protection, freedom, and shared responsibility for the country.</p></ContentSection>
        <div className="quiz-meter"><span>QUESTION 0{quiz + 1} / 04</span><i><b style={{ width: `${((quiz + 1) / quizQuestions.length) * 100}%` }} /></i></div>
        <h2 className="citizenship-question">{question.title}</h2>
        <div className="citizenship-answers">{question.options.map((answer, index) => <button key={answer} onClick={() => pickAnswer(index)} className={state.selectedAnswer === index ? state.quizCorrect ? "answer-correct" : "answer-wrong" : ""}><span>{String.fromCharCode(65 + index)}</span>{answer}<i>{state.selectedAnswer === index ? state.quizCorrect ? "✓" : "×" : "↗"}</i></button>)}</div>
        {state.selectedAnswer !== null && <div className={`quiz-feedback ${state.quizCorrect ? "feedback-correct" : ""}`}><span>{state.quizCorrect ? "CITIZENSHIP PRINCIPLE" : "TRY AGAIN"}</span><p>{state.quizCorrect ? question.reason : "Consider which answer protects equal citizenship and keeps public opportunity open to everyone."}</p>{state.quizCorrect && <button onClick={advanceQuiz}>{quiz === quizQuestions.length - 1 ? "FINISH THE QUIZ" : "NEXT QUESTION"} <i>→</i></button>}</div>}
      </> : <div className="quiz-completion"><span>✳ CITIZENSHIP ISSUED · {state.citizenNumber}</span><h2>Congratulations.<br/><i>You are now a citizen of LebanoTopia.</i></h2><p>Your card represents equal standing, not a privilege granted by passing a test. Dignity, education, healthcare, and opportunity belong to every citizen.</p><button onClick={() => { setState("quiz", 0); setState("quizDone", false); setState("answers", []); setState("citizenNumber", ""); }}>REFLECT AGAIN ↺</button></div>}

      <ContentSection label="NATIONAL PARTICIPATION" title="Citizenship also means participating in decisions that affect the country.">
        <p>Public meetings, elections, consultations, and access to information allow citizens to take part in decisions and hold institutions accountable.</p>
      </ContentSection>
      <ParticipationActivities state={state} setState={setState} />
    </>
  );
}

function ParticipationActivities({ state, setState }: { state: any; setState: (key: any, value: any) => void }) {
  const [tab, setTab] = useState(0);
  const issueResponses = [
    ["Electricity", "Publish grid reliability reports, outage records, and independent energy-contract audits."],
    ["Education", "Review school access, transportation, admissions, scholarships, and public-university funding."],
    ["Healthcare", "Audit regional clinic access, medicine supply, hospital referrals, and patient complaints."],
    ["Transportation", "Publish route schedules, fares, accessibility reviews, and service performance."],
    ["Corruption", "Refer evidence through protected reporting channels to independent investigators."],
    ["Employment", "Audit vacancies, recruitment criteria, paid training opportunities, and regional access to jobs."],
    ["Waste and the environment", "Track collection, treatment, pollution reports, enforcement, and restoration."],
    ["Water", "Monitor water quality, publish interruption reports, and investigate leaks or contamination."],
  ];
  const budgetCategories = [
    ["Education", "schools, research, and student access", "education"],
    ["Healthcare", "clinics, hospitals, medicines, and prevention", "healthcare"],
    ["Transportation", "regional routes, buses, and rail where feasible", "transport"],
    ["Energy", "renewable generation, storage, and reliable electricity", "energy"],
    ["Environment", "forests, water, soil, coastline, and restoration", "environment"],
  ] as const;
  const pressQuestions = [
    ["Why don't you have a presidential convoy?", "Because I am going to work, not filming an action movie. Security responds to a real threat; it is not a moving status symbol."],
    ["Why don't you get special access to public services?", "Because I have the same rights as everyone. Public office gives me additional responsibilities, not a better place in the queue."],
    ["What qualifications do your children need to become ministers?", "The same published qualifications and transparent selection process as everyone else's children."],
    ["What will you do after this press conference?", "I hope to catch the bus. The schedule says it is coming, and for once that means something."],
  ];
  const spent = (Object.values(state.budget) as number[]).reduce((sum, value) => sum + value, 0);
  const remaining = Math.max(0, 100 - spent);
  const complaint = Math.min(issueResponses.length - 1, Math.max(0, state.complaint));
  const reporter = Math.min(pressQuestions.length - 1, Math.max(0, state.pressQuestion));
  const changeBudget = (key: string, delta: number) => {
    const current = state.budget[key] ?? 0;
    if (delta > 0 && remaining < delta) return;
    if (delta < 0 && current < Math.abs(delta)) return;
    setState("budget", { ...state.budget, [key]: current + delta });
  };
  const reforms = [
    ["Generator subscriptions", "Renewable Energy & Grid Service"],
    ["Wasta", "Equal Opportunity & Public Recruitment Office"],
    ["Traffic patience", "Public Transportation Authority"],
    ["Political promises", "Public Accountability Office"],
    ["Waiting for services", "Accessible Digital Services Agency"],
    ["Crisis management", "Prevention & Resilience Office"],
  ];

  return (
    <>
      <div className="participation-tabs">{["FIX FIRST", "PUBLIC BUDGET", "ASK THE PRESIDENT"].map((label, index) => <button key={label} className={tab === index ? "active" : ""} onClick={() => setTab(index)}>{label}</button>)}</div>
      {tab === 0 && <>
        <ContentSection label="ACTIVITY 01 · WHAT SHOULD WE FIX FIRST?" title="What should the Republic prioritize?"><p>This is a fictional exercise. Your selection stays within the current experience and is not submitted to a real government.</p></ContentSection>
        <div className="issue-grid">{issueResponses.map(([label], index) => <button key={label} className={complaint === index ? "active" : ""} onClick={() => setState("complaint", index)}>{label}</button>)}</div>
        <div className="complaint-response"><span>{issueResponses[complaint][0].toUpperCase()} · PUBLIC RESPONSIBILITY</span><p>{issueResponses[complaint][1]}</p></div>
      </>}
      {tab === 1 && <>
        <ContentSection label="ACTIVITY 02 · FICTIONAL POINTS" title="You have 100 fictional points. How would you distribute them?"><p>These are teaching points, not currency, real budget figures, or economic statistics.</p></ContentSection>
        <div className="budget-meter"><span>{remaining} POINTS REMAINING</span><i><b style={{ width: `${spent}%` }} /></i><strong>{spent} / 100 ALLOCATED</strong></div>
        <div className="budget-allocation">{budgetCategories.map(([label, detail, key]) => { const amount = state.budget[key] ?? 0; return <div className="budget-row" key={key}><div><b>{label}</b><span>{detail}</span></div><strong>{amount}</strong><button aria-label={`Reduce ${label} allocation by 10`} disabled={amount < 10} onClick={() => changeBudget(key, -10)}>−</button><button aria-label={`Add 10 points to ${label}`} disabled={remaining < 10} onClick={() => changeBudget(key, 10)}>+</button></div>; })}</div>
        <div className="budget-tradeoff"><span>THE TRADE-OFF</span><p>A budget expresses priorities. Schools need transport and electricity, hospitals need trained staff, and economic activity depends on healthy land and water. No category can function entirely on its own.</p><p>{spent === 0 ? "Start allocating points to see how priorities and trade-offs interact." : remaining > 0 ? `${spent} points are allocated and ${remaining} remain.` : "All 100 points are allocated."}</p></div>
      </>}
      {tab === 2 && <>
        <ContentSection label="ACTIVITY 03 · PRESIDENTIAL PRESS CONFERENCE" title="Ask the president a question."><p>Select a question to hear a fictional response about public responsibility.</p></ContentSection>
        <div className="press-question-list">{pressQuestions.map(([question], index) => <button key={question} className={reporter === index ? "active" : ""} onClick={() => setState("pressQuestion", index)}><span>0{index + 1}</span>{question}</button>)}</div>
        <div className="press-answer"><span>REPORTER 0{reporter + 1}</span><b>“{pressQuestions[reporter][0]}”</b><p>“{pressQuestions[reporter][1]}”</p></div>
      </>}
      <ContentSection label="FROM JOKES TO REAL INSTITUTIONS" title="Replace the joke with a real public responsibility.">
        <p>The following services have clear responsibilities and public accountability.</p>
        <div className="ministry-transformations">{reforms.map(([oldName, newName]) => <article key={oldName}><span>{oldName}</span><b>{newName}</b></article>)}</div>
      </ContentSection>
      <div className="participation-note">DEMOCRACY IS NOT A BUTTON THE GOVERNMENT PRESSES ONCE EVERY FEW YEARS. Public meetings, elections, consultations, public information, and accountability make participation continuous.</div>
    </>
  );
}

function FinaleContent({ step, setStep, choice, setChoice, navigate }: { step: number; setStep: (step: number) => void; choice: string | null; setChoice: (choice: string | null) => void; navigate: (path: string) => void }) {
  const promises = [
    "Education is an opportunity, not a privilege.",
    "Work depends on ability, not political connections.",
    "People can disagree and still share equal rights.",
    "A future at home is a real choice, not an obligation.",
  ];
  return (
    <>
      <div className="finale-opening">
        <p>A country where education is an opportunity rather than a privilege. Employment depends on ability rather than political connections. Public office is a responsibility rather than inherited property.</p>
        <p>A country where healthcare is accessible, essential services work, regions develop, and natural resources are protected.</p>
        <p>A country where people can disagree, believe differently, pursue different careers, and still enjoy equal citizenship.</p>
        <p>It is not a perfect country. Its people are not perfect. It is a country that has learned to work for them.</p>
      </div>
      {step < promises.length ? <div className="finale-sequence"><span>THE PROMISE / 0{step + 1} OF 04</span><h2>{promises[step]}</h2><div className="finale-step-dots">{promises.map((_, index) => <i key={index} className={index <= step ? "complete" : ""} />)}</div><button className="panel-primary" onClick={() => setStep(step + 1)}>CONTINUE <i>→</i></button></div> : !choice ? <div className="finale-choice"><Eyebrow>YOU ARE NOW CITIZENS OF LEBANOTOPIA.</Eyebrow><h2>Would you<br/><i>stay?</i></h2><div className="final-choice-list"><button onClick={() => setChoice("stay")}>Yes, I would stay.</button><button onClick={() => setChoice("return")}>I would return.</button><button onClick={() => setChoice("leave")}>I would still leave.</button></div></div> : choice === "stay" ? <div className="finale-response"><span>WELCOME HOME</span><h2>There is room<br/><i>for you here.</i></h2><p>Different roots. One homeland.</p><p>Perhaps the real question was never why people wanted to leave Lebanon. Perhaps it was why Lebanon gave them so few reasons to stay.</p></div> : choice === "return" ? <div className="finale-response"><span>A BRIDGE BETWEEN PLACES</span><h2>There is a way<br/><i>back home.</i></h2><p>Return, collaborate, build a career, or keep a connection across borders. This country should give you reasons to choose—not demand that you stay.</p><button onClick={() => navigate("/explore-lebanon")}>EXPLORE LEBANON ↗</button></div> : <div className="finale-response"><span>THE CHOICE IS YOURS</span><h2>The choice<br/><i>is yours.</i></h2><p>You are free to leave. A country that respects its citizens does not force them to stay. The question is whether Lebanon gives people dignity, opportunity, security, and a future worth choosing.</p><p>Perhaps the real question was never why people wanted to leave Lebanon. Perhaps it was why Lebanon gave them so few reasons to stay.</p></div>}
      <div className="identity-motto">Different roots. One homeland.<br/>The Lebanon we never had. The Lebanon we chose to build.</div>
    </>
  );
}
