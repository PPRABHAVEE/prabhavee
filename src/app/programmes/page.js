import { BadgeIndianRupee, BookOpen, CalendarDays, ClipboardCheck, Download, Handshake, Info, Ticket, Users } from "lucide-react";
import PageIntro from "@/components/site/PageIntro";
import CtaBand from "@/components/site/CtaBand";
import ProgrammeTabs from "@/components/programmes/ProgrammeTabs";
import { ApplyPanel, ContactLinks, RegisterButton } from "@/components/programmes/Parts";
import { LinkedInIcon } from "@/components/site/Icons";
import { pageMeta } from "@/lib/meta";
import { INITIATIVE, VALUES, INTERSECTION, ENGAGEMENTS, CALENDAR, INVITED, PARTICIPANTS, FEES, BENEFIT_ROWS, OPEN_REGISTRATION, FORMS, PARTNERS } from "@/content/programmes";

export const metadata = pageMeta(INITIATIVE.name, "Safe Workplaces, Responsible Global Supply Chains: the 2027 annual programme of P/ PRABHAVEE, with membership, fees, calendar and registration.", "/programmes");

const Head = ({ eyebrow, title, children }) => (
  <div className="sec-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{children ? <p>{children}</p> : null}</div>
);

const ABOUT = (
  <>
    <Head eyebrow="Why this initiative?" title="From compliance to institutional capacity.">From workplace safety to supply-chain accountability.</Head>
    <div className="pg-prose">
      <p>Workplace dignity cannot be achieved through corporate policies and statutory compliance alone. It requires effective institutions, accessible grievance mechanisms, and accountability extending across all workplaces and supply chains. Through this initiative, we seek to shift the conversation beyond: <em>“whether businesses have policies and compliance mechanisms”</em> towards <em>“whether employees—particularly women in supplier facilities, retail outlets and contractor-managed workplaces can actually access safe, dignified and accountable working environments.”</em></p>
      <p><em>Are workplace risks assessed differently for women on production lines, in warehouses and at retail outlets?</em></p>
      <p>An internal committee is a statutory mechanism under Indian law. The proviso to sub-section (1) of section 4 of the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 states that an <em>employer of a workplace</em> must constitute, by an order in writing, internal committees at all administrative units and offices located at different places. While operational-level grievance mechanisms under the UN Guiding Principles on Business and Human Rights (UNGPs) have a broader human rights framework, the prevention of sexual harassment of women at workplace internal committees and available corporate-level grievance mechanisms can be examined as part of a wider institutional accountability framework —<em>deliberations are still quite low and nascent.</em></p>
      <p><span className="pg-underline">PoSH beyond corporate office</span> – <em>“availability of legal mechanisms, corporate-level and operational-level grievance mechanisms should complement each other, and not be treated as interchangeable”</em>. This initiative bridges the gap between corporate human rights commitments implemented through policies and statutory compliance extended to all <b>“workplaces”</b>: <em>offices, units, facilities, establishments, undertakings, and others as mandated by the statute</em>, implemented by factory managers, IC members, HR teams of retail outlets, practitioners, supplier representatives and other workplace stakeholders.</p>
      <p>The {INITIATIVE.name} <em>connects workplace-level mechanisms with the wider responsibility of businesses</em> to respect human rights across their value chains. The annual programme offers professional capacity-building programmes, ToT, expert consultations, industry conversations on workplace practices, and an annual workplace roundtable. The programme examines policy and institutional readiness, gender-responsive workplace risk assessments, and the representation and effectiveness of internal committees, workplace policies, and implementation gaps.</p>
      <p>The initiative brings together professionals, practitioners, and consultants working with businesses, companies, organisational leadership, and diverse institutional stakeholders working at the intersection of:</p>
    </div>
    <ol className="pg-three">{INTERSECTION.map((x, i) => <li key={x}><span aria-hidden="true">0{i + 1}</span>{x}</li>)}</ol>

    <h2 className="pg-sub">About the Programme</h2>
    <div className="pg-prose">
      <p>{INITIATIVE.programme} is a multi-stakeholder action advancing safe, equitable and accountable workplaces through professional learning, institutional capacity building, collaboration and policy engagement.</p>
      <p>The programme bridges workplace governance and supply-chain accountability by bringing together corporate professionals, internal committee members, consultants, labour rights practitioners, manufacturers, brands, exporters, sustainability leaders, and supply-chain stakeholders. It goes beyond the prevention of sexual harassment of women at the workplace and applies a gender lens to translating labor, worker, and employee rights and human rights commitments into effective institutional practices, strengthening grievance mechanisms, and human rights due diligence (HRDD) practice across global supply chains.</p>
      <p>Whether you are responsible for workplace compliance, serve on a prevention of sexual harassment (PoSH) internal committee or grievance committees in an industrial establishment, advise organisations on gender, human rights and sustainability, or work on gender justice and labor rights, or are a committed individual advancing safer and more equitable workplaces, this programme offers an opportunity to deepen your understanding and knowledge, strengthen your practice and capabilities, and contribute to safer, more equitable and accountable workplaces across global supply chains.</p>
    </div>

    <h2 className="pg-sub">Four value propositions</h2>
    <ol className="pg-cards">{VALUES.map(([h, t], i) => <li key={h}><span aria-hidden="true">0{i + 1}</span><h3>{h}</h3><p>{t}</p></li>)}</ol>

    <h2 className="pg-sub">Key stakeholders of the programme</h2>
    <p className="pg-wide">This programme is designed for professionals, practitioners and institutional stakeholders working at the intersection of prevention of sexual harassment of women at the workplace, labour rights, gender justice, workplace governance and responsible supply chains.</p>
    <h3>We invite professionals:</h3>
    <ul className="pg-list">{INVITED.map((x) => <li key={x}>{x}</li>)}</ul>
    <h3>Who should participate</h3>
    <ul className="pg-tiles">{PARTICIPANTS.map((x) => <li key={x}><Users size={20} aria-hidden="true" />{x}</li>)}</ul>
  </>
);

