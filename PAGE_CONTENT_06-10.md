# LebanoTopia content inventory — pages 6–10

Source: `src/App.tsx`. The numbered pages below use their visible scene order (`SCENE 06`–`SCENE 10`), not the `chapter` field. Wording is transcribed from the active `ScenePanel` mappings and the data those mapped components render; whitespace and line wrapping are normalized.

## Active mapping and scope

| Page | Active `ScenePanel` content component |
| --- | --- |
| 6 — Economy | `EconomyPanel` |
| 7 — Employment | `EmploymentPanel` |
| 8 — Infrastructure | `InfrastructureExperience` |
| 9 — Healthcare | `HealthcarePanel` |
| 10 — Environment | `EnvironmentExperience` |

The shared visible shell is listed once below. Each page then includes all panel text and every alternate copy reachable through that page’s tabs or choices. There are no quiz prompts, answer options, quiz feedback, or quiz CTAs in these five active panels. The similarly named `InfrastructurePanel` and `EnvironmentPanel` (and other old variants) are not mapped by `ScenePanel` and are excluded. The `VisualScene` 3D scenes contain no readable text; their inactive legacy HTML motion/hotspot variants are excluded.

## Shared visible interface on pages 6–10

### Top bar

- `LEBANOTOPIA`
- `THE REPUBLIC OF CEDARS`
- `YOU ARE HERE`
- The current page’s place label (listed with each page below)
- Current scene position: `06 / 16`, `07 / 16`, `08 / 16`, `09 / 16`, or `10 / 16`
- `CITIZEN NETWORK ONLINE`
- Destinations button: `DESTINATIONS` · `⌘ K` · `+`

### Visual panel

- The page’s coordinates label (listed below), followed by `↗`
- `WORLD SIMULATION · LIVE`
- `SCENE 06 / 16`, `SCENE 07 / 16`, `SCENE 08 / 16`, `SCENE 09 / 16`, or `SCENE 10 / 16`
- Temporary 3D lazy-load fallback, when shown: `CALIBRATING 3D WORLD`

### Information panel status and travel controls

- `LOCATION SYNCED` · the current scene position shown above
- Economy: `←` `PREVIOUS` / `EDUCATION` · `TRAVEL LOG` `06` `— 16` · `NEXT` / `CAREERS` `→`
- Employment: `←` `PREVIOUS` / `ECONOMY` · `TRAVEL LOG` `07` `— 16` · `NEXT` / `INFRASTRUCTURE` `→`
- Infrastructure: `←` `PREVIOUS` / `CAREERS` · `TRAVEL LOG` `08` `— 16` · `NEXT` / `HEALTHCARE` `→`
- Healthcare: `←` `PREVIOUS` / `INFRASTRUCTURE` · `TRAVEL LOG` `09` `— 16` · `NEXT` / `ENVIRONMENT` `→`
- Environment: `←` `PREVIOUS` / `HEALTHCARE` · `TRAVEL LOG` `10` `— 16` · `NEXT` / `IDENTITY` `→`

### Bottom navigation dock

- `REPUBLIC NETWORK` · `2126`
- Numbered destination markers `01`–`16` (the markers visibly show numbers)
- `DIFFERENT ROOTS` · `ONE HOMELAND`

## Page 6 — Economy

### Page metadata

- Route: `/economy`
- Destination label / short label: `Economy` / `Economy`
- Chapter metadata: `05`
- Place: `BEKAA · THE NATIONAL ECONOMY`
- Title: `Many ways`
- Subtitle: `to make a living.`
- Description: `A productive Lebanon connects agriculture, research, technology, manufacturing, tourism, maritime work, and creative industries—without asking one sector to carry the whole country.`
- Coordinates: `FOOD · KNOWLEDGE · INDUSTRY · CULTURE`

### Sector choices and selected-sector content

The tabs display a two-digit number and the choice name. Selecting one changes the sector profile and regional link.

#### 01 — Grow

