import { TOOLS } from '../../data/home';
import { asset } from '../../lib/asset';
import { StatusPill, WatchedlyMark } from './marks';
import shared from './Home.module.css';
import styles from './Products.module.css';

const img = (name: string) => asset(`assets/home/${name}.webp`);

/** Six pieces of the Tydee UI: web platform on the left, the cleaner's phone on the right. */
function TydeeShowcase() {
  return (
    <div className={styles.showcase}>
      <div className={`${styles.showcaseCol} ${styles.colWide}`}>
        <div className={styles.window}>
          <div className={styles.windowBar}>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span className={styles.windowLabel}>Team schedule</span>
          </div>
          <img
            src={img('tydee-schedule')}
            alt="Tydee web platform: the weekly schedule, one lane per cleaner"
            width={1400}
            height={1010}
            loading="lazy"
          />
        </div>
        <img
          src={img('tydee-assign')}
          alt="Tydee assign dialog: see which cleaners are free for a job and pick the team"
          width={1200}
          height={516}
          loading="lazy"
        />
      </div>
      <div className={styles.showcaseCol}>
        <img
          src={img('tydee-jobs')}
          alt="Tydee jobs list: every booking grouped by day, with status and revenue"
          width={760}
          height={1098}
          loading="lazy"
        />
        <img
          src={img('tydee-time')}
          alt="Tydee time entries: hours logged from the field, with labor cost"
          width={760}
          height={258}
          loading="lazy"
        />
      </div>
      <div className={`${styles.showcaseCol} ${styles.colNarrow}`}>
        <img
          src={asset('assets/tydee-app-01-hero.webp')}
          alt="Tydee mobile app: today's jobs"
          width={660}
          height={1434}
          loading="lazy"
          className={styles.phone}
        />
        <img
          src={img('tydee-revenue')}
          alt="Tydee revenue card: total revenue for the period"
          width={480}
          height={267}
          loading="lazy"
        />
      </div>
    </div>
  );
}

function Tydee() {
  return (
    <article id="tydee" className={`${styles.tile} ${styles.tydee}`}>
      <div className={styles.split}>
        <div className={styles.splitCol}>
          <div className={styles.tileHead}>
            <img
              src={img('tydee-logo')}
              alt="Tydee"
              width={710}
              height={260}
              className={styles.tydeeLogo}
            />
            <StatusPill status="live" />
          </div>
          <p className={styles.label}>startup · co-founder · web + mobile</p>
          <h3 className={styles.title}>Software to run a cleaning business.</h3>
        </div>
        <div className={styles.splitCol}>
          <p className={styles.body}>
            A web platform and a mobile app. Clients book and get a price online, the owner runs the
            week from the web, cleaners clock in from their phone, and revenue sits next to wages
            and costs. One of three founders; I worked across the whole platform and now lead
            mobile.
          </p>
          <a href="https://www.tydee.io/" target="_blank" rel="noopener" className={styles.cta}>
            tydee.io ↗
          </a>
        </div>
      </div>
      <TydeeShowcase />
    </article>
  );
}

function Watchedly() {
  return (
    <article id="watchedly" className={`${styles.tile} ${styles.bleed} ${styles.watchedly}`}>
      <div className={styles.tileHead}>
        <span className={styles.watchedlyName}>
          <WatchedlyMark size={34} />
          Watchedly
        </span>
        <StatusPill status="live" />
      </div>
      <p className={styles.label}>own product · creator</p>
      <h3 className={styles.title}>Everything you watch, in one library.</h3>
      <p className={styles.body}>
        A Chrome extension records what you play on Netflix, HBO Max, Apple TV and Flow. When a
        match isn’t confident, it asks instead of guessing.
      </p>
      <a href="https://watchedly.app" target="_blank" rel="noopener" className={styles.cta}>
        watchedly.app ↗
      </a>
      <img
        src={img('watchedly-home')}
        alt="Watchedly home: continue watching, your list and recently watched"
        width={1208}
        height={900}
        loading="lazy"
        className={styles.shot}
      />
    </article>
  );
}

function Patio() {
  return (
    <article id="patio" className={`${styles.tile} ${styles.bleed} ${styles.patio}`}>
      <div className={styles.tileHead}>
        <span className={styles.patioName}>
          patio<span>.</span>
        </span>
        <StatusPill status="pre-launch" />
      </div>
      <p className={styles.label}>own startup · Buenos Aires</p>
      <h3 className={styles.title}>Creative spaces by the hour, day or month.</h3>
      <p className={styles.body}>
        A two-sided marketplace for renting art studios, rehearsal rooms and photo studios in Buenos
        Aires. Artists search by type and barrio; hosts publish a space and manage its calendar.
      </p>
      <span className={styles.soon}>Launching soon</span>
      <img
        src={img('patio-landing')}
        alt="patio. landing page: a photo studio in Buenos Aires from AR$ 3.500 per hour"
        width={1400}
        height={897}
        loading="lazy"
        className={styles.shot}
      />
    </article>
  );
}

