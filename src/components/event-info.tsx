import { event } from "@/config/event";
import { GiftIcon } from "@/components/decor";

export function EventInfo() {
  return (
    <>
      <section className="section" aria-labelledby="details-heading">
        <h2 id="details-heading">The details</h2>
        <dl className="facts">
          <div>
            <dt>When</dt>
            <dd>
              <time dateTime={event.isoStart}>
                {event.when.weekday}, {event.when.date}
                <span className="fact-time">{event.when.time}</span>
              </time>
            </dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>
              <a
                className="map-link"
                href={event.where.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="map-link"
              >
                {event.where.address}
                <span className="map-hint">Tap to open the map</span>
              </a>
            </dd>
          </div>
          <div>
            <dt>Wear</dt>
            <dd>{event.wear}</dd>
          </div>
          <div>
            <dt>Host</dt>
            <dd>{event.host}</dd>
          </div>
        </dl>
      </section>

      <section className="section" aria-labelledby="plan-heading">
        <h2 id="plan-heading">The plan</h2>
        <ol className="plan">
          {event.plan.map((item) => (
            <li key={item.time}>
              <p className="plan-time">{item.time}</p>
              <p className="plan-detail">{item.detail}</p>
              {"note" in item && item.note ? <p className="plan-note">{item.note}</p> : null}
            </li>
          ))}
        </ol>
      </section>

      <section className="santa-card" aria-labelledby="santa-heading" data-testid="dirty-santa">
        <GiftIcon className="gift-icon" />
        <h2 id="santa-heading">{event.dirtySanta.title}</h2>
        <p className="gift-amount">{event.dirtySanta.reminder}</p>
        <p className="gift-when">{event.dirtySanta.when}</p>
      </section>
    </>
  );
}