- Sector: `Food & agriculture`
- Profile label: `SECTOR 01 · FOOD & AGRICULTURE`
- Profile heading: `Grow Lebanon.`
- Copy: `Agricultural research, efficient irrigation, sustainable farming, olive and citrus production, food science, processing, and export support strengthen food security and rural livelihoods.`
- Regional label: `REGIONAL LINK · FOOD & AGRICULTURE`
- Regional copy: `Bekaa agriculture and food processing; North and South olive and citrus production.`

#### 02 — Discover

- Sector: `Research & technology`
- Profile label: `SECTOR 02 · RESEARCH & TECHNOLOGY`
- Profile heading: `Discover Lebanon.`
- Copy: `Universities, research centers, and companies develop AI, software, cybersecurity, biotechnology, medicine, and digital services through research funding and international collaboration.`
- Regional label: `REGIONAL LINK · RESEARCH & TECHNOLOGY`
- Regional copy: `Beirut and regional university research networks; technology careers across Lebanon.`

#### 03 — Make

- Sector: `Manufacturing & clean energy`
- Profile label: `SECTOR 03 · MANUFACTURING & CLEAN ENERGY`
- Profile heading: `Make Lebanon.`
- Copy: `Food products, medical equipment, engineering products, and sustainable materials can be made locally. Renewable power and storage support skilled manufacturing jobs while reducing reliance on imports.`
- Regional label: `REGIONAL LINK · MANUFACTURING & CLEAN ENERGY`
- Regional copy: `Industrial skills and local production linked to infrastructure and regional supply chains.`

#### 04 — Welcome

- Sector: `Tourism & local enterprise`
- Profile label: `SECTOR 04 · TOURISM & LOCAL ENTERPRISE`
- Profile heading: `Welcome Lebanon.`
- Copy: `Cultural, ecological, mountain, coastal, rural, and heritage tourism support local businesses when visitor activity respects residents, public access, and the landscape.`
- Regional label: `REGIONAL LINK · TOURISM & LOCAL ENTERPRISE`
- Regional copy: `Mountain, coast, rural heritage, and urban cultural visits rooted in local businesses.`

#### 05 — Connect

- Sector: `Maritime economy`
- Profile label: `SECTOR 05 · MARITIME ECONOMY`
- Profile heading: `Connect Lebanon.`
- Copy: `Sustainable fishing, marine research, responsible ports, and coastal businesses support livelihoods while rules protect shared waters.`
- Regional label: `REGIONAL LINK · MARITIME ECONOMY`
- Regional copy: `Coastal communities, ports, marine science, and sustainable fisheries.`

#### 06 — Create

- Sector: `Creative industries`
- Profile label: `SECTOR 06 · CREATIVE INDUSTRIES`
- Profile heading: `Create Lebanon.`
- Copy: `Film, music, design, publishing, media, and cultural production turn Lebanese creativity into respected careers and cultural exchange.`
- Regional label: `REGIONAL LINK · CREATIVE INDUSTRIES`
- Regional copy: `Beirut's creative networks linked to cultural places throughout the country.`

#### 07 — Build

- Sector: `Small & medium businesses`
- Profile label: `SECTOR 07 · SMALL & MEDIUM BUSINESSES`
- Profile heading: `Build Lebanon.`
- Copy: `Transparent registration, accessible finance, fair competition, research partnerships, and export support help small firms grow without political patronage.`
- Regional label: `REGIONAL LINK · SMALL & MEDIUM BUSINESSES`
- Regional copy: `Accessible finance and fair administrative rules for businesses in every region.`

Every regional profile also displays: `REGIONS SPECIALIZE WITHOUT BEING LOCKED INTO ONE INDUSTRY`.

### Subsections and other visible copy

**A PRODUCTIVE ECONOMY**  
**Growth needs more than one engine.**

`Agricultural research and efficient irrigation support food security; technology and research create skilled careers; manufacturing reduces dependence on imports; tourism connects visitors with living heritage; maritime work depends on healthy coasts; and creative industries support Lebanese culture at home and abroad. No single sector is asked to carry the national economy.`