function Clanario() {
  return (
    <article id="clanario" className={`${styles.tile} ${styles.bleed} ${styles.clanario}`}>
      <div className={styles.tileHead}>
        <span className={styles.clanarioName}>Clanario</span>
        <StatusPill status="pre-launch" label="closed demo" />
      </div>
      <p className={styles.label}>own product · founder</p>
      <h3 className={styles.title}>A family’s health, money and lists in one place.</h3>
      <p className={styles.body}>
        A family organizer. Documents with expiry warnings, medication reminders, a shared calendar,
        shopping lists and household budgets, where everyone at home can see them.
      </p>
      <a href="https://clanario.com/" target="_blank" rel="noopener" className={styles.cta}>
        clanario.com ↗
      </a>
      <img
        src={asset('assets/clanario-home.webp')}
        alt="Clanario landing page: “Did anybody buy milk?” next to a felt family sitting on the roof of their house"
        width={1280}
        height={720}
        loading="lazy"
        className={styles.shot}
      />
    </article>
  );
}

function ThreeMangos() {
  return (
    <article id="threemangos" className={`${styles.tile} ${styles.bleed} ${styles.threemangos}`}>
      <div className={styles.tileHead}>
        <span className={styles.threemangosName}>ThreeMangos</span>
        <StatusPill status="live" />
      </div>
      <p className={styles.label}>agency · co-founder · Buenos Aires</p>
      <h3 className={styles.title}>We design, build and launch digital products.</h3>
      <p className={styles.body}>
        A founder-led digital agency: websites, e-commerce, custom software, mobile apps and AI
        automations. I work directly with our clients, from scoping the problem to launch.
      </p>
      <a href="https://threemangos.agency/" target="_blank" rel="noopener" className={styles.cta}>
        threemangos.agency ↗
      </a>
      <img
        src={asset('assets/threemangos-home.webp')}
        alt="ThreeMangos home page: Three Mangos Agency, a digital agency in Buenos Aires"
        width={1280}
        height={720}
        loading="lazy"
        className={styles.shot}
      />
    </article>
  );
}

function RemoteGo() {
  return (
    <article id="remotego" className={`${styles.tile} ${styles.bleed} ${styles.remotego}`}>
      <div className={styles.remotegoText}>
        <div className={styles.tileHead}>
          <span className={styles.remotegoName}>REMOTEGO</span>
          <StatusPill status="pre-launch" label="pre-launch · internal testing" />
        </div>
        <p className={styles.label}>own product · macOS</p>
        <h3 className={styles.title}>Track honestly. Invoice instantly.</h3>
        <p className={styles.body}>
          A native menu-bar time tracker for freelancers. Your Mac records the day, you label it
          once, and it becomes a PDF invoice. Local SQLite, no cloud, no account.
        </p>
        <span className={styles.soon}>Launching soon</span>
      </div>
      <img
        src={img('remotego-day')}
        alt="RemoteGo Day view: a recorded timeline, the blocks that need a decision and unbilled revenue per client"
        width={1600}
        height={1025}
        loading="lazy"
        className={styles.remotegoShot}
      />
    </article>
  );
}

function Tools() {
  return (
    <div className={styles.row}>
      {TOOLS.map((tool) => (
        <article key={tool.name} className={`${styles.tool} ${styles[`tool-${tool.tone}`]}`}>
          <p className={styles.toolKind}>{tool.kind}</p>
          <h3 className={styles.toolName}>{tool.name}</h3>
          <p className={styles.toolBody}>{tool.body}</p>
          {tool.link && (
            <a href={tool.link.href} target="_blank" rel="noopener" className={styles.toolLink}>
              {tool.link.label}
            </a>
          )}
          {tool.note && <span className={styles.toolNote}>{tool.note}</span>}
        </article>
      ))}
    </div>
  );
}

export function Products() {
  return (
    <section id="products" className={styles.products} aria-labelledby="products-title">
      <div className={shared.sectionHead}>
        <h2 id="products-title" className={shared.sectionTitle}>
          Products and tools
        </h2>
        <p className={shared.sectionNote}>5 products · 3 tools · and the agency I co-founded</p>
      </div>
      <Tydee />
      <div className={styles.row}>
        <Watchedly />
        <Patio />
      </div>
      <div className={styles.row}>
        <Clanario />
        <ThreeMangos />
      </div>
      <RemoteGo />
      <Tools />
    </section>
  );
}
