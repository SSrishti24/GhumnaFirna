
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaArrowRight, FaClock } from "react-icons/fa";

import "./HolidayCard.scss";

function HolidayCard({ holiday }) {
  return (
    <article className="holiday-card">
      <Link
        to={`/holidays/${holiday.slug}`}
        className="holiday-card__image-link"
      >
        <div className="holiday-card__image">
          <img src={holiday.image} alt={holiday.name} loading="lazy" />

          <span className="holiday-card__tag">
            {holiday.tag}
          </span>
        </div>
      </Link>

      <div className="holiday-card__content">
        <span className="holiday-card__category">
          {holiday.category}
        </span>

        <h3>{holiday.name}</h3>

        <div className="holiday-card__location">
          <FaMapMarkerAlt />
          <span>{holiday.location}</span>
        </div>

        <p className="holiday-card__description">
          {holiday.description}
        </p>

        <div className="holiday-card__bottom">
          <div>
            <span className="holiday-card__duration">
              <FaClock /> {holiday.duration}
            </span>
            <strong>{holiday.price}</strong>
          </div>

          <Link
            to={`/holidays/${holiday.slug}`}
            className="holiday-card__button"
            aria-label={`Explore ${holiday.name}`}
          >
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default HolidayCard;
