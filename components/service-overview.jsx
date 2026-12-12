import Link from 'next/link';

const services = [
  { id: 'grading', name: 'Grading', description: 'Site grading and base preparation. A solid foundation for the work ahead.' },
  { id: 'paving-concrete', name: 'Paving & Concrete', description: 'Asphalt paving and concrete work, planned around your property and finished with care.' },
  { id: 'asphalt-maintenance', name: 'Asphalt Maintenance', description: 'Care and maintenance suited to the condition of your existing pavement.' },
  { id: 'seal-coating-striping', name: 'Seal Coating & Striping', description: 'Protect the surface and bring definition back with clear pavement markings.' },
];

export default function ServiceOverview() {
  return <>
    <div className="service-overview">
      {services.map(service => <article className="service-entry" id={service.id} key={service.id}>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <Link className="text-link" href={`/contact?service=${encodeURIComponent(service.name)}`}>Discuss {service.name}</Link>
      </article>)}
    </div>
    <figure className="service-jobsite reveal">
      <img src="/assets/photos/bowman-construction-road-paving-crew-operating-asphalt-paver.webp" width="2048" height="1536" alt="Bowman crew operating an asphalt paver during a road paving operation" loading="lazy" />
    </figure>
  </>;
}
