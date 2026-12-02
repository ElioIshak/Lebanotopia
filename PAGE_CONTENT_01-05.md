# LebanoTopia — Page Content Inventory 01–05

Verbatim inventory of the user-facing text in the active routes for pages 1–5, transcribed from `src/App.tsx`. Prose is formatted for readability; wording and punctuation are preserved. Bracketed notes describe what changes when an interactive choice is made and are not page copy.

## Rendering scope and shared interface

The active `ScenePanel` switch renders these components:

| Page | Route | Active content component(s) |
|---|---|---|
| 01 · Home | `/` | `HomeExperience` |
| 02 · Explore Lebanon | `/explore-lebanon` | `ExplorePanel` |
| 03 · Constitution | `/constitution` | `ConstitutionPanel` and `ConstitutionSatire` |
| 04 · Government & Parliament | `/government` | `GovernmentPanel` and `GovernmentSatire` |
| 05 · Education | `/education` | `EducationExperience` |

The page-specific text below is combined with this shared interface on each of the five routes.

### Persistent top bar

- **Brand:** `✳ LEBANOTOPIA` / `THE REPUBLIC OF CEDARS`
- **Location indicator:** `YOU ARE HERE` followed by the current page’s place label, then `·` and its page count (`01 / 16` through `05 / 16`).
- **Network status:** `CITIZEN NETWORK` · `ONLINE`
- **Destinations button:** `DESTINATIONS` · `⌘ K` · `+`

### Page heading and scene labels

The heading displays `✳` followed by the page’s place label, then its title and italic subtitle. It is followed by the page description and a status line:

- `LOCATION SYNCED · 01 / 16` on Home
- `LOCATION SYNCED · 02 / 16` on Explore Lebanon
- `LOCATION SYNCED · 03 / 16` on Constitution
- `LOCATION SYNCED · 04 / 16` on Government & Parliament
- `LOCATION SYNCED · 05 / 16` on Education

The visual scene also displays the page’s coordinate/location string followed by `↗`, and a lower strip reading `WORLD SIMULATION · LIVE` and `SCENE 01 / 16`, `SCENE 02 / 16`, `SCENE 03 / 16`, `SCENE 04 / 16`, or `SCENE 05 / 16` for the corresponding page. While the 3D scene is loading, its fallback reads `CALIBRATING 3D WORLD`.

### Direction controls and navigation dock

The direction controls show `←` with `PREVIOUS`, and `NEXT` with `→`, around `TRAVEL LOG [page number] — 16`. Their visible short labels and accessible button names (`Go to [destination label]`) are:

| Page | Previous | Previous button name | Next | Next button name |
|---|---|---|---|---|
| 01 · Home | `FINALE` | `Go to Would you stay?` | `REGIONS` | `Go to Explore Lebanon` |
| 02 · Explore Lebanon | `HOME` | `Go to Welcome to the Republic` | `CHARTER` | `Go to Constitution` |
| 03 · Constitution | `REGIONS` | `Go to Explore Lebanon` | `GOVERNMENT` | `Go to Government & Parliament` |
| 04 · Government & Parliament | `CHARTER` | `Go to Constitution` | `EDUCATION` | `Go to Education` |
| 05 · Education | `GOVERNMENT` | `Go to Government & Parliament` | `ECONOMY` | `Go to Economy` |

The dock reads `REPUBLIC NETWORK` · `2126`, displays numbered quick-destination buttons `01` through `16`, and ends with `DIFFERENT ROOTS · ONE HOMELAND`. The quick-destination buttons have accessible names and hover titles matching the destination labels listed below. The navigation region’s accessible name is `Quick destination selection`.

### Destinations menu (opened with the Destinations button)

