import Link from 'next/link';
import SiteHeader from './../components/site-header';
import ServiceOverview from './../components/service-overview';
import SiteFooter from './../components/site-footer';
import Interactions from './../components/interactions';
import StructuredData from './../components/structured-data';
import { pageMetadata } from './../lib/seo';

export const metadata = pageMetadata("/", "Bowman Construction | Grading, Asphalt Paving & Concrete", "Bowman Construction Offers Grading, Asphalt Paving, Concrete, Asphalt Maintenance, Seal Coating, And Striping. Call (661) 361-7640 To Discuss Your Project.");

export default function Page() {
  return (<div className="">
    <a className="skip-link" href="#main">Skip To Content</a>
    <SiteHeader currentPath="/" />
    {/* Static content is rendered by Next.js on the server. */}
    <main id="main">
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero-photo" src="/assets/photos/bowman-construction-pneumatic-tire-roller-compacting-asphalt-road.webp" width="2048" height="1536" alt="Bowman Construction Operator Compacting Fresh Asphalt With A Pneumatic Tire Roller" fetchPriority="high" />
      <video className="hero-photo hero-video" muted={true} loop={true} playsInline={true} preload="none" poster="/assets/photos/bowman-construction-pneumatic-tire-roller-compacting-asphalt-road.webp" aria-hidden="true" tabIndex="-1">
        <source data-src="/assets/video/bowman-construction-header.webm" type="video/webm" />
      </video>
      <button className="hero-video-toggle" type="button" hidden={true}>Pause Video</button>
      <div className="hero-content frame">
        <h1 id="hero-title"><span>Bowman</span><span>Construction</span></h1>
        <div className="hero-bottom">
          <p>Grading, Asphalt Paving, And Concrete.<br />A Family Name Behind Every Job.</p>
          <Link className="button button-primary quote-button" href="/contact">Request a Quote</Link>
        </div>
      </div>
    </section>

    <section id="services" className="services section frame" aria-label="Our Services">
      <ServiceOverview />

    </section>

    <section className="work-section section frame" aria-labelledby="work-title">
      <div className="section-heading reveal"><h2 id="work-title">Our Work</h2><div><p>Out On The Job. Down To The Details.<br />Take A Closer Look At The Bowman Crew In Action.</p><Link className="text-link" href="/work">Explore Our Work</Link></div></div>
      <div className="featured-work">
        <Link className="work-image reveal" href="/work#paving">
          <div className="image-wrap"><img src="/assets/photos/bowman-asphalt-loading.webp" width="2048" height="1536" alt="Bowman Worker Loading Asphalt At The Jobsite" loading="lazy" /></div>
          <div className="image-caption"><h3>Every Layer Matters</h3><span>Preparing The Asphalt</span></div>
        </Link>
        <Link className="work-image reveal" href="/work#compaction">
          <div className="image-wrap"><img src="/assets/photos/bowman-construction-tandem-roller-compacting-asphalt-with-water-spray.webp" width="1638" height="2048" alt="Tandem Drum Roller Compacting Fresh Asphalt With Water Spray" loading="lazy" /></div>
          <div className="image-caption"><h3>The Final Pass</h3><span>Compaction</span></div>
        </Link>

      </div>
    </section>

    <section id="about" className="about-section section" aria-labelledby="about-title">
      <div className="about-layout frame">
        <div className="about-image reveal"><img src="/assets/photos/bowman-construction-crew-in-company-shirts.webp" width="2048" height="1536" alt="Bowman Crew Wearing Company Shirts Beside The Asphalt Paver" loading="lazy" /></div>
        <div className="about-copy reveal">
          <h2 id="about-title">Our Name<br />Our Standards</h2>
          <p>Owned and operated by Ron Bowman, Bowman Construction brings hands-on experience since 1995 in the paving and construction industry.</p>
          <p>That Experience Lives On The Jobsite: In The Preparation, The Equipment, And The Attention Given To The Finish. When Our Name Is On The Work, We Take It Personally.</p>
          <div className="experience"><p>Building trust<br />since</p><strong>1995</strong></div>
          <Link className="text-link" href="/our-story">Meet Bowman Construction</Link>
        </div>
      </div>
    </section>

    <section id="questions" className="faq-section section frame" aria-labelledby="questions-title">
      <div className="section-heading reveal"><h2 id="questions-title">Project Questions</h2></div>
      <div className="faq-list">
        <details className="faq-item" name="project-questions">
          <summary id="project-question-1"><span>What Services Do You Offer?</span><span className="faq-indicator" aria-hidden="true"></span></summary>
          <div className="faq-answer"><p>Bowman Construction Offers Grading, Asphalt Paving And Concrete, Asphalt Maintenance, Seal Coating, And Striping. Tell Us About Your Property And The Work You Have In Mind.</p></div>
        </details>
        <details className="faq-item" name="project-questions">
          <summary id="project-question-2"><span>Can You Help With Existing Asphalt?</span><span className="faq-indicator" aria-hidden="true"></span></summary>
          <div className="faq-answer"><p>Yes. Our Services Include Asphalt Maintenance, Seal Coating, And Striping. We’ll Discuss The Condition Of Your Pavement And The Work It Needs.</p></div>
        </details>
        <details className="faq-item" name="project-questions">
          <summary id="project-question-3"><span>How Do I Start A Project?</span><span className="faq-indicator" aria-hidden="true"></span></summary>
          <div className="faq-answer"><p>Call Bowman Construction At (661) 361-7640. Share Your Project Location, The Work Needed, And Your Ideal Timeline So We Can Discuss The Next Steps.</p></div>
        </details>
        <details className="faq-item" name="project-questions">
          <summary id="project-question-4"><span>What Should I Have Ready?</span><span className="faq-indicator" aria-hidden="true"></span></summary>
          <div className="faq-answer"><p>Your Project Location, A Description Of The Work, Approximate Dimensions, And Your Preferred Timeline Are A Helpful Starting Point. Photos Can Help Explain The Current Surface And Site Conditions.</p></div>
        </details>
        <details className="faq-item" name="project-questions">
          <summary id="project-question-5"><span>Is Bowman Construction A Family Business?</span><span className="faq-indicator" aria-hidden="true"></span></summary>
          <div className="faq-answer"><p>Yes. Owned and operated by Ron Bowman, Bowman Construction brings hands-on experience since 1995 in the paving and construction industry.</p></div>
        </details>
      </div>
    </section>

    <section id="contact" className="contact-section section frame" aria-labelledby="contact-title">
      <div className="contact-heading reveal"><h2 id="contact-title">Let’s Get<br /> To Work</h2><img className="contact-heading-photo" src="/assets/photos/bowman-roller-at-work.webp" width="2048" height="1536" alt="Bowman Roller And Operator Compacting Fresh Asphalt" loading="lazy" /></div>
      <div className="contact-panel reveal">
        <div><h3>Talk To Bowman</h3><p>Give Us A Call To Discuss The Job And The Next Steps.</p><a className="contact-phone" href="tel:+16613617640">(661) 361-7640</a></div>
        <div className="contact-action"><Link className="button button-primary quote-button" href="/contact">Request a Quote</Link></div>
      </div>
      <p className="contact-note">Have Your Project Location, The Work Needed, And Your Ideal Timeline Ready. We’ll Take It From There.</p>
    </section>
  </main>
    <SiteFooter currentPath="/" />
    <StructuredData path="/" title="Bowman Construction | Grading, Asphalt Paving & Concrete" description="Bowman Construction Offers Grading, Asphalt Paving, Concrete, Asphalt Maintenance, Seal Coating, And Striping. Call (661) 361-7640 To Discuss Your Project." />
    <Interactions />
  </div>);
}
