import Reveal from './Reveal';
import { ArrowUpRight } from './Icons';
import { services } from '../data/site';

export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services__head">
          <Reveal as="p" className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Services
          </Reveal>
          <Reveal as="h2" className="services__title" id="services-title" delay={60}>
            More than equipment.
          </Reveal>
          <Reveal as="p" className="services__intro" delay={120}>
            A gym is a system — floor flow, equipment mix, install and upkeep. We take
            responsibility for all of it, from the first sketch to the tenth year of service.
          </Reveal>
        </div>

        <div className="services__list">
          {services.map((service, index) => (
            <Reveal
              as="article"
              className={`service-row ${index % 2 === 1 ? 'service-row--reverse' : ''}`}
              key={service.title}
              delay={40}
            >
              <div className="service-row__media">
                <img
                  src={service.image}
                  srcSet={`${service.imageSmall} 900w, ${service.image} ${service.width}w`}
                  sizes="(min-width: 900px) 42vw, 92vw"
                  width={service.width}
                  height={service.height}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="service-row__content">
                <div className="service-row__top">
                  <span className="service-row__index">{service.index}</span>
                  <span className="service-row__rule" aria-hidden="true" />
                </div>
                <h3 className="service-row__title">{service.title}</h3>
                <p className="service-row__copy">{service.description}</p>
                <a className="text-link" href="#contact">
                  Start a project
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
