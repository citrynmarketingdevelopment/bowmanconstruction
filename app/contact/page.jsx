import SiteHeader from '../../components/site-header';
import SiteFooter from '../../components/site-footer';
import Interactions from '../../components/interactions';
import StructuredData from '../../components/structured-data';
import { readInquiryMailConfig } from '../../lib/inquiry-mail';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata("/contact", "Request A Quote | Bowman Construction", "Contact Bowman Construction About Grading, Paving, Concrete, Asphalt Maintenance, Seal Coating, Or Striping. Share Your Project Details Or Call (661) 361-7840.");

export default function Page() {
  return (<div className="inner-page contact-page-body">
    <a className="skip-link" href="#main">Skip To Content</a>
    <SiteHeader currentPath="/contact" />
    {/* Static content is rendered by Next.js on the server. */}
    <main id="main" className="contact-page frame">
    <section className="inquiry-intro" aria-labelledby="inquiry-title">
      <h1 id="inquiry-title">Request A Quote</h1>
      <p>Tell us what you have in mind. Share the location, work needed, and your preferred timing so we can discuss your quote.</p>
      <a className="text-link inquiry-call" href="tel:+16613617840">Prefer A Call? (661) 361-7840</a>
      <address className="business-address"><a href="https://www.google.com/maps/search/?api=1&amp;query=21215+Kratzmeyer+Rd+Bakersfield+CA+93314">21215 Kratzmeyer Rd<br />Bakersfield, CA 93314</a></address>
    </section>
    <form id="inquiry-form" className="inquiry-form" method="post" action="/api/contact" noValidate={true}>
      <p className="form-guide">Just Three Required Fields. Everything Else Is Optional.</p>
      <div id="inquiry-errors" className="form-errors" role="alert" tabIndex="-1" hidden={true}></div>
      <div hidden={true}>
        <label htmlFor="inquiry-website">Leave This Field Empty</label>
        <input id="inquiry-website" name="website" tabIndex="-1" autoComplete="off" />
      </div>
      <div className="inquiry-fields">
        <div className="inquiry-field">
          <label htmlFor="inquiry-name">Your Name <span>(Required)</span></label>
          <input id="inquiry-name" name="name" autoComplete="name" required={true} maxLength="120" aria-describedby="name-error" />
          <p id="name-error" className="field-error" hidden={true}></p>
        </div>
        <div className="inquiry-field">
          <label htmlFor="inquiry-reply">Email Or Phone <span>(Required)</span></label>
          <input id="inquiry-reply" name="replyTo" type="text" autoComplete="email" required={true} maxLength="200" aria-describedby="reply-help replyTo-error" />
          <p id="reply-help" className="field-help">Whichever You Prefer Us To Use.</p>
          <p id="replyTo-error" className="field-error" hidden={true}></p>
        </div>
        <div className="inquiry-field">
          <label htmlFor="inquiry-location">Project Location <span>(Optional)</span></label>
          <input id="inquiry-location" name="location" autoComplete="address-level2" placeholder="City Or ZIP Code" maxLength="160" />
        </div>
        <div className="inquiry-field">
          <label htmlFor="inquiry-service">What Do You Need? <span>(Optional)</span></label>
          <select id="inquiry-service" name="service">
            <option value="">Not Sure Yet</option>
            <option>Grading</option><option>Paving And Concrete</option><option>Asphalt Maintenance</option><option>Seal Coating And Striping</option><option>More Than One Service</option>
          </select>
        </div>
        <div className="inquiry-field">
          <label htmlFor="inquiry-timeline">Preferred Timeline <span>(Optional)</span></label>
          <select id="inquiry-timeline" name="timeline"><option value="">Select a timeframe</option><option>As soon as possible</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>Just planning</option></select>
        </div>
        <div className="inquiry-field">
          <label htmlFor="inquiry-size">Approximate Size <span>(Optional)</span></label>
          <input id="inquiry-size" name="size" maxLength="160" placeholder="Square footage or dimensions, if known" />
        </div>
        <div className="inquiry-field inquiry-field-wide">
          <label htmlFor="inquiry-project">Project Details <span>(Required)</span></label>
          <textarea id="inquiry-project" name="project" rows="4" required={true} maxLength="5000" placeholder="What Would You Like Done? A Few Sentences Are Plenty." aria-describedby="project-error"></textarea>
          <p id="project-error" className="field-error" hidden={true}></p>
        </div>
      </div>
      <div className="inquiry-submit">
        <button className="button button-primary" type="submit" disabled={true}>Request Quote</button>
        <p id="inquiry-status" className="inquiry-status" role="status" aria-live="polite">{readInquiryMailConfig()
          ? 'We’ll Use Your Contact Details To Reply About Your Project.'
          : 'Quote delivery is being connected. Please call (661) 361-7840 to request a quote.'}</p>
      </div>
      <noscript><p className="field-help">Please Call <a href="tel:+16613617840">(661) 361-7840</a> To Discuss Your Project.</p></noscript>
    </form>
  </main>
    <SiteFooter currentPath="/contact" />
    <StructuredData path="/contact" title="Request A Quote | Bowman Construction" description="Contact Bowman Construction About Grading, Paving, Concrete, Asphalt Maintenance, Seal Coating, Or Striping. Share Your Project Details Or Call (661) 361-7840." />
    <Interactions />
  </div>);
}