- Eyebrow: `THE REPUBLIC OF CEDARS · DESTINATIONS`
- Heading: `Choose your next waypoint.`
- Close control: `× ESC` (accessible name: `Close destinations`)
- Destination buttons, numbered in order:
  - `01` · `Welcome to the Republic` · `↗`
  - `02` · `Explore Lebanon` · `↗`
  - `03` · `Constitution` · `↗`
  - `04` · `Government & Parliament` · `↗`
  - `05` · `Education` · `↗`
  - `06` · `Economy` · `↗`
  - `07` · `Employment` · `↗`
  - `08` · `Infrastructure` · `↗`
  - `09` · `Healthcare` · `↗`
  - `10` · `Environment` · `↗`
  - `11` · `Lebanese Identity` · `↗`
  - `12` · `Philosophical Foundations` · `↗`
  - `13` · `Challenges` · `↗`
  - `14` · `Citizenship` · `↗`
  - `15` · `National Participation` · `↗`
  - `16` · `Would you stay?` · `↗`
- Menu footer: `DIFFERENT ROOTS. ONE HOMELAND.` · `FICTIONAL CIVIC SIMULATION · 2126`

`⌘ K` is the displayed shortcut for opening/closing the destinations menu; the keyboard handler also accepts Ctrl+K. Left and right arrow keys navigate to the previous and next scene when focus is not in an interactive control.

Pressing Escape closes the destinations menu.

---

## 01 · Home

### Page metadata

- **Route:** `/`
- **Navigation label:** `Welcome to the Republic`
- **Short navigation label:** `Home`
- **Place:** `BEIRUT · MEDITERRANEAN COAST`
- **Title:** `Welcome to 2126.`
- **Subtitle:** `The Lebanon we never had.`
- **Description:** `A country once considered impossible: a Lebanon that kept its identity and changed how it was organized, so ordinary people could live well without having to be perfect.`
- **Coordinates:** `33° 53′ N / 35° 30′ E`

### Opening quotation

`THE REPUBLIC OF CEDARS · 2126`

> “Welcome to the year 2126. A country that was once considered impossible, a country that people dreamed of leaving, and a country that eventually gave them a reason to stay. Welcome to LebanoTopia.”

### Interactive tabs — The transformation

The tab buttons are `WHAT WE KEEP`, `WHAT WE CHANGE`, and `WHAT WE BELIEVE`. The initial selection is `WHAT WE KEEP`. Selecting one changes the feature below; its label is `THE TRANSFORMATION / 01`, `/ 02`, or `/ 03` respectively.

**WHAT WE KEEP**

Mountains, coastline, villages, food, hospitality, traditions, languages, humor, and cultural and religious diversity stay Lebanese. Modernization does not require abandoning the places and practices that make this country home.

**WHAT WE CHANGE**

Sectarian allocation of public power, inherited access, wasta in recruitment, unequal education, fragile infrastructure, and forced emigration are replaced with fair rules, public investment, and ways to hold institutions accountable.

**WHAT WE BELIEVE**

We are not trying to create perfect people. We are trying to create a society in which ordinary people can live well even when they are imperfect—and institutions can recognize and correct mistakes.

### A COUNTRY THAT WORKS FOR ORDINARY PEOPLE

**Heading:** `The daily difference is made by fair, dependable systems.`

- ✳ Your opportunities are not determined by your family name.
- ✳ Your education does not depend on your financial situation.
- ✳ Your employment does not depend on political connections.
- ✳ Your healthcare is not a privilege reserved for those who can afford it.
- ✳ Your electricity does not depend on a private generator subscription.
- ✳ Your political identity does not determine your rights.
- ✳ Your future is not automatically somewhere else.

### Founding principles

01. **Equality** — Every person has equal dignity and equal protection under the law. Identity, belief, region, gender, or family name never determine a person's rights.
02. **Education** — Learning is a right throughout life. Public education and research open pathways to knowledge, work, and participation.
03. **Meritocracy** — Skills and experience determine what a person is qualified to do—not their worth, status, or entitlement to more rights.
04. **Collective responsibility** — Public institutions and citizens share responsibility for common goods, fair decisions, and repairing harm.
05. **Sustainability** — The land, sea, water, and biodiversity are held in trust for people living now and those who come after.

### NOT ONE HEROIC REFORM

**Heading:** `A multigenerational transformation, with no magic switch.`

