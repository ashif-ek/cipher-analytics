import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Database, ShieldCheck, ChartColumn, LockKeyhole } from 'lucide-react';
import EnclaveDiagram from '../components/landing/EnclaveDiagram';
import { Platform, Governance } from '../components/landing/Story';

const steps = [
  [<Database size={25}/>, 'Prepare the data', 'Each clinic exports one column of wait times in minutes. Cipher receives the CSV and encrypts the numeric values on the server.'],
  [<ShieldCheck size={25}/>, 'Approve access', 'The analyst requests access for the staffing review. Each clinic checks the purpose and sets an end date for the grant.'],
  [<ChartColumn size={25}/>, 'Compare results', 'The analyst runs the mean calculation on each file and checks that all three cover the same week and use the same units.'],
];

const examples = [
  ['Healthcare', 'Which clinic has the longest wait?', 'Compare average wait times across clinics to plan staffing without sharing patient records.', 'Average wait', ['North', 'Central', 'West'], [18, 32, 24], ' min'],
  ['Finance', 'Where are late payments rising?', 'Compare the share of overdue invoices by quarter to focus collection efforts without circulating customer balances.', 'Overdue invoices', ['Q1', 'Q2', 'Q3'], [6, 8, 13], '%'],
  ['Operations', 'Which site needs more capacity?', 'Compare average order processing times to identify bottlenecks without distributing individual orders.', 'Processing time', ['Site A', 'Site B', 'Site C'], [14, 22, 11], ' hrs'],
];

const decisions = [
  'Central’s average was 14 minutes higher than North’s. Compare visit volumes and shift schedules to understand the gap.',
  'The overdue share rose five percentage points in Q3. Review whether payment terms changed before adjusting the collections schedule.',
  'Site B averaged eight hours longer than Site A. Compare order complexity and shift handoffs before adding a new shift.',
];

export default function Landing() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <div className="eyebrow"><LockKeyhole size={15}/> Privacy-preserving analytics</div>
          <h1>Share insights.<br/><span>Keep data private.</span></h1>
          <p>Give analysts the answers they need without circulating sensitive records. Calculate totals and averages on encrypted data and control who gets access.</p>
          <div className="actions">
            <Link className="primary" to="/register">Get started <ArrowRight size={18}/></Link>
            <Link className="secondary" to="/platform">Explore platform <ArrowUpRight size={16}/></Link>
          </div>
        </div>
        <EnclaveDiagram/>
      </section>
      <Platform embedded/>
      <section id="workflow"><div className="wrap section">
        <div className="eyebrow">How it works</div>
        <h2>From three files to comparable averages</h2>
        <div className="steps">{steps.map(([icon,title,copy],i)=>
          <article key={title}><div>{icon} <small>0{i+1}</small></div><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div></section>
      <section className="wrap section spread" id="examples">
        <div>
          <div className="eyebrow">The result · Illustrative example</div>
          <h2>Central has the longest average wait</h2>
          <p>Patients at Central waited 32 minutes on average, compared with 24 at West and 18 at North. That gives the team a clear place to investigate first.</p>
          <p>If the busiest hours at Central coincide with a gap in coverage, the lead can trial an extra shift there. The following week, the analyst can repeat the comparison to see whether waits fell.</p>
        </div>
        <Chart index={0}/>
      </section>
      <section className="other-industries">
        <div className="wrap section">
          <div className="eyebrow">Other use cases</div>
          <h2>Where else can a comparison guide a decision?</h2>
          <div className="industry-grid">
            {examples.slice(1).map(([name, question, detail], i) => (
              <div key={name}>
                <div className="eyebrow">{name}</div>
                <h3>{question}</h3>
                <p>{detail}</p>
                <Chart index={i+1}/>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Governance embedded/>
      <section className="first-project">
        <div className="wrap section spread">
          <div>
            <div className="eyebrow">Getting started</div>
            <h2>Start with a question you can check</h2>
            <p>Try five fictional orders with a known average of 18 hours. Follow the calculation from CSV upload to result before working with your own data.</p>
          </div>
          <div className="actions">
            <Link className="primary" to="/getting-started">Try the sample <ArrowRight size={16}/></Link>
            <Link className="secondary" to="/contact">Talk to us</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Chart({ index }) {
  const [, , , metric, labels, values, unit] = examples[index];
  return (
    <article>
      <div className="eyebrow">Illustrative results</div>
      <h3>{metric}</h3>
      {labels.map((label, i) => (
        <div className="result" key={label}>
          {label}
          <div><div style={{ width: values[i] / Math.max(...values) * 100 + '%' }}/></div>
          {values[i]}{unit}
        </div>
      ))}
      <p className="decision">{decisions[index]}</p>
    </article>
  );
}

export function UseCases() {
  const [active, setActive] = useState(0);
  const [,question,detail] = examples[active];
  return (
      <section id="examples" className="wrap section examples">
        <div>
          <div className="eyebrow">Use cases</div>
          <div className="choices">{examples.map(([name],i)=><button key={name} aria-pressed={active===i} onClick={()=>setActive(i)}>{name}</button>)}</div>
          <h1>{question}</h1><p>{detail}</p>
        </div>
        <div aria-live="polite"><Chart index={active}/></div>
      </section>
  );
}