**FAIRNESS AND PUBLIC FINANCE**  
**Economic activity must support public life.**

`Accessible loans, clear business registration, simplified procedures, startup support, fair competition, and export assistance help enterprises grow. Workers receive fair wages, safe workplaces, social security, anti-discrimination protection, reasonable hours, representation, and continuing training. Progressive taxation asks more according to ability to pay; public, audited revenue finances education, healthcare, transport, infrastructure, research, and environmental protection.`

`The diaspora becomes a bridge through investment, research exchange, professional collaboration, entrepreneurship, and return opportunities—not proof that success requires leaving. Returning professionals are welcomed for their expertise, not given automatic privilege.`

Decorative visible guardrail words: `FAIR TAXATION` · `SOCIAL PROTECTION` · `DIASPORA PARTNERSHIPS`

Humor note: `The airport is no longer the country's most successful employment agency. People leave for a holiday, not because there is no future at home.`

## Page 7 — Employment

### Page metadata

- Route: `/employment`
- Destination label / short label: `Employment` / `Careers`
- Chapter metadata: `06`
- Place: `CAREER NETWORK · ALL REGIONS`
- Title: `Build a future`
- Subtitle: `without wasta.`
- Description: `Transparent recruitment, paid pathways into work, fair conditions, and regional opportunity connect education to a life people can build at home.`
- Coordinates: `YOUR FUTURE · YOUR OWN`

### Career choices and example professional pathways

The choices display a two-digit number, career name, and `↗`. Selecting one updates the `EXAMPLE PROFESSIONAL PATHWAY` card.

#### 01 — Research & AI

- Pathway: `Study → paid research placement → local lab → independent career`
- Copy: `Research fellowships, scientific funding, and technology hubs make discovery a viable career at home.`

#### 02 — Healthcare

- Pathway: `Clinical training → paid residency → community practice → specialist`
- Copy: `Modern hospitals and community health services offer fair careers with safe working conditions.`

#### 03 — Education

- Pathway: `Teacher preparation → mentored placement → school or university → leadership`
- Copy: `Public schools, universities, and vocational centers create meaningful work in every region.`

#### 04 — Food & agriculture

- Pathway: `Vocational skills → cooperative → local production → enterprise`
- Copy: `Agricultural science and food businesses create resilient livelihoods rooted in place.`

#### 05 — Clean energy

- Pathway: `Engineering → certification → grid project → regional leadership`
- Copy: `The transition to renewable power opens skilled careers across Lebanon.`

#### 06 — Entrepreneurship

- Pathway: `Idea → incubator → fair financing → sustainable growth`
- Copy: `Accessible capital and simpler procedures help founders build businesses without political patronage.`

#### 07 — Engineering & manufacturing

- Pathway: `Technical learning → paid placement → sustainable industry → specialist`
- Copy: `Engineers and skilled makers design the energy, transport, and production systems people depend on.`

#### 08 — Public service

- Pathway: `Open application → transparent recruitment → public service → leadership`
- Copy: `Public appointments are based on published qualifications and reviewed independently—without wasta.`

### Recruitment subsection

**TRANSPARENT RECRUITMENT**  
**A fair vacancy leaves a record of how it was filled.**

`Public job postings describe responsibilities and required qualifications. Applications follow the same published process; relevant experience and competence are assessed through structured methods and interviews; conflicts of interest are disclosed; selection criteria and outcomes are documented; and independent oversight hears challenges. Private employers are encouraged to use clear criteria and fair hiring too.`

`Networking can introduce people to an opportunity or mentor. Favoritism begins when a connection replaces qualifications or changes the rules for one candidate. In LebanoTopia, networking helps you find someone to have coffee with—not someone to get a government job.`

### Policy tabs and alternate lists

The tabs are `ACCESS`, `DEVELOPMENT`, and `DIGNITY`. The active tab displays its corresponding list:

