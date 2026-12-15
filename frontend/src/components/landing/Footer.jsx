import { Link } from 'react-router-dom';
import ResourceDialog from './ResourceDialog';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-columns">
          <div className="footer-intro">
            <Brand />
            <p>Analytics for teams responsible for sensitive data.</p>
          </div>
          <div>
            <h2>Product</h2>
            <Link to="/platform">Platform</Link>
            <Link to="/use-cases">Industry examples</Link>
            <Link to="/governance">Data governance</Link>
          </div>
          <div>
            <h2>Resources</h2>
            <Link to="/getting-started">Getting started</Link>
            <ResourceDialog type="faq">Common questions</ResourceDialog>
            <Link to="/contact">Contact us</Link>
          </div>
          <div>
            <h2>Get in touch</h2>
            <a href="mailto:work@ashifek.in">work@ashifek.in</a>
            <a href="mailto:hi@ashifek.in">hi@ashifek.in</a>
          </div>
        </div>
        <div className="footer-base">
          <small>© {new Date().getFullYear()} Cipher Analytics</small>
          <ResourceDialog type="privacy">Privacy policy</ResourceDialog>
          <ResourceDialog type="terms">Terms of service</ResourceDialog>
        </div>
      </div>
    </footer>
  );
}
