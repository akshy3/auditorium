/* eslint-disable @next/next/no-img-element */
import AnimationsInit from './AnimationsInit'

const COMMITMENT_FORM_URL = ''
const DONATION_FORM_URL = ''

const Icons = {
  seat: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 16V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10"/>
      <path d="M2 17a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-1H2v1z"/>
      <path d="M8 19v2m8-2v2"/>
    </svg>
  ),
  av: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <rect x={2} y={3} width={20} height={14} rx={2}/>
      <path d="M8 21h8m-4-4v4"/>
    </svg>
  ),
  stage: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18"/>
      <path d="M5 21V7l7-4 7 4v14"/>
      <path d="M9 21v-4h6v4"/>
    </svg>
  ),
  light: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
      <circle cx={12} cy={12} r={4}/>
    </svg>
  ),
  ac: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <rect x={2} y={3} width={20} height={8} rx={2}/>
      <path d="M12 11v10m-4-4 4 4 4-4"/>
    </svg>
  ),
  digital: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 20V10M12 20V4M6 20v-6"/>
    </svg>
  ),
  access: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={12} cy={5} r={2}/>
      <path d="m9 11 3-3 3 3m-3-3v8m-3 0H6m6 0h3"/>
    </svg>
  ),
  civil: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M3 7l9-4 9 4M4 10v11m16-11v11M9 21v-5h6v5"/>
    </svg>
  ),
  bank: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11m16-11v11M8 10v11M12 10v11M16 10v11"/>
    </svg>
  ),
  award: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={12} cy={8} r={6}/>
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  ),
  school: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 20h20M4 20V9l8-5 8 5v11"/>
      <path d="M9 20v-6h6v6"/>
      <path d="M12 4v2m-3 4h6"/>
    </svg>
  ),
  book: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  ),
}

type IconKey = keyof typeof Icons

const scopeCategories: [string, string, IconKey][] = [
  ['Seating Refurbishment', 'Refurbishing all auditorium seating for comfort and longevity', 'seat'],
  ['Audio-visual Upgrades', 'Modern AV solution for learning and events', 'av'],
  ['Stage Redesign', 'Stage enhancement and movable steps with facade work', 'stage'],
  ['Lighting & Acoustics', 'Lighting upgrades, echo-proofing and sound panels', 'light'],
  ['Air-conditioning', 'Cooling, ventilation and ceiling improvements', 'ac'],
  ['Digital Infrastructure', 'Technology integration for a smart academic hall', 'digital'],
  ['Accessibility', 'Enhancements for universal access and usability', 'access'],
  ['Civil & Plumbing', 'Toilets, plumbing, generator area and civil works', 'civil'],
]

const scopeItems: [string, string, string][] = [
  ['Civil works', 'Toilets, generator area, front porch, plumbing and sanitary work', '₹15.00L'],
  ['Ceiling', 'Gypsum ceiling for the auditorium main area', '₹6.50L'],
  ['Electrification & lighting', 'Lighting upgrades for an academic and event-ready hall', '₹11.00L'],
  ['Air-conditioning', 'Cooling and comfort improvements', '₹7.50L'],
  ['Flooring', 'PVC vinyl button flooring with laying', '₹1.50L'],
  ['Doors', 'Toughened glass doors with aluminium frame', '₹0.55L'],
  ['Echo-proofing', 'Wall panelling, window closure and soundproof panels', '₹6.50L'],
  ['Stage steps', 'Movable steps with castor wheels', '₹0.30L'],
  ['Front facade', 'Aluminium composite panel facade work', '₹2.25L'],
  ['Seating', 'Refurbishing existing auditorium seats', '₹7.50L'],
  ['Audio & video', 'Modern AV solution for learning and events', '₹11.00L'],
  ['Corridor beautification', 'Improved approach to the auditorium', '₹5.00L'],
  ['Generator', '40 KVA backup power', '₹8.00L'],
  ['Contingency', '10% project buffer', '₹8.26L'],
]

const contributionTiers = [
  { title: 'Diamond Patron', amount: '₹20 Lakhs & Above', recognition: 'Lead recognition and premier visibility across the auditorium', tier: 'diamond' },
  { title: 'Platinum Patron', amount: '₹10 – ₹20 Lakhs', recognition: 'Prominent recognition as a major institutional supporter', tier: 'platinum' },
  { title: 'Gold Patron', amount: '₹5 – ₹10 Lakhs', recognition: 'Major contributor recognition', tier: 'gold' },
  { title: 'Silver Patron', amount: '₹1 – ₹5 Lakhs', recognition: 'Valued supporter recognition', tier: 'silver' },
  { title: 'Friends of SMS', amount: 'Below ₹1 Lakh', recognition: 'Contributor acknowledgement certificate', tier: 'friends' },
]

