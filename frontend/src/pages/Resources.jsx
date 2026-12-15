import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LegalContent } from '../components/auth/LegalContent';

export function Contact() {
  return (
    <section className="wrap section spread contact-page">
      <div>
        <div className="eyebrow">Contact</div>
        <h1>Talk to us</h1>
        <p>Tell us what you’re trying to learn and who needs the results. A short description is enough. Please keep personal records, passwords and source files out of email.</p>
      </div>
      <div>
        <article>
          <h2>Projects and partnerships</h2>
          <p>Discuss an evaluation, a research collaboration or a workflow for your organization.</p>
          <a className="text-link" href="mailto:work@ashifek.in">work@ashifek.in <ArrowUpRight size={17}/></a>
        </article>
        <article>
          <h2>Questions and feedback</h2>
          <p>Ask about a feature, report a problem or share a suggestion.</p>
          <a className="text-link" href="mailto:hi@ashifek.in">hi@ashifek.in <ArrowUpRight size={17}/></a>
        </article>
      </div>
    </section>
  );
}

const sample = ['processing_hours', 12, 16, 18, 20, 24].join('\n');

export function Guide() {
  return (
    <section className="wrap section reading">
      <div className="eyebrow">Getting started</div>
      <h1>Run a first analysis with sample data</h1>
      <p>Try a small calculation with a known answer before working with real records. This example uses five fictional order processing times.</p>
      <h2>1. Set up a data owner account</h2>
      <p>Choose Data Owner when you register and verify your email. In your workspace, open the dataset upload form.</p>
      <h2>2. Prepare a single numeric column</h2>
      <p>Save these values as a CSV. Each row represents one order. Keep the unit in the header and leave IDs out of the calculation.</p>
      <pre>{sample}</pre>
      <a className="text-link" download="orders.csv" href={'data:text/csv;charset=utf-8,' + encodeURIComponent(sample)}>Download sample CSV</a>
      <h2>3. Check the result</h2>
      <p>Upload the CSV, choose Strict access and wait for processing to finish. Run the mean calculation. The five orders total 90 hours, so the average should be about 18 hours.</p>
      <Link className="text-link" to="/governance">Explore access policies <ArrowRight size={16}/></Link>
    </section>
  );
}

export function Policy({ type }) {
  return (
    <section className="wrap section reading">
      <div className="eyebrow">Legal</div>
      <h1>{type === 'terms' ? 'Terms of service' : 'Privacy policy'}</h1>
      <LegalContent type={type}/>
    </section>
  );
}