Education and public participation create pressure for change; transparent institutions make it possible to see whether rules are followed; investment connects regions; a diversified economy funds public services; environmental protections preserve the land those livelihoods depend on. Generations of people build and maintain these systems. The Republic remains imperfect, but it can identify failures, hear citizens, correct decisions, and repair harm.

Different responsibilities do not imply different human worth. A doctor, teacher, engineer, farmer, president, construction worker, cleaner, and technician contribute in different ways; each deserves equal dignity.

### National motto

`THE NATIONAL MOTTO`

**Different roots.**  
*One homeland.* `✳`

### Interactive opening question

`AN OPENING QUESTION`

**What would make you stay in Lebanon?**

Choices: `Dignity` · `Opportunity` · `Security` · `Belonging`

Selecting a choice displays:

> In this imagined Lebanon, **[selected choice in lowercase]** is a public promise built through institutions—not a favor someone has to earn.

The CTA is `ENTER THE REPUBLIC ↗` and opens Explore Lebanon.

---

## 02 · Explore Lebanon

### Page metadata

- **Route:** `/explore-lebanon`
- **Navigation label:** `Explore Lebanon`
- **Short navigation label:** `Regions`
- **Place:** `LEBANON · REGIONAL ATLAS`
- **Title:** `Many landscapes.`
- **Subtitle:** `One shared home.`
- **Description:** `Lebanon is not Beirut alone. Follow the coast, cross the mountain spine, and explore regions whose different strengths all belong to the national future.`
- **Coordinates/location:** `EASTERN MEDITERRANEAN · REGIONAL ATLAS`

### Interactive region choices

The five selector buttons display `N`, `M`, `B`, `V`, and `S`; their accessible names are `Explore North Lebanon`, `Explore Mount Lebanon`, `Explore Beirut`, `Explore Bekaa`, and `Explore South Lebanon`. The initial selection is North Lebanon. Selecting a button changes the selected region’s number, city label, heading, note, and regional strengths/work. The visual scene focus changes with the selection as well.

#### Region 01 · North Lebanon

- **Selected-region label:** `REGION 01 · TRIPOLI · CHEKKA · ANFEH · AMIOUN · BSHARRI`
- **City label:** `TRIPOLI · CHEKKA · ANFEH · AMIOUN · BSHARRI`
- **Region heading:** `North Lebanon`
- **Regional strengths, not regional limits:** `Olives · Food processing · Maritime work · Heritage and mountain tourism`
- **Note:** Tripoli, Chekka, Anfeh, Amioun, Bsharri, and surrounding villages connect historic coastal life, olive-growing communities, food production, and mountain heritage. Regional investment strengthens these livelihoods without requiring every town to become the same kind of place.

#### Region 02 · Mount Lebanon

- **Selected-region label:** `REGION 02 · MOUNTAIN COMMUNITIES · FOREST VILLAGES`
- **City label:** `MOUNTAIN COMMUNITIES · FOREST VILLAGES`
- **Region heading:** `Mount Lebanon`
- **Regional strengths, not regional limits:** `Sustainable tourism · Forest protection · Small businesses · Heritage`
- **Note:** Mountain communities shape forest stewardship, sustainable construction, cultural heritage, and year-round tourism. Transport, training, and local services make it possible to work in the mountains without being cut off from the rest of Lebanon.

#### Region 03 · Beirut

- **Selected-region label:** `REGION 03 · BEIRUT · THE CENTRAL URBAN REGION`
- **City label:** `BEIRUT · THE CENTRAL URBAN REGION`
- **Region heading:** `Beirut`
- **Regional strengths, not regional limits:** `Research · AI · Higher education · Creative industries`
- **Note:** Beirut remains an important civic, research, cultural, financial, and administrative center. It is connected to universities, labs, and international partners, but no longer monopolizes opportunity: regional campuses, services, and employers carry knowledge and work across the country.

#### Region 04 · Bekaa

