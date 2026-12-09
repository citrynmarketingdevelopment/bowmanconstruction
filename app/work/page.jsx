import Link from 'next/link';
import SiteHeader from '../../components/site-header';
import SiteFooter from '../../components/site-footer';
import Interactions from '../../components/interactions';
import StructuredData from '../../components/structured-data';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata("/work", "Asphalt Paving Project Photos | Bowman Construction", "Explore Bowman Construction’s Asphalt Paving, Compaction, And Hand-Finishing Photos. See The Family Crew And Equipment At Work.");

export default function Page() {
  return (<div className="inner-page">
    <a className="skip-link" href="#main">Skip To Content</a>
    <SiteHeader currentPath="/work" />
    {/* Static content is rendered by Next.js on the server. */}
    <main id="main">
    <section className="work-intro frame" aria-labelledby="work-title">
      <h1 id="work-title">Out On<br />The Job</h1>
      <p>A selection from the jobsite: asphalt preparation, paving, hand finishing, and compaction.</p>
    </section>
    <div className="gallery-section frame">
      <div className="gallery-controls" role="group" aria-label="Filter Work Photos">
        <button className="gallery-filter" data-filter="all" aria-pressed="true">All Work</button>
        <button className="gallery-filter" data-filter="paving" aria-pressed="false">Paving</button>
        <button className="gallery-filter" data-filter="compaction" aria-pressed="false">Compaction</button>
        <button className="gallery-filter" data-filter="crew" aria-pressed="false">Our Crew</button>
        <button className="gallery-filter" data-filter="equipment" aria-pressed="false">Equipment</button>
      </div>
      <div className="gallery-grid">
        <a className="gallery-card reveal" href="/assets/photos/bowman-asphalt-loading.webp" data-category="crew" data-caption="Loading Asphalt At The Jobsite" aria-label="View Photo: Loading Asphalt At The Jobsite">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-asphalt-loading.webp" width="800" height="600" alt="Loading Asphalt At The Jobsite" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-construction-roller-operator-compacting-fresh-road-surface.webp" data-category="compaction" data-caption="Compacting The Fresh Surface" aria-label="View Photo: Compacting The Fresh Surface">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-construction-roller-operator-compacting-fresh-road-surface.webp" width="800" height="1000" alt="Compacting The Fresh Surface" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-construction-asphalt-paver-laying-new-road-surface.webp" data-category="paving" data-caption="Bowman Paver On The Road" aria-label="View Photo: Bowman Paver On The Road">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-construction-asphalt-paver-laying-new-road-surface.webp" width="800" height="600" alt="Bowman Paver On The Road" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-construction-operator-driving-asphalt-paving-machine.webp" data-category="paving" data-caption="Operating The Asphalt Paver" aria-label="View Photo: Operating The Asphalt Paver">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-construction-operator-driving-asphalt-paving-machine.webp" width="800" height="533" alt="Operating The Asphalt Paver" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-construction-worker-hand-raking-hot-asphalt-at-screed.webp" data-category="crew" data-caption="Hand Finishing At The Screed" aria-label="View Photo: Hand Finishing At The Screed">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-construction-worker-hand-raking-hot-asphalt-at-screed.webp" width="800" height="600" alt="Hand Finishing At The Screed" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-construction-asphalt-paver-hopper-closeup.webp" data-category="equipment" data-caption="A Closer Look At The Equipment" aria-label="View Photo: A Closer Look At The Equipment">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-construction-asphalt-paver-hopper-closeup.webp" width="800" height="1067" alt="A Closer Look At The Equipment" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-construction-pneumatic-tire-roller-compacting-asphalt-road.webp" data-category="compaction" data-caption="The Final Compaction Pass" aria-label="View Photo: The Final Compaction Pass">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-construction-pneumatic-tire-roller-compacting-asphalt-road.webp" width="800" height="600" alt="The Final Compaction Pass" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-paver-operator.webp" data-category="equipment" data-caption="At The Paver Controls" aria-label="View Photo: At The Paver Controls">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-paver-operator.webp" width="800" height="1067" alt="At The Paver Controls" loading="lazy" /></div>
        </a>
      </div>
    </div>
    <section className="gallery-cta frame" aria-labelledby="work-cta-title"><h2 id="work-cta-title">Your Project<br />Our Next Job</h2><Link className="button button-primary" href="/contact">Let’s Talk About Your Project</Link></section>
  </main><dialog className="photo-dialog" aria-label="Jobsite Photo Viewer">
    <div className="dialog-toolbar"><p>Bowman Jobsite Photography</p><button className="dialog-close" aria-label="Close Photo Viewer">Close ×</button></div>
    <img className="dialog-image" alt="" />
    <div className="dialog-controls"><button data-prev="" aria-label="Previous Photo">Previous</button><p className="dialog-caption"></p><button data-next="" aria-label="Next Photo">Next</button></div>
  </dialog>
    <SiteFooter currentPath="/work" />
    <StructuredData path="/work" title="Asphalt Paving Project Photos | Bowman Construction" description="Explore Bowman Construction’s Asphalt Paving, Compaction, And Hand-Finishing Photos. See The Family Crew And Equipment At Work." />
    <Interactions />
  </div>);
}
