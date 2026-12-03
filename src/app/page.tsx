import { DishSignup } from "@/components/dish-signup";
import { EventInfo } from "@/components/event-info";
import { Poster } from "@/components/poster";
import { event } from "@/config/event";

export default function HomePage() {
  return (
    <div className="sheet">
      <a className="skip" href="#dishes">
        Skip to dish sign-up
      </a>
      <Poster />
      <EventInfo />
      <DishSignup />
      <footer className="footer">
        <p className="host">Hosted by {event.host}</p>
        <p>
          {event.wear} · {event.poster.shortDate} · {event.poster.shortTime}
        </p>
        <div className="cane" aria-hidden="true" />
      </footer>
    </div>
  );
}