const participationPaths: [string, string][] = [
  ['Individual Alumni', 'A personal way to honour the place where journeys began, voices were found, and friendships became lifelong.'],
  ['Batch Contributions', 'Pool support batch-wise, build shared recognition, and make participation easier across graduating years.'],
  ['Corporate / CSR', 'Enable larger contributions through alumni-led organisations and institutional relationships.'],
  ['Friends of Prof. Pylee', 'Invite admirers, family, and well-wishers to be part of a lasting tribute to his extraordinary legacy.'],
]

const transparencyItems: [string, string][] = [
  ['Financial transparency', 'Periodic updates on funds raised, allocation, utilisation, and batch/category-wise participation.'],
  ['Execution transparency', 'Milestone-based progress updates with visual documentation of the renovation journey.'],
  ['Governance transparency', 'Clear disclosure of project leadership, committee roles, contractor selection, and procurement processes.'],
  ['Audit and compliance', 'Independent audit and periodic financial reporting accessible to all contributors.'],
]

function CtaButton({ label, url, className = '' }: { label: string; url: string; className?: string }) {
  if (!url) {
    return (
      <button className={`button ${className}`} type="button" disabled>
        {label}<span>Coming soon</span>
      </button>
    )
  }
  return (
    <a className={`button ${className}`} href={url} target="_blank" rel="noreferrer">
      {label}<span>Open Form</span>
    </a>
  )
}

