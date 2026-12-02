import { Award, BadgeIndianRupee, CalendarDays, Check, Clock, ClipboardCheck, Monitor, Users } from "lucide-react";
import CtaBand from "@/components/site/CtaBand";
import { ApplyPanel, ContactLinks, RegisterButton } from "@/components/programmes/Parts";
import { pageMeta } from "@/lib/meta";
import { WORKSHOP, FORMS } from "@/content/programmes";

export const metadata = pageMeta("2-Day PoSH Capacity Building Workshop", "Online 2-day PoSH capacity-building workshop for Internal Committee members, External Members, compliance consultants and practitioners, February / March 2027.", "/programmes/posh-workshop");

const ICONS = [Monitor, BadgeIndianRupee, Clock, ClipboardCheck, Award, CalendarDays];
const Head = ({ eyebrow, title }) => <div className="sec-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div></div>;
const Ticks = ({ items }) => <ul className="pg-ticks">{items.map((x) => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul>;

export default function PoshWorkshop() {
  return (
    <>
      <section className="intro pg-w-intro">
        <div className="wrap">
          <div className="crumb">Programmes / Governance and Workplace Dignity Initiative</div>
          <h1>{WORKSHOP.name}</h1>
          <p><RegisterButton href={FORMS.workshop}>Apply and register now</RegisterButton></p>
        </div>
      </section>

      <section className="sec sec--mist">
        <div className="wrap">
          <dl className="pg-facts">{WORKSHOP.facts.map(([k, v], i) => { const I = ICONS[i]; return <div key={k}><I size={24} aria-hidden="true" /><dt>{k}</dt><dd>{v}</dd></div>; })}</dl>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head eyebrow="The workshop" title="About the Programme." />
          <p className="big pg-wide">{WORKSHOP.about}</p>
          <h2 className="pg-sub">Objectives</h2>
          <ol className="pg-cards">{WORKSHOP.objectives.map((x, i) => <li key={x}><span aria-hidden="true">0{i + 1}</span><p>{x}</p></li>)}</ol>
          <h2 className="pg-sub">Training methodology</h2>
          <Ticks items={WORKSHOP.methods} />
        </div>
      </section>

      <section className="sec sec--mist">
        <div className="wrap">
          <Head eyebrow="Participants" title="Who should participate." />
          <ul className="pg-tiles">{WORKSHOP.participants.map((x) => <li key={x}><Users size={20} aria-hidden="true" />{x}</li>)}</ul>
          <p className="pg-after"><b>Target industries and sectors:</b> All</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap pg-split">
          <div>
            <span className="eyebrow">Certificate</span>
            <h2>Certificate and professional benefit.</h2>
            <p>This strategic intervention is designed to strengthen practitioner competence and institutional leadership in workplace safety, dignity, and governance. Participants are encouraged to maintain a record of their learning and continuing professional development hours as part of their learning journey.</p>
            <p>Participants will receive a <b>Certificate</b> from a recognised PoSH Trainer registered with the <b>Ministry of Women &amp; Child Development, Government of India,</b> upon full attendance and completion of the training hours, including the live assessment.</p>
          </div>
          <div>
            <span className="eyebrow">Take away</span>
            <h2>Key takeaways from the programme.</h2>
            <Ticks items={WORKSHOP.takeaways} />
          </div>
        </div>
      </section>

      <section className="sec sec--tint" id="register">
        <div className="wrap">
          <Head eyebrow="February / March 2027" title="Apply and register now." />
          <ApplyPanel title="Workshop registration 2027" href={FORMS.workshop} qr="/images/qr-workshop-2027.svg" label="Apply and register now" />
        </div>
      </section>

      <section className="sec sec--green">
        <div className="wrap pg-join">
          <div><h2>Customised capacity building.</h2><p>To get customised capacity building for your organisation’s Internal Committee (IC) Members and for the programme brochure, contact P/ PRABHAVEE.</p></div>
          <div><ContactLinks /></div>
        </div>
      </section>
      <CtaBand next={["Governance and Workplace Dignity Initiative", "/programmes"]} />
    </>
  );
}
