import Link from 'next/link';
import SiteHeader from '../../components/site-header';
import SiteFooter from '../../components/site-footer';
import Interactions from '../../components/interactions';
import StructuredData from '../../components/structured-data';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata("/our-story", "About Us | Bowman Construction", "Owned and operated by Ron Bowman, Bowman Construction brings hands-on experience since 1995 in paving and construction, with a commitment to quality workmanship.");

export default function Page() {
  return (<div className="inner-page">
    <a className="skip-link" href="#main">Skip To Content</a>
    <SiteHeader currentPath="/our-story" />
    {/* Static content is rendered by Next.js on the server. */}
    <main id="main" className="story-page">
    <section className="page-intro frame" aria-labelledby="page-title">
      <div className="page-intro-copy"><h1 id="page-title">Our Name<br />Our Standards</h1><p>Bowman Construction is built on experience dating back to 1995, hard work, and a commitment to doing things right.</p><Link className="text-link" href="/contact">Talk To Bowman</Link></div>
      <img className="story-intro-photo" src="/assets/photos/bowman-construction-paving-crew-finishing-asphalt-along-curb.webp" width="2048" height="1536" alt="Bowman Crew Working Together Around The Asphalt Paver" fetchPriority="high" />
    </section>
    <section className="story-content frame" aria-labelledby="experience-title">
      <div className="story-experience"><p>Hands-on experience<br />since</p><strong>1995</strong></div>
      <div className="story-copy"><h2 id="experience-title">Experience That Lasts</h2><p>Owned and operated by Ron Bowman, Bowman Construction brings hands-on experience since 1995 in the paving and construction industry. Throughout his career, Ron has developed a reputation for understanding the demands of the job, delivering quality workmanship, and building lasting relationships with customers.</p><p>With a foundation rooted in the paving industry, Bowman Construction understands that every project requires proper planning, dependable crews, quality materials, and attention to detail. From asphalt paving and maintenance to concrete, grading, and site work, our focus is on providing dependable construction solutions and results that stand the test of time.</p></div>
    </section>
    <section className="story-work frame" aria-labelledby="story-work-title">
      <img src="/assets/photos/bowman-roller-along-roadway.webp" width="1536" height="2048" alt="Bowman Roller Along The Roadway" loading="lazy" />
      <div><h2 id="story-work-title">A Hands-On Approach</h2><p>We believe a company’s reputation is earned through its work. That’s why we approach every project with the same commitment to quality, accountability, and customer satisfaction, regardless of its size.</p><p>At Bowman Construction, we’re proud of the experience behind our name and the relationships we’ve built along the way. Our goal is simple: deliver quality work, earn our customers’ trust, and build something that lasts.</p><Link className="text-link" href="/work">See Our Crew At Work</Link></div>
    </section>
    <section className="page-cta frame"><h2>Put Our Name Behind Your Job</h2><Link className="button button-primary" href="/contact">Discuss Your Project</Link></section>
  </main>
    <SiteFooter currentPath="/our-story" />
    <StructuredData path="/our-story" title="About Us | Bowman Construction" description="Owned and operated by Ron Bowman, Bowman Construction brings hands-on experience since 1995 in paving and construction, with a commitment to quality workmanship." />
    <Interactions />
  </div>);
}
