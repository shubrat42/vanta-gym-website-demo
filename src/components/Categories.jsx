import Reveal from './Reveal';
import { ArrowUpRight } from './Icons';
import { categories } from '../data/site';

export default function Categories({ onCategory }) {
  return (
    <section className="categories" aria-labelledby="categories-title">
      <div className="container">
        <Reveal className="categories__panel">
          <div className="categories__head">
            <div>
              <p className="eyebrow eyebrow--ink">
                <span className="eyebrow-dot" aria-hidden="true" />
                Equipment
              </p>
              <h2 className="categories__title" id="categories-title">
                Every discipline.{' '}<br />One floor.
              </h2>
            </div>
            <p className="categories__note">
              Five categories, one system. Spec a single station or build the entire floor
              from a shared design language.
            </p>
          </div>

          <div className="cat-grid">
            {categories.map((category) => (
              <button
                type="button"
                className="cat-card"
                key={category.id}
                onClick={() => onCategory(category.id)}
                aria-label={`Browse ${category.title} equipment`}
              >
                <span className="cat-card__media">
                  <img
                    src={category.image}
                    srcSet={`${category.imageSmall} 560w, ${category.image} 880w`}
                    sizes="(min-width: 1200px) 248px, (min-width: 760px) 30vw, 76vw"
                    width="880"
                    height="1184"
                    alt={category.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="cat-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </span>
                <span className="cat-card__foot">
                  <span className="cat-card__index">{category.index}</span>
                  <span className="cat-card__name">{category.title}</span>
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