export default function Home() {
  return (
    <div id="app">
      <AnimationsInit />

      <header className="site-header">
        <div className="header-top">
          <a className="brand" href="#top" aria-label="SMS Auditorium campaign home">
            <div className="brand-logos">
              <img src="/assets/sms-logo.png" alt="SMS CUSAT" className="brand-logo-img" />
              <img src="/assets/cusat-logo.jpg" alt="Cochin University of Science and Technology" className="brand-cusat-img" />
            </div>
            <div className="brand-text">
              <strong>Prof. M. V. Pylee Auditorium</strong>
              <small>School of Management Studies · CUSAT</small>
            </div>
          </a>
          <button className="nav-toggle" aria-label="Open navigation menu" aria-expanded="false" aria-controls="site-nav">
            <span className="nav-bar"></span>
            <span className="nav-bar"></span>
            <span className="nav-bar"></span>
          </button>
        </div>
        <nav id="site-nav" aria-label="Campaign sections">
          <a href="#scope">Scope</a>
          <a href="#tiers">Contribute</a>
          <a href="#transparency">Transparency</a>
          <a href="#contact">Contact</a>
          <a href="#tiers" className="nav-cta">Donate Now</a>
        </nav>
      </header>

      <main id="top">

        <section className="hero-section" aria-labelledby="hero-title">
          <img src="/assets/auditorium-interior.png" alt="The proposed Prof. M. V. Pylee Auditorium interior — modern seating, stage and warm lighting" />
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <p className="eyebrow">SMS Auditorium Renovation Campaign · Since 1964</p>
            <h1 id="hero-title">Together, let us<br />rebuild what<br />built us.</h1>
            <p className="hero-copy">A collective alumni-led effort to transform the SMS auditorium into the Prof. M. V. Pylee Auditorium — a future-ready space for learning, leadership, memory, and pride.</p>
            <div className="hero-actions">
              <CtaButton label="Make a Commitment" url={COMMITMENT_FORM_URL} className="primary" />
              <CtaButton label="Complete Donation" url={DONATION_FORM_URL} className="secondary" />
            </div>
            {!COMMITMENT_FORM_URL && !DONATION_FORM_URL && (
              <p className="form-note">Form links will be connected shortly. Contact us to pledge now.</p>
            )}
          </div>
          <div className="hero-stats-bar">
            <div className="hero-stat"><strong>₹90.86L</strong><span>Campaign Target</span></div>
            <div className="hero-stat-sep"></div>
            <div className="hero-stat"><strong>338</strong><span>Proposed Seats</span></div>
            <div className="hero-stat-sep"></div>
            <div className="hero-stat"><strong>#1</strong><span>Non-IIM B-School in Kerala</span></div>
            <div className="hero-stat-sep"></div>
            <div className="hero-stat"><strong>60+</strong><span>Years of Legacy</span></div>
          </div>
        </section>

        <section className="pylee-section" aria-labelledby="pylee-title">
          <div className="pylee-inner">
            <div className="pylee-left">
              <p className="section-kicker pylee-kicker">A Tribute to Our Founder</p>
              <h2 id="pylee-title">Padmabhushan<br />Prof. M. V. Pylee</h2>
              <div className="pylee-portrait-wrap">
                <img src="/assets/mv-pylee.png" alt="Prof. M. V. Pylee, Founder Director of SMS CUSAT" className="pylee-portrait" />
              </div>
              <blockquote className="pylee-quote">
                &ldquo;The visionary Founder Director of the School of Management Studies — Father of management education in Kerala and a mentor who shaped generations of leaders. His contributions extended far beyond the classroom, influencing academia, industry, and institutional development.&rdquo;
              </blockquote>
            </div>
            <div className="pylee-right">
              <div className="pylee-cred">
                <div className="pylee-cred-icon">{Icons.award}</div>
                <div>
                  <strong>Padma Bhushan</strong>
                  <span>India&rsquo;s third highest civilian honour</span>
                </div>
              </div>
              <div className="pylee-cred">
                <div className="pylee-cred-icon">{Icons.school}</div>
                <div>
                  <strong>Founder Director, SMS CUSAT</strong>
                  <span>Established the School of Management Studies in 1964</span>
                </div>
              </div>
              <div className="pylee-cred">
                <div className="pylee-cred-icon">{Icons.book}</div>
                <div>
                  <strong>Father of Management Education</strong>
                  <span>In Kerala — six decades of shaping leaders</span>
                </div>
              </div>
              <div className="pylee-dedication">
                Renaming this auditorium in his honour is not just a gesture — it is a declaration of where we come from and who we aspire to be.
              </div>
            </div>
          </div>
        </section>

        <div className="tagline-band">
          <div className="tagline-inner">
            <span className="tagline-label">Reimagining a CUSAT Landmark</span>
            <p>The SMS Auditorium has witnessed every beginning, celebration, and farewell since 1964. Today, we restore it together — for the generations ahead.</p>
          </div>
        </div>

        <section className="intro-band" aria-label="Campaign highlights">
          <div className="intro-stat">
            <span className="stat-number">#1</span>
            <h3>Non-IIM Business School in Kerala</h3>
            <p>Top 100 in India · NIRF 2025 · QS-ranked CUSAT ecosystem</p>
          </div>
          <div className="intro-stat">
            <span className="stat-number">60+</span>
            <h3>Years of Shared Legacy</h3>
            <p>A space remembered across every SMS generation since 1964</p>
          </div>
          <div className="intro-stat">
            <span className="stat-number">8,000+</span>
            <h3>Students in CUSAT Ecosystem</h3>
            <p>A vibrant, growing campus community this space will serve</p>
          </div>
          <div className="intro-stat">
            <span className="stat-number">338</span>
            <h3>Proposed Seats</h3>
            <p>A modern academic and cultural hall for future cohorts</p>
          </div>
        </section>

        <section className="section matters-section" aria-labelledby="matters-title">
          <p className="section-kicker">Why this project matters</p>
          <h2 id="matters-title">A hall, a tribute, and a platform for what comes next.</h2>
          <div className="matter-grid">
            <article className="matter-card">
              <div className="matter-num">01</div>
              <h3>Restore what built us</h3>
              <p>The auditorium shaped inductions, Talent Time, debates, farewells, and the stories every SMS batch carries forward.</p>
            </article>
            <article className="matter-card">
              <div className="matter-num">02</div>
              <h3>Honour who built SMS</h3>
              <p>Naming the renovated facility for Padma Bhushan Prof. M. V. Pylee creates a lasting tribute to the founder and pioneer of management education in Kerala.</p>
            </article>
            <article className="matter-card">
              <div className="matter-num">03</div>
              <h3>Enable what comes next</h3>
              <p>The renewed auditorium will support conferences, executive education, workshops, student development, and cultural life at CUSAT.</p>
            </article>
          </div>
        </section>

        <section className="transformation-section" aria-labelledby="transformation-title">
          <div className="transformation-inner">
            <div className="transformation-header">
              <p className="section-kicker">Before &amp; After</p>
              <h2 id="transformation-title">See what your support will make possible.</h2>
            </div>
            <div className="transformation-figure-wrap">
              <figure className="transformation-figure">
                <img src="/assets/auditorium-transformation.png" alt="Before and after comparison of the SMS auditorium renovation" />
                <div className="transform-label transform-label-before">
                  <span>Before</span>
                  <p>Current state</p>
                </div>
                <div className="transform-label transform-label-after">
                  <span>After</span>
                  <p>Proposed renovation</p>
                </div>
                <div className="transform-divider" aria-hidden="true"></div>
              </figure>
              <figcaption className="transformation-caption">
                Left: The SMS Auditorium as it stands today — worn seating, bare walls, ageing infrastructure. &nbsp;·&nbsp; Right: The proposed Prof. M. V. Pylee Auditorium — modern seating, warm lighting, a dignified stage.
              </figcaption>
            </div>
          </div>
        </section>

        <section className="split-section legacy-section" aria-labelledby="legacy-title">
          <div className="split-text">
            <p className="section-kicker">Legacy and future</p>
            <h2 id="legacy-title">More than a hall: a shared memory becoming a future-ready academic space.</h2>
            <p>The SMS auditorium has been a silent witness to thousands of beginnings, performances, ideas, celebrations, and farewells. Today, it no longer reflects the stature or aspirations of SMS. This renovation restores a beloved space while preparing it for new programmes, leadership events, and student experiences.</p>
            <ul className="legacy-list">
              <li>Academic conferences &amp; seminars</li>
              <li>Executive education &amp; part-time programmes</li>
              <li>Workshops, MDPs &amp; training programmes</li>
              <li>Student development &amp; cultural activities</li>
            </ul>
          </div>
          <figure>
            <img src="/assets/auditorium-render-wide.jpg" alt="Proposed renovated auditorium interior" />
            <figcaption>Proposed auditorium interior concept</figcaption>
          </figure>
        </section>

        <section className="section scope-section" id="scope" aria-labelledby="scope-title">
          <div className="scope-header">
            <div>
              <p className="section-kicker">Use of funds</p>
              <h2 id="scope-title">A comprehensive ₹90.86L renovation.</h2>
            </div>
            <div className="scope-total-badge">
              <span>Total Estimate</span>
              <strong>₹90.86 Lakhs</strong>
            </div>
          </div>

          <div className="scope-categories">
            {scopeCategories.map(([title, desc, key]) => (
              <div className="scope-cat" key={key}>
                <div className="scope-cat-icon">{Icons[key]}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>

          <details className="scope-details">
            <summary>
              <span>View complete cost breakdown</span>
              <span className="details-chevron">{Icons.chevron}</span>
            </summary>
            <div className="scope-detail-body">
              <div className="scope-layout">
                <figure>
                  <img src="/assets/auditorium-layout.jpg" alt="Proposed layout plan for the CUSAT auditorium renovation" />
                  <figcaption>Proposed layout plan</figcaption>
                </figure>
                <div className="scope-list">
                  {scopeItems.map(([title, description, amount]) => (
                    <article className="scope-item" key={title}>
                      <div className="scope-item-text">
                        <h3>{title}</h3>
                        <p>{description}</p>
                      </div>
                      <strong className="scope-item-amount">{amount}</strong>
                    </article>
                  ))}
                  <article className="scope-item scope-total-row">
                    <strong>Project Total</strong>
                    <strong>₹90.86L</strong>
                  </article>
                </div>
              </div>
            </div>
          </details>
        </section>

        <section className="section tiers-section" id="tiers" aria-labelledby="tiers-title">
          <p className="section-kicker">Contribution tiers</p>
          <h2 id="tiers-title">Every name will be remembered.</h2>
          <p className="tiers-intro">Structured recognition for every scale of support — from individuals to institutions.</p>
          <div className="tier-grid">
            {contributionTiers.map(({ title, amount, recognition, tier }) => (
              <article className={`tier-card tier-${tier}`} key={tier}>
                <div className="tier-mark"></div>
                <h3>{title}</h3>
                <strong className="tier-amount">{amount}</strong>
                <p>{recognition}</p>
              </article>
            ))}
          </div>
          <p className="tier-note">Recognition may include donor plaques, named sections, seating rows, audio systems, air-conditioning, stage elements, and digital acknowledgements, subject to institutional policy.</p>
        </section>

        <section className="split-section participation-section" aria-labelledby="participation-title">
          <figure>
            <img src="/assets/auditorium-render-side.jpg" alt="Proposed auditorium side view with stage, seating and lectern" />
            <figcaption>Concept view of the renewed academic space</figcaption>
          </figure>
          <div className="split-text">
            <p className="section-kicker">Ways to participate</p>
            <h2 id="participation-title">Designed for alumni first, with room for every supporter.</h2>
            <div className="path-list">
              {participationPaths.map(([title, description]) => (
                <article className="path-item" key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section transparency-section" id="transparency" aria-labelledby="transparency-title">
          <p className="section-kicker">Transparency and governance</p>
          <h2 id="transparency-title">Trust is part of the campaign architecture.</h2>
          <div className="transparency-grid">
            {transparencyItems.map(([title, description], i) => (
              <article className="transparency-card" key={title}>
                <div className="transparency-num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <p className="section-kicker">Get in touch</p>
          <h2 id="contact-title">Reach the campaign team directly.</h2>
          <div className="contact-grid">
            <div className="contact-people">
              <article className="contact-card">
                <div className="contact-avatar">BA</div>
                <div className="contact-info">
                  <strong>Mr. Baiju Ambadan</strong>
                  <p>President, SMS Alumni Association</p>
                  <a href="tel:+919447755222">+91 94477 55222</a>
                </div>
              </article>
              <article className="contact-card">
                <div className="contact-avatar">ME</div>
                <div className="contact-info">
                  <strong>Prof. (Dr.) Manoj Edward</strong>
                  <p>Treasurer, SMS Alumni Association</p>
                  <a href="tel:+919846280535">+91 98462 80535</a>
                  <a href="mailto:manojedw@gmail.com">manojedw@gmail.com</a>
                </div>
              </article>
            </div>
            <div className="bank-card">
              <div className="bank-card-header">
                {Icons.bank}
                <strong>Bank Transfer Details</strong>
              </div>
              <dl className="bank-dl">
                <div className="bank-row"><dt>Account Name</dt><dd>SMS Infrastructure Development</dd></div>
                <div className="bank-row"><dt>Bank</dt><dd>State Bank of India</dd></div>
                <div className="bank-row"><dt>Branch</dt><dd>Cochin University Campus Branch</dd></div>
                <div className="bank-row"><dt>Account Number</dt><dd className="bank-mono">44972355745</dd></div>
                <div className="bank-row"><dt>IFSC Code</dt><dd className="bank-mono">SBIN0070235</dd></div>
              </dl>
              <p className="bank-note">Please share your name and batch year after transferring so we can acknowledge your contribution.</p>
            </div>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="final-cta-title">
          <img src="/assets/campus-auditorium.jpg" alt="SMS CUSAT campus — home of the Prof. M. V. Pylee Auditorium" className="final-cta-bg" />
          <div className="final-cta-overlay"></div>
          <div className="final-cta-inner">
            <img src="/assets/smscusat.png" alt="School of Management Studies, CUSAT" className="cta-institution-logo" />
            <p className="section-kicker">Let us come together</p>
            <h2 id="final-cta-title">Let us rebuild a space that has been part of all our journeys.</h2>
            <p>Your commitment helps honour Prof. M. V. Pylee, restore a space that shaped generations, and create an auditorium that will inspire the students who follow.</p>
            <div className="hero-actions">
              <CtaButton label="Make a Commitment" url={COMMITMENT_FORM_URL} className="primary" />
              <CtaButton label="Complete Donation" url={DONATION_FORM_URL} className="secondary" />
            </div>
            {!COMMITMENT_FORM_URL && !DONATION_FORM_URL && (
              <p className="form-note">Form links will be added when ready. Contact the campaign team in the meantime.</p>
            )}
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <img src="/assets/sms-logo.png" alt="SMS CUSAT" className="footer-sms-logo" />
              <div>
                <strong>Prof. M. V. Pylee Auditorium</strong>
                <p>School of Management Studies<br />Cochin University of Science and Technology</p>
              </div>
            </div>
            <nav className="footer-nav" aria-label="Footer navigation">
              <a href="#scope">Scope of Work</a>
              <a href="#tiers">Contribution Tiers</a>
              <a href="#transparency">Transparency</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
          <div className="footer-bottom">
            <p>Funds are managed by the SMS Alumni Association. All contributions are subject to institutional governance and independent audit.</p>
            <p className="footer-tagline">Reimagining a CUSAT Landmark · Since 1964</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
