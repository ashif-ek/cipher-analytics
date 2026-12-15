import React, { useState } from 'react';
import { AuthContext } from './AuthContext';
import Modal from '../ui/Modal';
import { LegalContent } from './LegalContent';
import Brand from '../landing/Brand';
import EnclaveDiagram from '../landing/EnclaveDiagram';
import '../../public.css';

export const AuthProvider = ({ children }) => {
  const [modal, setModal] = useState({ isOpen: false, title: '', type: 'terms' });

  const openLegal = (title, type) => {
    setModal({ isOpen: true, title, type });
  };

  return (
    <AuthContext.Provider value={{ openLegal }}>
      {children}
      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        onConfirm={() => setModal({ ...modal, isOpen: false })}
        title={modal.title}
        confirmText="Acknowledge"
        showIcon={false}
        size="lg"
        message={<LegalContent type={modal.type} />}
      />
    </AuthContext.Provider>
  );
};

export default function AuthLayout({ children, title, subtitle, maxWidth = 'max-w-[420px]' }) {
  return <main className="account">
    <aside>
      <Brand/>
      <div>
        <EnclaveDiagram/>
        <h2>Share insights. Keep data private.</h2>
        <p>Collaborate on encrypted data with access you control.</p>
      </div>
    </aside>
    <section>
      <div className={maxWidth}>
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {children}
      </div>
    </section>
  </main>;
}
