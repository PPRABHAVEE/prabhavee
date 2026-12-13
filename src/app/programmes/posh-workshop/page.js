import { Award, CalendarDays, Check, Clock, ClipboardCheck, Monitor, Users } from "lucide-react";
import CtaBand from "@/components/site/CtaBand";
import { ApplyPanel, ContactLinks, RegisterButton } from "@/components/programmes/Parts";
import { pageMeta } from "@/lib/meta";
import { WORKSHOP, WORKSHOP_FAQ, FORMS } from "@/content/programmes";

export const metadata = pageMeta("2-Day Strategic Capacity Building Workshop", "Online 2-day strategic capacity-building workshop on the Prevention of Sexual Harassment of Women at Workplace for Internal Committee members, External Members, practitioners, consultants and compliance professionals.", "/programmes/posh-workshop");

const ICONS = [Monitor, CalendarDays, Clock, ClipboardCheck, Award, Users];
const Head = ({ eyebrow, title, ul }) => <div className="sec-head"><div><span className="eyebrow">{eyebrow}</span><h2>{ul ? <span className="pw-ul">{title}</span> : title}</h2></div></div>;
const Nums = ({ items }) => <ol className="pw-nums">{items.map((x) => <li key={x}>{x}</li>)}</ol>;
const Ticks = ({ items }) => <ul className="pg-ticks">{items.map((x) => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul>;

export default function PoshWorkshop() {
  return (
    <>
      <div className="pw-ticker" role="region" aria-label="Workshop announcement">
        <div className="pw-ticker-track">
          {[0, 1].map((n) => (
            <p key={n} className="pw-ticker-set" aria-hidden={n === 1 ? "true" : undefined}>
              {[0, 1, 2].map((k) => <span key={k}>{WORKSHOP.banner.text} <a href={FORMS.workshop} target="_blank" rel="noopener noreferrer" tabIndex={n === 1 ? -1 : undefined}>{WORKSHOP.banner.cta}</a></span>)}
            </p>
          ))}
        </div>
      </div>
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
          <p className="pg-after">{WORKSHOP.datesNote}</p>
          <details className="reveal pw-fee">
            <summary className="btn btn--red"><span className="reveal-show">View fee</span><span className="reveal-hide">Hide fee</span><span className="sr-only"> for the workshop</span></summary>
            <b>{WORKSHOP.fee}</b><span className="pg-fee-label">Programme fee</span>
          </details>
        </div>
      </section>

      <section className="sec">
        <div className="wrap pw-split">
          <div>
            <Head eyebrow="The workshop" title="About the Programme." />
            {WORKSHOP.about.map((t) => <p key={t} className="pg-wide">{t}</p>)}
          </div>
          <img className="pw-photo" src="/img/workshop-notebook.webp" width="1800" height="1202" alt="A notebook and pen resting on a seat in a training room." loading="lazy" />
        </div>
      </section>

      <section className="sec sec--mist">
        <div className="wrap">
          <Head eyebrow="Value proposition" title="Strategic benefits." ul />
          <p className="pg-wide">{WORKSHOP.valueLine}</p>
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
          <img className="pw-photo" src="/img/workshop-session.webp" width="1280" height="960" alt="Anumita Sarkar presenting to a classroom of participants during a training session." loading="lazy" />
        </div>
      </section>

      <section className="sec">
        <div className="wrap pg-split">
          <div>
            <span className="eyebrow">Method</span>
            <h2>Training methodology.</h2>
            <Nums items={WORKSHOP.methods} />
          </div>
          <div>
            <span className="eyebrow">Outcome</span>
            <h2>Expected outcome of the programme.</h2>
            <Nums items={WORKSHOP.outcomes} />
            <h2 className="pg-sub">Participant toolkit</h2>
            <Ticks items={WORKSHOP.toolkit} />
          </div>
        </div>
      </section>

      <section className="sec sec--mist">
        <div className="wrap">
          <Head eyebrow="Participants" title="Who should participate." />
          <ul className="pg-tiles">{WORKSHOP.participants.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="pw-static-banner"><b>Target industries and sectors:</b> All</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap pw-cert">
          <span className="eyebrow">Certificate</span>
          <h2>Certificate and professional benefit.</h2>
          <p>This strategic intervention is designed to strengthen practitioner competence and institutional leadership in workplace safety, dignity, and governance. Participants are encouraged to maintain a record of their learning and continuing professional development hours as part of their learning journey.</p>
          <p>Participants will receive a <b>Certificate</b> from a recognised Prevention of Sexual Harassment of Women at Workplace Trainer registered with the <b>Ministry of Women &amp; Child Development, Government of India,</b> upon full attendance and completion of the training hours, including the live assessment.</p>
        </div>
      </section>

      <section className="sec sec--mist" id="faq">
        <div className="wrap pw-faq">
          <Head eyebrow="FAQ" title="Frequently asked questions." />
          {WORKSHOP_FAQ.map(([q, paras, list]) => (
            <details key={q}>
              <summary>{q}</summary>
              {paras.map((p) => <p key={p}>{p.split(/(\[\[.*?\]\])/).map((t, k) => t.startsWith("[[") ? <span key={k} className="pw-ul">{t.slice(2, -2)}</span> : t)}</p>)}
              {list ? <Ticks items={list} /> : null}
            </details>
          ))}
        </div>
      </section>

      <section className="sec sec--tint" id="register">
        <div className="wrap">
          <Head eyebrow="Register" title="Apply and register now." />
          <p className="pg-wide">{WORKSHOP.ctaLine}</p>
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
