import { ArrowRight, UserRound, Database, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';

import Questions from './Questions';
import ResourceDialog from './ResourceDialog';

export function Platform({ embedded = false }) {
  const Heading = embedded ? 'h2' : 'h1';
  return (
    <>
      <section id="story" className="story-band">
        <div className="wrap section spread">
          <div>
            <div className="eyebrow">The situation · Healthcare</div>
            <Heading>Three clinics. One relief team.</Heading>
            <p>On Monday morning, an operations lead has to decide where to send extra staff. Each clinic keeps its own appointment log. Sending all three logs to the staffing team would expose patient details that have no bearing on the decision.</p>
            <p>What the lead needs is a fair comparison. All three clinics agree to measure the time from check-in to the start of a visit over the same seven days.</p>
          </div>
        <figure className="brief">
          <figcaption><ClipboardList size={19}/> The task</figcaption>
          <blockquote>“Where did patients wait longest last week?”</blockquote>
          <dl>
            <div><dt>Include</dt><dd>Wait time in minutes, one file per clinic</dd></div>
            <div><dt>Leave out</dt><dd>Names, patient IDs and clinical notes</dd></div>
            <div><dt>Report</dt><dd>Mean wait time for each clinic</dd></div>
          </dl>
          {!embedded && <Link to="/use-cases">See the comparison <ArrowRight size={16}/></Link>}
        </figure>
      </div>
    </section>
    <Roles/>
    </>
  );
}

function Roles() {
  return (
    <section className="wrap section spread roles" id="teams">
      <div>
        <div className="eyebrow">What Cipher does</div>
        <h2>Give the analyst access to a calculation</h2>
        <p>Cipher is a shared workspace for data owners and researchers. Each clinic can decide who may analyze its dataset. The analyst can bring three averages to the staffing meeting while the appointment logs stay at the clinics.</p>
      </div>
      <div className="role-list">
        <div><Database/><div><h3>Data owners</h3><p>Prepare the source file, set its visibility and decide how researchers qualify for access. Review requests as the project evolves.</p></div></div>
        <div><UserRound/><div><h3>Researchers</h3><p>Find relevant datasets, explain the purpose of your request and run permitted calculations. Check that the measures are comparable before drawing conclusions.</p></div></div>
      </div>
    </section>
  );
}

const policies = [
  ['Explicit approval', 'Choose Strict for a new research partnership. Review each request and grant access for a defined period.'],
  ['Preapproved users', 'Choose Whitelist for a standing team. Maintain a list of people who can work with the dataset.'],
  ['Aggregate access', 'For eligible public datasets, allow signed-in users to run limited calculations subject to minimum group-size checks.'],
];

export function Governance({ embedded = false }) {
  const Heading = embedded ? 'h2' : 'h1';
  return (
    <>
      <section id="governance">
        <div className="wrap section">
          <div className="eyebrow">Governance</div>
          <Heading>Set access for each dataset</Heading>
          <p>A visiting researcher and a permanent team may need different levels of oversight. Choose a policy when you upload, then use audit logs to review activity.</p>
          <div className="policies">{policies.map(([name, copy]) =>
            <div key={name}><h3>{name}</h3><p>{copy}</p></div>
          )}</div>
        </div>
      </section>
      <section className="wrap section spread">
        <div><div className="eyebrow">Data handling</div><h2>What happens after upload?</h2></div>
        <div>
          <p>Cipher receives the original CSV and encrypts numeric values on the server. For totals and averages, it adds encrypted values in batches and decrypts the batch totals to finish the calculation.</p>
          <p>Correlation and anomaly detection read the original file. Remove unnecessary fields before upload and review which analyses are appropriate for your project.</p>
          <ResourceDialog type="faq" className="text-link">Read common questions <ArrowRight size={16}/></ResourceDialog>
        </div>
      </section>
    </>
  );
}

export function FAQ() {
  return (
      <section id="faq" className="wrap section spread">
        <div>
          <div className="eyebrow">Frequently asked questions</div>
          <h1>Before your first analysis</h1>
          <Link className="text-link" to="/getting-started">Try a sample dataset <ArrowRight size={16}/></Link>
        </div>
        <Questions/>
      </section>
  );
}
