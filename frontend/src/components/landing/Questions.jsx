import { Plus } from 'lucide-react';

const questions = [
  ['What should I upload first?', 'Start with a small CSV of synthetic values. For a mean, use one numeric measure in consistent units. Remove identifiers and unrelated numeric columns before upload so they cannot distort the result.'],
  ['When does encryption happen?', 'Cipher receives the original CSV and prepares encrypted numeric values on the server. It retains the original file for analyses that need it. Review your organization’s data-handling rules before uploading sensitive information.'],
  ['How does Cipher calculate an average?', 'Cipher adds encrypted values in batches, decrypts the batch totals on the server and divides their combined sum by the number of values. The encryption scheme uses approximate arithmetic, so small rounding differences are possible.'],
  ['Can I explore relationships or unusual observations?', 'Yes. Correlation analysis helps identify measures that move together. Anomaly detection highlights unusual observations for review. Both use the original CSV, so consider which fields are appropriate for these analyses.'],
  ['What happens when a project ends?', 'The owner can revoke a grant or let it expire. Review the audit log for past activity and agree with the research team on how to handle results they have already saved.'],
];

export default function Questions() {
  return (
    <div className="questions">{questions.map(([question, answer]) =>
          <details key={question}>
            <summary>{question}<Plus size={18}/></summary>
            <p>{answer}</p>
          </details>
        )}</div>
  );
}