const { organiser, knowledge } = PARTNERS;
const PARTNER_TAB = (
  <>
    <Head eyebrow={INITIATIVE.name} title="Organiser and Collaborating Partners." />
    <div className="pg-partners">
      <article>
        <small>{organiser.role}</small>
        <img className="pg-partner-photo" src={organiser.photo} alt={organiser.name} width="144" height="144" />
        <h3>{organiser.name}</h3>
        {organiser.lines.map((l) => <p key={l}>{l}</p>)}
        <div className="pg-partner-former pg-partner-org"><img src="/images/logo.png" alt={organiser.org} width="498" height="162" /></div>
        <a className="pg-partner-link" href={organiser.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon size={22} /><span className="sr-only">{organiser.org} on LinkedIn (opens in a new tab)</span></a>
      </article>
      <article>
        <small>{knowledge.role}</small>
        {knowledge.photo ? <img className="pg-partner-photo" src={knowledge.photo} alt={knowledge.name} width="144" height="144" /> : <span className="pg-partner-photo pg-partner-mono" aria-hidden="true">{knowledge.name.split(" ").map((w) => w[0]).join("")}</span>}
        <h3>{knowledge.name}</h3>
        {knowledge.lines.map((l) => <p key={l}>{l}</p>)}
        <div className="pg-partner-former">{knowledge.former.map((l) => <p key={l}>{l}</p>)}</div>
        <a className="pg-partner-link" href={knowledge.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon size={22} /><span className="sr-only">{knowledge.name} on LinkedIn (opens in a new tab)</span></a>
      </article>
    </div>
  </>
);

const PROGRAMMES = (
  <>
    <Head eyebrow="2027" title="Annual Member Engagements and Programmes." />
    <ol className="pg-cards">{ENGAGEMENTS.map((e, i) => <li key={e.t}><span aria-hidden="true">0{i + 1}</span><small>{e.k}</small><h3>{e.t}</h3>{e.s ? <p><em>{e.s}</em></p> : null}<p>{e.d}</p></li>)}</ol>
  </>
);

const MEMBERSHIP = (
  <>
    <Head eyebrow="Annual Programme" title="Membership Fee & Benefits." />
    <div className="pg-fees">{FEES.map((f) => (
      <article key={f.type}>
        <h3>{f.type}</h3>
        <p>Representation: {f.rep}</p>
        <details className="reveal">
          <summary className="btn btn--red"><span className="reveal-show">View fee</span><span className="reveal-hide">Hide fee</span><span className="sr-only"> for {f.type}</span></summary>
          <b>{f.fee}</b><span className="pg-fee-label">Annual programme fee</span>
        </details>
      </article>
    ))}</div>
    <h2 className="pg-sub">Membership categories and benefits</h2>
    <div className="pg-prose">
      <p>The Initiative offers two membership categories to facilitate individual participation and institutional engagement in advancing workplace governance, gender justice and responsible business practices. The programmes are designed to support professional growth for individuals and strengthen institutional engagement and collaboration with diverse stakeholders.</p>
      <p>For institutions, understand what effective governance looks like. Explore approaches to better workplace risk identification, assess effectiveness of internal committees, improved implementation across multiple locations and workplaces, and better alignment between corporate commitments and operational practice.</p>
    </div>
    <table className="pg-table">
      <thead><tr><th scope="col">Individual Member</th><th scope="col">Institutional Member</th></tr></thead>
      <tbody>{BENEFIT_ROWS.map(([a, b]) => <tr key={a}><td data-h="Individual">{a}</td><td data-h="Institutional">{b}</td></tr>)}</tbody>
    </table>
    <p className="pg-after"><RegisterButton href={FORMS.membership} /></p>
  </>
);

const CAL = (
  <>
    <Head eyebrow="Timeline" title="Annual Programme Calendar: 2027." />
    <ol className="pg-timeline">{CALENDAR.map((c) => (
      <li key={c.when}>
        <span className="pg-when">{c.when}</span>
        <div><small>{c.cat}</small><h3>{c.t}</h3><p>{c.d}</p><p className="pg-meta">{c.format} · {c.length}</p></div>
      </li>
    ))}</ol>
  </>
);

const MEMBER_REG = (
  <>
    <Head eyebrow="Apply: January–February 2027" title="Member Registration for Annual Programme 2027." />
    <ApplyPanel title="Application for Annual Programme 2027" href={FORMS.membership} qr="/images/qr-membership-2027.svg" />
  </>
);

const OPEN_REG = (
  <>
    <Head eyebrow="Non-members" title="Non-member Fee / Open Registration." />
    <div className="pg-open">{OPEN_REGISTRATION.map((o) => (
      <article key={o.title}>
        <h3>{o.title}</h3>
        <details className="reveal pg-open-fee">
          <summary className="btn btn--red"><span className="reveal-show">View fee</span><span className="reveal-hide">Hide fee</span><span className="sr-only"> for {o.title}</span></summary>
          <b>{o.fee}</b>
        </details>
        <p>{o.text}</p>
        {o.items ? <ul className="pg-list">{o.items.map((x) => <li key={x}>{x}</li>)}</ul> : null}
        {o.objective ? <p><strong>Objective:</strong> {o.objective}</p> : null}
      </article>
    ))}</div>
    <p className="pg-after"><RegisterButton href={FORMS.nonMember} /></p>
    <div className="pg-note"><p><b>For queries about non-member registration,</b> write to or call:</p><ContactLinks /></div>
  </>
);

const TABS = [
  { id: "about", label: "About the Programme", icon: <Info size={20} />, body: ABOUT },
  { id: "partners", label: "Organiser and Collaborating Partners", icon: <Handshake size={20} />, body: PARTNER_TAB },
  { id: "engagements", label: "Annual Member Engagements and Programmes", icon: <BookOpen size={20} />, body: PROGRAMMES },
  { id: "membership", label: "Membership Fee & Benefits", icon: <BadgeIndianRupee size={20} />, body: MEMBERSHIP },
  { id: "calendar", label: "Annual Programme Calendar: 2027", icon: <CalendarDays size={20} />, body: CAL },
  { id: "register", label: "Member Registration for Annual Programme 2027", icon: <ClipboardCheck size={20} />, body: MEMBER_REG },
  { id: "open-registration", label: "Non-member Fee / Open Registration", icon: <Ticket size={20} />, body: OPEN_REG },
];

export default function Programmes() {
  return (
    <>
      <PageIntro compact crumb="Programmes / Phase I" title={`${INITIATIVE.name} 2027.`} lede={<em>{INITIATIVE.tagline}</em>} image={{ src: "/img/gwdi-poster.webp", alt: "Women at work in warehouses, retail outlets and garment factory floors", position: "center" }} />
      <div className="pg-ticker">
        <p className="sr-only">{INITIATIVE.headline}</p>
        <div className="pg-ticker-track" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <span key={i}>{INITIATIVE.headline}</span>)}</div>
      </div>
      <section className="sec pg-lead">
        <div className="wrap">
          <div>
            <span className="eyebrow">Programme</span>
            <h2>{INITIATIVE.programme}</h2>
            <p className="big">{INITIATIVE.positioning}</p>
          </div>
          <div className="pg-lead-actions">
            <RegisterButton href={FORMS.membership} />
            <a className="btn btn--ghost pg-brochure" href="/docs/governance-workplace-dignity-initiative-2027.pdf" target="_blank" rel="noopener noreferrer"><Download size={18} aria-hidden="true" />Brochure<span className="sr-only"> for the {INITIATIVE.name} 2027 (PDF, opens in a new tab)</span></a>
          </div>
        </div>
      </section>
      <ProgrammeTabs tabs={TABS} />

      <section className="sec sec--green">
        <div className="wrap">
          <div className="sec-head"><div><span className="eyebrow">Beyond membership</span><h2>Opportunities to collaborate.</h2></div></div>
          <div className="pg-collab">
            <article>
              <h3>Organisations</h3>
              <p><b className="pg-underline">Women on the shop floor. PoSH beyond the corporate office.</b></p>
              <p>Do women working on factory shop floors, in retail outlets and through contractual arrangements know their rights, have access to prevention of sexual harassment of women at workplace policy and other workplace policies, internal committees, and grievance mechanisms? Can they safely access these mechanisms in practice? And, more importantly, can they access these mechanisms safely, without fear of retaliation?</p>
              <p>Strengthen workplace governance through tailored capacity-building for PoSH Internal Committee members, grievance and case managers, and factory-level teams. Empower your business partners to strengthen gender-responsive workplace governance and promote responsible practices across your supply chain.</p>
            </article>
            <article>
              <h3>Knowledge and Implementation Partners</h3>
              <p>Collaborate with P/ PRABHAVEE to co-create knowledge, strengthen institutional practices, and advance collective action on workplace dignity and accountability.</p>
              <blockquote>“Safer workplaces require stronger institutions, informed and empowered practitioners and collective accountability.”</blockquote>
            </article>
          </div>
        </div>
      </section>

      <CtaBand next={["See our events", "/events"]} />
    </>
  );
}