- **Selected-region label:** `REGION 04 · THE INLAND VALLEY`
- **City label:** `THE INLAND VALLEY`
- **Region heading:** `Bekaa`
- **Regional strengths, not regional limits:** `Agriculture · Water management · Food science · Processing`
- **Note:** The Bekaa's agricultural knowledge supports modern food production, research, efficient irrigation, and processing close to where crops are grown. Soil and water protections keep productivity from exhausting the land it depends on.

#### Region 05 · South Lebanon

- **Selected-region label:** `REGION 05 · SOUTHERN TOWNS · THE COAST`
- **City label:** `SOUTHERN TOWNS · THE COAST`
- **Region heading:** `South Lebanon`
- **Regional strengths, not regional limits:** `Olives · Citrus · Coastal life · Local enterprise`
- **Note:** Olive and citrus growers, coastal communities, local manufacturers, and heritage keep their distinct character while gaining access to transport, training, investment, and marine protection.

### ONE NATIONAL NETWORK

**Heading:** `A citizen should not have to move to Beirut for a basic opportunity.`

Reliable public transport and modern roads link villages, towns, regional universities, training centers, hospitals, and employers. Digital infrastructure lets people reach services from home; decentralized investment places jobs and public administration closer to the people they serve.

Each region develops according to its own landscape and knowledge. Specialization is an invitation to invest locally, not a rule that locks people into one occupation or makes one region dependent on another.

### Regional network label

`CEDAR REGIONAL NETWORK`  
`VILLAGES · CITIES · UNIVERSITIES · CLINICS`

### Closing note

Lebanon's regions are not peripheral areas waiting for development. They are essential contributors to the country's future.

---

## 03 · Constitution

### Page metadata

- **Route:** `/constitution`
- **Navigation label:** `Constitution`
- **Short navigation label:** `Charter`
- **Place:** `THE FOUNDING ARCHIVE`
- **Title:** `A promise,`
- **Subtitle:** `made enforceable.`
- **Description:** `A living charter names citizens’ rights, limits public power, and gives people practical ways to challenge institutions when the promise is broken.`
- **Coordinates/location:** `VOLUME I · RIGHTS & RESPONSIBILITIES`

### Interactive constitutional principles

The five numbered principle buttons select a foundation definition. The selected foundation is shown under `FOUNDATION 01` through `FOUNDATION 05`. The initial selection is Equality.

01. **Equality** — Every person has equal dignity and equal protection under the law. Identity, belief, region, gender, or family name never determine a person's rights.
02. **Education** — Learning is a right throughout life. Public education and research open pathways to knowledge, work, and participation.
03. **Meritocracy** — Skills and experience determine what a person is qualified to do—not their worth, status, or entitlement to more rights.
04. **Collective responsibility** — Public institutions and citizens share responsibility for common goods, fair decisions, and repairing harm.
05. **Sustainability** — The land, sea, water, and biodiversity are held in trust for people living now and those who come after.

### Interactive article carousel

The article display reads `ARTICLE 01 / 10` through `ARTICLE 10 / 10`. Buttons display `←` and `→` and have accessible names `Previous constitutional article` and `Next constitutional article`; they cycle through the articles. The initial article is Article 01.

#### Equal citizenship

Every citizen is equal before the law. Family background, wealth, religion, political affiliation, public office, and social standing confer no additional legal rights or public-service priority. Courts and service agencies must give reasons for decisions and provide a route to appeal discrimination.

#### Public office is a responsibility

An elected or appointed office is a time-limited public trust, not inherited property or a source of personal superiority. Officials must disclose conflicts, explain decisions, observe lawful limits, and answer to independent review while in office and after it.

#### Equal human dignity

Education, profession, income, and leadership duties never measure a person's human worth. Specialized qualifications can establish readiness for a particular task; they cannot justify treating a doctor, teacher, farmer, cleaner, engineer, president, or construction worker as more or less deserving of dignity.

#### Equal access to opportunity

Education, employment, healthcare, justice, and public services must be accessible through fair, published rules. Need-based support addresses barriers such as cost, disability, or distance; it is reviewed transparently so assistance reaches people who need it without becoming a political favor.

