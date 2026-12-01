import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import Action from './Action';
import { ArrowUpRight } from './Icons';
import { equipment, filters } from '../data/site';

export default function Equipment({ filter, onFilter, onInquiry }) {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  const visible = filter === 'all' ? equipment : equipment.filter((item) => item.category === filter);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }
    if (!selected && dialog.open) dialog.close();
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setSelected(null);
      document.body.style.overflow = '';
    };
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  const requestDetails = () => {
    if (!selected) return;
    onInquiry(selected.name);
    dialogRef.current?.close();
  };

  return (
    <section className="equipment" id="equipment" aria-labelledby="equipment-title">
      <div className="container">
        <div className="equipment__head">
          <div>
            <Reveal as="p" className="eyebrow eyebrow--ink">
              <span className="eyebrow-dot" aria-hidden="true" />
              Catalog
            </Reveal>
            <Reveal as="h2" className="equipment__title" id="equipment-title" delay={60}>
              Featured equipment
            </Reveal>
          </div>
          <Reveal as="p" className="equipment__note" delay={120}>
            A selection from the Vanta floor. Every piece is available in multiple frame
            finishes and upholsteries to suit your space.
          </Reveal>
        </div>

        <Reveal className="equipment__controls" delay={80}>
          <div className="filters" role="group" aria-label="Filter equipment by category">
            {filters.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`filter ${filter === item.id ? 'is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => onFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="equipment__count" aria-live="polite">
            {String(visible.length).padStart(2, '0')} pieces
          </p>
        </Reveal>

        <div className="eq-grid" key={filter}>
          {visible.map((item, index) => (
            <Reveal
              as="div"
              className="eq-card-wrap"
              key={item.id}
              delay={Math.min(index * 60, 240)}
            >
              <button
                type="button"
                className="eq-card"
                onClick={() => setSelected(item)}
                aria-label={`View details for ${item.name}`}
              >
                <span className="eq-card__media">
                  <img
                    src={item.image}
                    srcSet={`${item.imageSmall} 700w, ${item.image} 1024w`}
                    sizes="(min-width: 1100px) 380px, (min-width: 700px) 42vw, 88vw"
                    width="1024"
                    height="1024"
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="eq-card__body">
                  <span className="eq-card__category">{item.categoryLabel}</span>
                  <span className="eq-card__name">{item.name}</span>
                  <span className="eq-card__link">
                    View details
                    <ArrowUpRight size={13} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="equipment__foot" delay={100}>
          <p>Looking for something specific? Our floor planning team can source it.</p>
          <Action href="#contact" variant="dark">
            Talk to our team
          </Action>
        </Reveal>
      </div>

      <dialog
        className="equipment-dialog"
        ref={dialogRef}
        aria-labelledby="equipment-dialog-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {selected && (
          <div className="dialog__grid">
            <div className="dialog__media">
              <img
                src={selected.image}
                width="1024"
                height="1024"
                alt={selected.alt}
                decoding="async"
              />
            </div>
            <div className="dialog__body">
              <p className="eyebrow eyebrow--ink">
                <span className="eyebrow-dot" aria-hidden="true" />
                {selected.categoryLabel}
              </p>
              <h3 className="dialog__title" id="equipment-dialog-title">
                {selected.name}
              </h3>
              <p className="dialog__copy">{selected.description}</p>
              <p className="dialog__note">
                Frame finishes and upholstery options are confirmed with your specification.
              </p>
              <div className="dialog__actions">
                <Action onClick={requestDetails} variant="dark" size="sm">
                  Request details
                </Action>
                <button type="button" className="dialog__close" onClick={() => dialogRef.current?.close()}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
