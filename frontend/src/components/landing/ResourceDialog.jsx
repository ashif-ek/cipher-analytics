import { useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { LegalContent } from '../auth/LegalContent';
import Questions from './Questions';

const titles = {
  faq: 'Frequently asked questions',
  terms: 'Terms of service',
  privacy: 'Privacy policy',
};

export default function ResourceDialog({ type, children, className }) {
  const dialog = useRef(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);

  function show() {
    setOpen(true);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }

  return (
    <>
      <button type="button" aria-haspopup="dialog" className={className} onClick={show}>
        {children}
      </button>
      <dialog className="resource-dialog" ref={dialog} aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={event => {
          if (event.target === dialog.current) dialog.current.close();
        }}>
        <div className="dialog-bar">
          <h2 id={titleId}>{titles[type]}</h2>
          <button type="button" aria-label="Close" onClick={() => dialog.current.close()}><X size={21}/></button>
        </div>
        <div className="dialog-content">
          {open && (type === 'faq' ? <Questions/> : <LegalContent type={type}/>)}
        </div>
      </dialog>
    </>
  );
}