#### Freedom of belief

Every person may practice a religion, change beliefs, express a belief, or have no religious affiliation. The state protects religious and non-religious life equally; public office, citizenship, and access to services are not allocated by religious identity.

#### Transparency and accountability

Budgets, procurement decisions, recruitment criteria, public appointments, and institutional performance are open to public scrutiny, subject only to narrow protections such as personal privacy. Public authorities must answer information requests, publish records in usable formats, and correct the record when it is wrong.

#### Independent justice

Courts decide cases without political direction and apply the same law to residents and officials. Transparent judicial appointments, protected tenure, published judgments, fair hearings, and review of government action make this independence practical rather than ceremonial.

#### Environmental responsibility

Forests, rivers, watersheds, agricultural land, coastline, and biodiversity are a shared inheritance. Public and private development must assess environmental impacts, respect enforceable limits, restore harm where possible, and account for the rights of future generations.

#### Public participation

Citizens may vote, organize, report wrongdoing, attend public meetings, submit proposals, and take part in consultations and citizens' assemblies. Government must publish responses explaining which proposals it adopts, changes, or declines and why.

#### No inherited public position

No political appointment, elected office, or public job passes from parent to child. Vacancies use published descriptions and qualifications, open applications, conflict disclosures, documented assessment, independent oversight, and a route to challenge an irregular process.

### A RIGHT NEEDS A REMEDY

**Heading:** `A constitution matters only when people can enforce it.`

In the Republic of Cedars, a citizen may challenge an unconstitutional rule in an independent court. Courts can suspend its application, require a lawful remedy, and publish the reasons for their judgment. Public officials must comply; appeal and review procedures are public and time-bounded.

### THE ENFORCEMENT SYSTEM

Constitutional review · independent courts · anti-corruption investigations · open public audits · protected press freedom · whistleblower safeguards · transparent appointments · proportionate term limits · removal procedures for abuse of office.

### SATIRICAL APPENDIX · NATIONAL PRINCIPLES

- Electricity works 24/7. Generator subscriptions belong in history textbooks.
- Children will ask their grandparents what generator subscriptions were.
- Wasta may arrange coffee, not a government position.
- Political promises are not achievements.
- Public transportation follows a schedule. Waiting 45 minutes is not a cultural tradition.
- A pothole is a problem to repair, not a permanent geographical landmark.
- The Mediterranean Sea is not a national garbage disposal system.

---

## 04 · Government & Parliament

### Page metadata

- **Route:** `/government`
- **Navigation label:** `Government & Parliament`
- **Short navigation label:** `Government`
- **Place:** `THE PEOPLE'S HOUSE · OPEN SESSION`
- **Title:** `Power is held`
- **Subtitle:** `in public trust.`
- **Description:** `Parliament makes law and scrutinizes government. Public appointments require competence. The president is a citizen with more responsibilities—not more rights.`
- **Coordinates/location:** `ASSEMBLY SESSION · 2126`

### Interactive government views

The four view buttons are `PARLIAMENT`, `APPOINTMENTS`, `THE PRESIDENCY`, and `INTEGRITY`. The initial selection is `PARLIAMENT`. Selecting a view changes the heading and explanatory text under `HOW THE SYSTEM WORKS · 01` through `· 04`. The Parliament view also shows the illustrative committee question and response controls.

#### PARLIAMENT · Open legislative work

Citizens elect parliament to pass laws, approve the national budget, question ministers, review policy, represent regional interests, and protect constitutional rights. Hearings and votes are public by default; members disclose financial interests and give reasons for important decisions.

Political authority comes from citizenship, not sectarian allocation. Religious communities keep freedom and protection, while no faith determines who may represent the public or what rights a citizen receives.

##### ILLUSTRATIVE COMMITTEE QUESTION · NOT A NATIONAL POLL

**Should qualified graduates have access to paid research fellowships?**

Response buttons:

- `+` · `SUPPORT` · `RESPOND`
- `○` · `ABSTAIN` · `RESPOND`
- `−` · `OPPOSE` · `RESPOND`