- **ACCESS:** `Equal published criteria`; `Structured assessments`; `Conflict disclosures`; `Independent recruitment review`
- **DEVELOPMENT:** `Paid internships`; `Apprenticeships`; `Mentors and career guidance`; `Continuing education`
- **DIGNITY:** `Fair wages and safe work`; `Social security`; `Worker voice`; `Regional jobs and return pathways`

### Education-to-work subsection

**FROM EDUCATION TO BRAIN GAIN**  
**Opportunity should be possible in every region.**

`Paid internships, graduate training, apprenticeships, and university-industry partnerships let young people gain experience without providing unpaid labor disguised as opportunity. Career changes and continued learning help workers adapt; promotions depend on performance and relevant skills. Hospitals, schools, labs, farms, manufacturers, tourism, technology firms, and public offices create work beyond Beirut.`

`Returning Lebanese professionals can find research funding, professional independence, modern workplaces, and international collaboration. Their experience is valuable, but returning does not grant an automatic position or privilege.`

Humor note: `“Your father's political career is not professional experience.” A family name may help someone spell your surname. Nothing more.`

## Page 8 — Infrastructure

### Page metadata

- Route: `/infrastructure`
- Destination label / short label: `Infrastructure` / `Infrastructure`
- Chapter metadata: `07`
- Place: `NATIONAL MOBILITY NETWORK`
- Title: `A country that`
- Subtitle: `actually works.`
- Description: `Reliable power, public transportation, clean water, responsible waste systems, and accessible digital services make everyday life dependable.`
- Coordinates: `CONNECTED REGIONS · PUBLIC SERVICES`

### System choices and selected-system content

Each system button displays the icon and name. Selecting one changes its `NETWORK / 0X` profile.

Profile sequence labels: `NETWORK / 01`, `NETWORK / 02`, `NETWORK / 03`, `NETWORK / 04`, `NETWORK / 05`.

#### 01 — ⚡ Electricity

- Profile heading: `Electricity that works.`
- Descriptor: `Renewable national grid`
- Status: `ENERGY`
- Copy: `Solar, wind where suitable, sustainable hydro, storage, and modern transmission feed a national smart grid. Neighborhood microgrids help keep homes, clinics, and essential services supplied during disruption. Transparent tariffs and independent monitoring make costs and service failures visible.`

#### 02 — ↗ Public transit

- Profile heading: `Public transit that works.`
- Descriptor: `Integrated regional network`
- Status: `IN MOTION`
- Copy: `Electric buses provide urban and rural service; intercity routes connect regional centers, and rail is developed where practical and environmentally responsible. Published schedules, accessible stations, integrated fares, and reliable links to villages, universities, hospitals, and workplaces let people plan their day without a private car.`

#### 03 — ≈ Water

- Profile heading: `Water that works.`
- Descriptor: `Clean water and healthy watersheds`
- Status: `SHARED`
- Copy: `Modern pipes, leak prevention, wastewater treatment, water-quality checks, and sustainable groundwater rules protect water from source to household. Efficient irrigation supports agriculture without treating rivers or aquifers as unlimited. Monitoring and public reporting make contamination and service interruptions actionable.`

#### 04 — ↻ Waste

- Profile heading: `Waste that works.`
- Descriptor: `Collection and circular materials`
- Status: `RECOVERED`
- Copy: `Reliable collection, sorting, recycling, composting, and responsible treatment for industrial and hazardous waste reduce pollution. Producers are responsible for safe disposal of harmful materials; municipalities publish collection plans and enforce dumping rules. Public education supports a system that works beyond a one-day cleanup.`

#### 05 — ⌘ Digital services

- Profile heading: `Digital services that works.`
- Descriptor: `Secure and accessible civic systems`
- Status: `OPEN`
- Copy: `Digital platforms let people request documents, pay fees, follow applications, access public records, and submit complaints. Systems are secure and interoperable, with privacy protections and a clear record of decisions. In-person service and accessible alternatives remain available so digital access never becomes a condition of citizenship.`

### Public service subsection

**PUBLIC SERVICE BY DESIGN**  
**Build the service, maintain it, publish how it performs.**

