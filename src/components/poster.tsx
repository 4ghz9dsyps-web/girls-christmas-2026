import { event } from "@/config/event";
import { Bow, Burst, MartiniIcon, Sparkle } from "@/components/decor";
import { SantaMartini } from "@/components/santa";

export function Poster() {
  return (
    <header className="hero">
      <div className="title-row">
        <Sparkle className="title-spark" />
        <h1>{event.title}</h1>
        <Sparkle className="title-spark" />
      </div>

      <div className="poster" data-testid="poster">
        <Bow className="poster-bow" />
        <div className="poster-frame">
          <Burst className="spark s1" />
          <Sparkle className="spark s2" />
          <Sparkle className="spark s3" />
          <Burst className="spark s4" />
          <Sparkle className="spark s5" />
          <Burst className="spark s6" />
          <Sparkle className="spark s7" />

          <p className="kicker">{event.poster.kicker}</p>
          <p className="script">{event.poster.script}</p>
          <SantaMartini />
          <p className="tagline">{event.poster.tagline}</p>
          <div className="date-row">
            <MartiniIcon className="date-martini" />
            <div className="date-copy">
              <span>{event.poster.shortDate}</span>
              <span className="date-rule" aria-hidden="true" />
              <span>{event.poster.shortTime}</span>
            </div>
            <MartiniIcon className="date-martini" />
          </div>
        </div>
        <div className="cane" aria-hidden="true" />
      </div>
    </header>
  );
}