No feedback appears before a response is selected. After choosing a response, that button’s final label changes from `RESPOND` to `RECORDED`. The feedback reads:

> Your response has been recorded for this local demonstration. It is not a national poll or official public vote.

#### APPOINTMENTS · Relevant qualifications

Public vacancies and ministerial roles use published criteria, open applications, structured assessment, conflict disclosures, and independent recruitment oversight. Relevant education or professional qualifications, practical experience, judgment, integrity, leadership, and accountability all matter; a degree by itself does not make someone a good leader.

Health leadership may draw on medicine, public health, administration, or policy; education on teaching, academic leadership, or administration; finance on economics and public financial management; energy on engineering and energy policy; environment on environmental science or policy. These are examples of relevant backgrounds, not one compulsory degree. Ministers work with qualified teams and answer to parliament.

> “Your CV matters more than your family tree.” A relative's political career is not professional experience.

#### THE PRESIDENCY · Responsibility, not privilege

The president must demonstrate leadership, constitutional knowledge, public-service experience, integrity, and sound judgment. The president coordinates the lawful work of government, represents the republic, and remains subject to ordinary law, public-service rules, legislative oversight, and accountable terms.

Security can respond to a genuine threat but must be proportionate and justified. Office does not entitle anyone to unnecessary convoys, road closures, special queues, or preferential service. The president is a citizen with additional responsibilities—not a citizen with additional human worth.

> “The president still has to wait for his coffee.” Breaking news: the president has been spotted buying his own coffee.

#### INTEGRITY · Prevention and accountability

Corruption is treated as an incentive and enforcement problem, not solved by hoping officials become virtuous. Contracts and bids are published; spending is independently audited; asset and conflict-of-interest disclosures are reviewed; and recruitment records explain how a candidate was selected.

Independent investigators can follow protected reports, examine misuse of public money, and refer evidence to independent courts. Whistleblowers receive protection against retaliation. Press freedom and usable public records let citizens check the institution's account against its actions.

Citizens vote, submit proposals, attend consultations and public meetings, review performance reports, question representatives, and take part in local decisions.

### Satirical lines

The active `GovernmentPanel` satire block reads:

- “The parliament is no longer a family business.”
- “Having a famous surname does not count as a university degree.”
- “Your job title may change, but your place in the queue does not.”

The separately mounted `GovernmentSatire` block reads:

- “Having a famous surname does not count as a university degree.”
- “Your job title may change, but your place in the queue does not.”
- “The president still has to wait for his coffee.”
- Breaking news: The president has been spotted buying his own coffee.

The surname and queue lines therefore appear twice on the page. The president/coffee lines also appear in the Presidency view above.

---

## 05 · Education

### Page metadata

- **Route:** `/education`
- **Navigation label:** `Education`
- **Short navigation label:** `Education`
- **Place:** `CEDAR UNIVERSITY · MOUNT LEBANON`
- **Title:** `Knowledge is`
- **Subtitle:** `a public right.`
- **Description:** `Public schools, affordable universities, research, and respected vocational pathways make learning possible in every region and throughout life.`
- **Coordinates/location:** `LEARN · RESEARCH · CONTRIBUTE`

### Quote

> “Knowledge is a right.  
> *It is not a measure of human worth.*”

### Interactive education areas

The six area buttons display `01`–`06`, the area name, and `↗`. The initial area is Public schools. Selecting one changes the area label and explanatory paragraph under its matching uppercase detail label.

#### Area 01 · Public schools

**SCHOOLS · EVERY REGION**

Strong public schools provide qualified teachers, safe classrooms, accessible learning materials, and support for students with disabilities. Funding follows transparent needs-based rules so a student's address or family income does not decide whether they can continue learning.

#### Area 02 · Universities

**PUBLIC UNIVERSITY · AFFORDABLE ACCESS**

Public universities receive sustained funding for academic staff, libraries, research facilities, laboratories, scientific equipment, and digital learning. Regional campuses, student housing, and accessible transport reduce the pressure to relocate to Beirut.