`Public infrastructure is planned around dependable everyday access, climate resilience, regional connection, and long-term maintenance—not only ribbon-cutting. Service standards and pricing are published, independent audits review contracts and spending, and residents can report a failure and track the response.`

`Infrastructure connects the other systems: transport brings students to campus and workers to jobs; electricity supports clinics, farms, and manufacturers; clean water supports households and food production; digital services make government easier to reach.`

Arrival quote: `“Google Maps gives you an actual arrival time, not an optimistic suggestion.” Generator subscriptions belong in history books. The sea is not a national garbage disposal system.`

## Page 9 — Healthcare

### Page metadata

- Route: `/healthcare`
- Destination label / short label: `Healthcare` / `Healthcare`
- Chapter metadata: `08H`
- Place: `PUBLIC HEALTH NETWORK · ALL REGIONS`
- Title: `Health is`
- Subtitle: `not a luxury.`
- Description: `Universal primary, hospital, emergency, preventive, and mental healthcare protect people from being priced out of treatment.`
- Coordinates: `CARE · PREVENTION · DIGNITY`

### Service choices and selected-care content

Each service tab displays its number and name. Selecting one changes its `CARE PATHWAY / 0X` card.

Profile sequence labels: `CARE PATHWAY / 01`, `CARE PATHWAY / 02`, `CARE PATHWAY / 03`, `CARE PATHWAY / 04`, `CARE PATHWAY / 05`, `CARE PATHWAY / 06`.

#### 01 — Primary care

- Status: `PREVENTION · FIRST CONTACT`
- Copy: `Community clinics provide routine care, vaccination, screening, nutrition guidance, early diagnosis, and referral to specialists. A nearby primary-care team helps people manage chronic conditions before they become emergencies.`

#### 02 — Hospitals & emergencies

- Status: `PUBLIC HOSPITALS · URGENT CARE`
- Copy: `Public hospitals, emergency services, diagnostic equipment, adequate staffing, and clinical referral networks serve urban and rural communities. Regional facilities connect to specialist teams so urgent treatment is not dependent on a journey to Beirut.`

#### 03 — Financing

- Status: `UNIVERSAL ACCESS · FINANCIAL PROTECTION`
- Copy: `Public financing and social protection pool the cost of essential care, while regulated providers follow transparent service and billing rules. Contributions are organized according to ability to pay; people can seek essential treatment without catastrophic bills or loss of access because of income.`

#### 04 — Medication

- Status: `ESSENTIAL MEDICINES · QUALITY CONTROL`
- Copy: `Transparent medicine prices, reliable procurement, quality testing, and monitored supply chains make essential medicines available. Public purchasing is audited to reduce favoritism and shortages; local research or production can be developed where it is viable and safe.`

#### 05 — Mental health & rehabilitation

- Status: `WHOLE-PERSON CARE`
- Copy: `Mental healthcare, maternal and child services, rehabilitation, and long-term support form part of healthcare rather than optional add-ons. Confidentiality, trained professionals, and community-care connections make it easier to seek help without stigma.`

#### 06 — Research & innovation

- Status: `UNIVERSITIES · HOSPITALS · RESEARCH`
- Copy: `Hospitals and universities collaborate on clinical research, biomedical engineering, medical technology, and carefully evaluated uses of AI. New tools are assessed for safety, fairness, privacy, and real benefit before they shape clinical decisions.`

### Care-delivery subsection

**HOW CARE IS DELIVERED**  
**A person's bank account does not decide whether treatment is possible.**

`Public hospitals and community centers provide primary, emergency, specialist, preventive, maternal, child, mental-health, and rehabilitation services. Regional referral networks coordinate care; secure records support continuity while privacy rules protect patients.`

`Public funding and social protection guard households against unaffordable medical costs. Transparent medicine procurement and billing rules are independently audited. Public reporting, patient complaint channels, and professional standards help identify poor service and correct it rather than leaving patients without recourse.`

Connection note: `EDUCATION AND EMPLOYMENT CONNECTION` · `Public universities train healthcare workers; paid supervised pathways bring graduates into hospitals and community clinics in every region.`

