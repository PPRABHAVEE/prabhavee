import { Award, BadgeIndianRupee, Check, Clock, ClipboardCheck, Monitor } from "lucide-react";
import CtaBand from "@/components/site/CtaBand";
import { ApplyPanel, ContactLinks, RegisterButton } from "@/components/programmes/Parts";
import { pageMeta } from "@/lib/meta";
import { WORKSHOP, FORMS } from "@/content/programmes";

export const metadata = pageMeta("2-Day Strategic Capacity Building Workshop on PoSH", "Online 2-day strategic capacity-building workshop on the Prevention of Sexual Harassment of Women at Workplace for Internal Committee members, External Members, practitioners, consultants and compliance professionals.", "/programmes/posh-workshop");

const ICONS = [Monitor, BadgeIndianRupee, Clock, ClipboardCheck, Award];
const Head = ({ eyebrow, title }) => <div className="sec-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div></div>;
const Ticks = ({ items }) => <ul className="pg-ticks">{items.map((x) => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul>;

export default function PoshWorkshop() {
  return (
    <>
      <section className="pw-hero">
        <img src="/img/workshop-banner.webp" width="2400" height="1200" alt="Moments from P/ PRABHAVEE PoSH training sessions: trainers, participants and case-study slides." />
        <div className="pw-hero-card">
          <span className="eyebrow">Professional Practice and Learning</span>
          <h1>{WORKSHOP.name}</h1>
          <p>{WORKSHOP.positioning}</p>
          <RegisterButton href={FORMS.workshop}>Apply and register now</RegisterButton>
        </div>
      </section>

      <section className="sec pw-audience">
        <div className="wrap"><p>{WORKSHOP.audienceLine}</p></div>
      </section>

      <section className="sec sec--mist">
        <div className="wrap">
          <dl className="pg-facts">{WORKSHOP.facts.map(([k, v], i) => { const I = ICONS[i]; return <div key={k}><I size={24} aria-hidden="true" /><dt>{k}</dt><dd>{v}</dd></div>; })}</dl>
        </div>
      </section>

      <section className="sec">
        <div className="wrap pw-split">
          <div>
            <Head eyebrow="The workshop" title="About the Programme." />
            {WORKSHOP.about.map((t) => <p key={t} className="big pg-wide">{t}</p>)}
          </div>
          <img className="pw-photo" src="/img/workshop-notebook.webp" width="1800" height="1202" alt="A notebook and pen resting on a seat in a training room." loading="lazy" />
        </div>
      </section>

      <section className="sec sec--mist">
        <div className="wrap">
          <Head eyebrow="Value proposition" title="Strategic benefits." />
          <p className="big pg-wide"><em>{WORKSHOP.valueLine}</em></p>
          <ul className="pw-circles">{WORKSHOP.circles.map(([t, d], i) => <li key={t}><span className="pw-disc" aria-hidden="true">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head eyebrow="Learning" title="Learning objectives." />
          <ol className="pg-cards">{WORKSHOP.objectives.map((x, i) => <li key={x}><span aria-hidden="true">0{i + 1}</span><p>{x}</p></li>)}</ol>
        </div>
      </section>

      <section className="sec sec--mist">
        <div className="wrap pw-split">
          <div>
            <Head eyebrow="Curriculum" title="Brief outline of the programme curriculum." />
            <ol className="pw-modules">{WORKSHOP.modules.map((m, i) => <li key={m}><b>Module {i + 1}</b>{m}</li>)}</ol>
            <p className="pg-after">Write to <a href="mailto:anumita@prabhavee.org">anumita@prabhavee.org</a> for more information or call <a href="tel:+918800445742">(+91) 8800445742</a>.</p>
          </div>
          <img className="pw-photo" src="/img/workshop-chairs.webp" width="1800" height="1200" alt="Rows of upholstered chairs around a meeting table." loading="lazy" />
        </div>
      </section>

      <section className="sec">
        <div className="wrap pg-split">
          <div>
            <span className="eyebrow">Method</span>
            <h2>Training methodology.</h2>
            <Ticks items={WORKSHOP.methods} />
          </div>
          <div>
            <span className="eyebrow">Outcome</span>
            <h2>Expected outcome of the programme.</h2>
            <Ticks items={WORKSHOP.outcomes} />
          </div>
        </div>
      </section>

      <section className="sec sec--mist">
        <div className="wrap">
          <Head eyebrow="Participants" title="Who should participate." />
          <ul className="pg-tiles">{WORKSHOP.participants.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="pg-after"><b>Target industries and sectors:</b> All</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap pw-cert">
          <span className="eyebrow">Certificate</span>
          <h2>Certificate and professional benefit.</h2>
          <p>This strategic intervention is designed to strengthen practitioner competence and institutional leadership in workplace safety, dignity, and governance. Participants are encouraged to maintain a record of their learning and continuing professional development hours as part of their learning journey.</p>
          <p>Participants will receive a <b>Certificate</b> from a recognised PoSH Trainer registered with the <b>Ministry of Women &amp; Child Development, Government of India,</b> upon full attendance and completion of the training hours, including the live assessment.</p>
        </div>
      </section>

      <section className="sec sec--tint" id="register">
        <div className="wrap">
          <Head eyebrow="Register" title="Apply and register now." />
          <p className="big pg-wide">{WORKSHOP.ctaLine}</p>
          <ApplyPanel title="Workshop registration 2027" href={FORMS.workshop} qr="/images/qr-workshop-2027.svg" label="Apply and register now" />
        </div>
      </section>

      <section className="sec sec--green">
        <div className="wrap pg-join">
          <div><h2>Customised capacity building.</h2><p>To get customised capacity building for your organisation’s Internal Committee Members, contact P/ PRABHAVEE.</p></div>
          <div><ContactLinks /></div>
        </div>
      </section>
      <CtaBand next={["Governance and Workplace Dignity Initiative", "/programmes"]} />
    </>
  );
}
