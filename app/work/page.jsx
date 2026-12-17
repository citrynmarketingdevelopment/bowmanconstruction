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
        <a className="gallery-card reveal" href="/assets/photos/bowman-asphalt-delivery-into-hopper.webp" data-category="paving" data-caption="Asphalt Delivery Into The Paver Hopper" aria-label="View Photo: Asphalt Delivery Into The Paver Hopper">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-asphalt-delivery-into-hopper.webp" width="800" height="1067" alt="Asphalt Delivery Into The Paver Hopper" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-roller-working-road-edge.webp" data-category="compaction" data-caption="Roller Compacting The Road Edge" aria-label="View Photo: Roller Compacting The Road Edge">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-roller-working-road-edge.webp" width="800" height="1000" alt="Roller Compacting The Road Edge" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-crew-hand-finishing-roadway.webp" data-category="crew" data-caption="Bowman Crew Hand Finishing The Roadway" aria-label="View Photo: Bowman Crew Hand Finishing The Roadway">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-crew-hand-finishing-roadway.webp" width="800" height="600" alt="Bowman Crew Hand Finishing The Roadway" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-rollers-on-fresh-pavement.webp" data-category="compaction" data-caption="Two Rollers On Fresh Pavement" aria-label="View Photo: Two Rollers On Fresh Pavement">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-rollers-on-fresh-pavement.webp" width="800" height="600" alt="Two Rollers On Fresh Pavement" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-steel-drum-roller-front-view.webp" data-category="compaction" data-caption="Steel Drum Roller On Fresh Asphalt" aria-label="View Photo: Steel Drum Roller On Fresh Asphalt">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-steel-drum-roller-front-view.webp" width="800" height="600" alt="Steel Drum Roller On Fresh Asphalt" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-pneumatic-roller-rear-view.webp" data-category="equipment" data-caption="Pneumatic Roller On The Job" aria-label="View Photo: Pneumatic Roller On The Job">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-pneumatic-roller-rear-view.webp" width="800" height="600" alt="Pneumatic Roller On The Job" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-water-truck-on-jobsite.webp" data-category="equipment" data-caption="Water Truck At The Jobsite" aria-label="View Photo: Water Truck At The Jobsite">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-water-truck-on-jobsite.webp" width="800" height="1067" alt="Water Truck At The Jobsite" loading="lazy" /></div>
        </a>
        <a className="gallery-card reveal" href="/assets/photos/bowman-tandem-roller-side-view.webp" data-category="compaction" data-caption="Tandem Roller Compacting The Surface" aria-label="View Photo: Tandem Roller Compacting The Surface">
          <div className="image-wrap"><img src="/assets/thumbs/bowman-tandem-roller-side-view.webp" width="800" height="600" alt="Tandem Roller Compacting The Surface" loading="lazy" /></div>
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