## Page 10 — Environment

### Page metadata

- Route: `/environment`
- Destination label / short label: `Environment` / `Environment`
- Chapter metadata: `08`
- Place: `CEDAR BIOSPHERE · NORTH LEBANON`
- Title: `A living land`
- Subtitle: `held in common.`
- Description: `Cedar forests, mountain springs, fertile soil, rivers, and Mediterranean coastlines are protected national inheritance—not disposable inputs to growth.`
- Coordinates: `FOREST · WATER · SOIL · SEA`

### Ecosystem choices and selected-ecosystem content

Each selector displays its two-digit number, habitat name, and `↗`. Selecting one changes the `ECOSYSTEM 0X` profile.

#### 01 — Cedar forests

- Profile label: `ECOSYSTEM 01 · NATIVE SPECIES & FOREST RESTORATION`
- Heading: `Cedar forests`
- Copy: `Long-term stewardship protects cedar forests and other native species, prevents illegal logging, manages fire risk, restores damaged habitat, and gives biodiversity space to recover.`

#### 02 — Rivers & watersheds

- Profile label: `ECOSYSTEM 02 · WATER QUALITY & WATERSHED CARE`
- Heading: `Rivers & watersheds`
- Copy: `River restoration, pollution monitoring, wastewater treatment, and watershed protection keep water healthier from mountain source to coastline. Efficient irrigation and public water conservation protect communities and farms.`

#### 03 — Agricultural land

- Profile label: `ECOSYSTEM 03 · SOIL, FARMS & LOCAL FOOD`
- Heading: `Agricultural land`
- Copy: `Land protections limit uncontrolled development on productive soil. Research and farmer support encourage efficient irrigation, responsible pesticide use, soil regeneration, and climate adaptation while keeping food production connected to the local economy.`

#### 04 — Mediterranean coast

- Profile label: `ECOSYSTEM 04 · MARINE LIFE & PUBLIC BEACHES`
- Heading: `Mediterranean coast`
- Copy: `Wastewater treatment, marine pollution enforcement, sustainable fisheries, and responsible coastal construction protect sea life. Beaches remain public places, not private substitutes for a national environmental policy.`

#### 05 — Cities & reserves

- Profile label: `ECOSYSTEM 05 · GREEN PLACES & RESPONSIBLE BUILDING`
- Heading: `Cities & reserves`
- Copy: `Protected natural areas support biodiversity and thoughtful ecotourism. Cities add green space, walkable streets, public transport, efficient buildings, and accountable construction rules instead of expanding without regard to residents or ecosystems.`

### Ecological-development subsection

**DEVELOPMENT WITHIN ECOLOGICAL LIMITS**  
**Protect the resources future livelihoods depend on.**

`Environmental review, public monitoring, and enforceable land, water, and coastal rules shape development before damage happens. Companies and individuals answer for pollution or habitat destruction; independent inspectors publish evidence, courts can require restoration or penalties, and residents can report harm.`

`Healthy watersheds support reliable water and agriculture. Productive soil supports food processing and rural jobs. Living coasts support communities and sustainable tourism. Nature protection is therefore part of economic planning, public health, and regional development—not a luxury after growth.`

Visible environmental stat labels:

- `RESTORE` / `FORESTS`
- `PROTECT` / `WATER`
- `REGENERATE` / `SOIL & SEA`

Humor note: `The Mediterranean Sea is not a national garbage disposal system.`

## Source notes / ambiguity

- `ScenePanel` clearly maps the five active components listed above. `src/App.tsx` also defines unused legacy panel variants with differing choices and wording; those are intentionally not treated as page content here.
- The `chapter` metadata is not the same as the visible scene number: Healthcare is marked `08H`, Environment `08`, while their visible scene positions are `09 / 16` and `10 / 16` respectively.
- The healthcare scene metadata points to the education image asset (`05_education_university.jpg`), but the active `VisualScene` sets `use3D = true` and renders its 3D healthcare scene instead; therefore that asset contributes no visible page wording in this mapping.
