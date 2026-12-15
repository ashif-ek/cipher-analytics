import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, Database, ShieldCheck, ChartColumn, LockKeyhole } from 'lucide-react';
import Brand from '../components/landing/Brand';
import EnclaveDiagram from '../components/landing/EnclaveDiagram';
import '../public.css';

const steps = [
  [<Database size={25}/>, 'Protect the source', 'Data owners encrypt a dataset before upload and keep control of the keys.'],
  [<ShieldCheck size={25}/>, 'Approve access', 'Researchers request access for a specific purpose. Owners decide who can run analysis.'],
  [<ChartColumn size={25}/>, 'Share the findings', 'Teams compare aggregate results while individual records stay private.'],
];

const examples = [
  ['Healthcare', 'Which clinic has the longest wait?', 'Compare average wait times across clinics to plan staffing without sharing patient records.', 'Average wait', ['North', 'Central', 'West'], [18, 32, 24], ' min'],
  ['Finance', 'Where are late payments rising?', 'Compare the share of overdue invoices by quarter to focus collection efforts without circulating customer balances.', 'Overdue invoices', ['Q1', 'Q2', 'Q3'], [6, 8, 13], '%'],
  ['Operations', 'Which site needs more capacity?', 'Compare average order processing times to identify bottlenecks without distributing individual orders.', 'Processing time', ['Site A', 'Site B', 'Site C'], [14, 22, 11], ' hrs'],
];

export default function Landing() {
  const [active, setActive] = useState(0);
  const [,question,detail,metric,labels,values,unit] = examples[active];
  return <div className="public-site">
    <header><div className="wrap bar">
      <Brand/>
      <nav><a href="#workflow">How it works</a><a href="#examples">Use cases</a><a href="#governance">Governance</a></nav>
      <div className="actions"><Link to="/login">Sign in</Link><Link className="primary" to="/register">Get started <ArrowRight size={16}/></Link></div>
    </div></header>
    <main>
      <section className="wrap hero">
        <div>
          <div className="eyebrow"><LockKeyhole size={15}/> Privacy-preserving analytics</div>
          <h1>Share insights.<br/><span>Keep data private.</span></h1>
          <p>Give analysts the answers they need without handing over sensitive records. Run calculations on encrypted data and control who gets access.</p>
          <div className="actions">
            <Link className="primary" to="/register">Get started <ArrowRight size={18}/></Link>
            <a className="secondary" href="#workflow">How it works <ArrowDown size={16}/></a>
          </div>
        </div>
        <EnclaveDiagram/>
      </section>
      <section id="workflow"><div className="wrap section">
        <div className="eyebrow">How it works</div>
        <h2>From private data to shared decisions</h2>
        <div className="steps">{steps.map(([icon,title,copy],i)=>
          <article key={title}><div>{icon} <small>0{i+1}</small></div><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div></section>
      <section id="examples" className="wrap section examples">
        <div>
          <div className="eyebrow">Use cases</div>
          <div className="choices">{examples.map(([name],i)=><button key={name} aria-pressed={active===i} onClick={()=>setActive(i)}>{name}</button>)}</div>
          <h2>{question}</h2><p>{detail}</p>
        </div>
        <article aria-live="polite">
          <div className="eyebrow">Illustrative results</div><h3>{metric}</h3>
          {labels.map((label,i)=><div className="result" key={label}>{label}<div><div style={{width:values[i]/Math.max(...values)*100+'%'}}/></div>{values[i]}{unit}</div>)}
        </article>
      </section>
      <section id="governance"><div className="wrap section">
        <div className="eyebrow">Governance</div>
        <h2>Keep access accountable</h2>
        <p>Review research requests, revoke access when a project ends, and use audit logs to trace activity across your datasets.</p>
        <Link className="primary" to="/register">Create an account <ArrowRight size={17}/></Link>
      </div></section>
    </main>
    <footer className="wrap bar"><Brand/><Link to="/login">Sign in</Link></footer>
  </div>;
}