#### Area 03 · Research

**MEDICINE · AI · ENGINEERING · SCIENCE**

Universities fund research in medicine and biomedical engineering, artificial intelligence, software, cybersecurity, biotechnology, agriculture, environmental science, engineering, social sciences, and humanities. Students can take part in research before graduation.

#### Area 04 · Libraries

**OPEN COLLECTIONS · ACADEMIC STAFF**

Digital and print collections, qualified faculty, modern laboratories, and research partnerships support independent inquiry. Universities work with hospitals, companies, research institutes, and international institutions without giving sponsors control over academic findings.

#### Area 05 · Student support

**HOUSING · TRANSPORT · FINANCIAL AID**

Need-based grants, achievement scholarships, affordable housing, accessible transport, disability support, and transparent tuition policies prevent cost from pushing students out of school.

#### Area 06 · Vocational learning

**SKILLED TRADES · PAID APPRENTICESHIPS**

Modern technical schools prepare electricians, mechanics, agricultural specialists, craftspeople, construction workers, healthcare technicians, and manufacturing professionals using current equipment, supervised placements, and recognized credentials.

### Interactive learning-path tabs

The four buttons are `PUBLIC SCHOOL`, `UNIVERSITY`, `VOCATIONAL`, and `RESEARCH`. The initial path is `PUBLIC SCHOOL`. Selecting one changes the text under `ACCESS POLICY · [selected path]`.

#### PUBLIC SCHOOL

Public education is a public investment. Adequate staffing, materials, counselling, accessibility, and regional transport create strong schools; financial support is allocated by transparent need, not political connection.

#### UNIVERSITY

Public universities offer affordable study and research infrastructure. Private universities follow transparent quality, admissions, and fee regulations; students receive clear information and financial aid based on need and academic achievement.

#### VOCATIONAL

Accredited technical programs combine classroom learning, practical skill, paid apprenticeships, and recognized qualifications. A university degree is not the only respected way into a profession.

#### RESEARCH

Research funding, laboratories, academic independence, and international partnerships support new knowledge. Students are encouraged to question sources, test evidence, debate ideas, and connect their work to public needs.

### HOW LEARNING CONNECTS TO WORK

**Heading:** `Develop abilities; do not rank people's worth.`

Critical thinking, debate, experimentation, collaboration, civic responsibility, and practical problem-solving sit alongside subject knowledge. Paid internships, career guidance, research projects, and employer partnerships connect learning to the economy. Vocational and academic paths receive professional respect because society needs different skills.

Education can qualify someone to perform specialized work. It does not make a graduate more deserving of dignity than someone without a university degree. This distinction echoes Plato's concern with education and Al-Farabi's concern for intellectual and moral development, while rejecting social superiority based on education.

### Satirical lines

- Parents no longer need to sell a kidney to pay university tuition.
- Your university admission depends on your abilities, not your bank account.
- Student loans are no longer a family inheritance.
- Students leave for the experience, not because they cannot afford to study at home.

---

## Source notes / ambiguities

- `ScenePanel` actively routes Home and Education to `HomeExperience` and `EducationExperience`; the similarly named `HomePanel` and `EducationPanel` later in `App.tsx` are legacy variants and are not included here. Other legacy page panels are likewise not included.
- `VisualScene` sets `use3D = true`, so its old conditional 2D overlays (including `LebanonMap`, `HomeMotion`, `CampusMotion`, and their decorative text labels) are not rendered. The active 3D scenes for these pages contain no readable lettering; the actual visible labels are the HTML interface and page content inventoried above.
- `GovernmentPanel` receives vote counts and the initial state contains `yes: 58`, `abstain: 12`, and `no: 30`, but those counts are not rendered in the active component. The visible interaction is the committee question, the three response choices, the selected `RECORDED` label, and the local-demonstration feedback quoted above; it is explicitly not presented as a national poll.
- The Government satire is rendered alongside the panel, while the Presidency view repeats its coffee joke. Both occurrences are retained in the inventory.
