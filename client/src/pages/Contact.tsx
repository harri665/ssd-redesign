import { Link } from 'react-router-dom'
import { usePage } from '../usePage.ts'
import { CALENDAR, CONTACT, EMAIL, FAQ, HOME, JOIN, MAINTENANCE, MAP, MEETUP, SLACK, SOCIAL } from '../links.ts'

export default function Contact() {
  const h1Ref = usePage(
    'Contact | Solid State Depot',
    'Email Solid State Depot, find the makerspace on Arapahoe Avenue in Boulder, visit at the Thursday open house or join the community on Slack.',
  )

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link to={HOME}>Home</Link></li>
              <li><Link to={CONTACT} aria-current="page">Contact</Link></li>
            </ol>
          </nav>
          <h1 ref={h1Ref} tabIndex={-1}>Contact Solid State Depot</h1>
          <p>
            We are run by volunteers, so email is the best way to reach us. You might find your answer faster in our{' '}
            <Link to={FAQ}>Frequently Asked Questions</Link>.
          </p>
        </div>
      </div>

      <section className="section" aria-labelledby="ways">
        <div className="wrap">
          <h2 id="ways">Ways to reach us</h2>
          <ul className="contact-cards">
            <li>
              <h3>Email</h3>
              <p>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
              <p>Ask about membership, classes, donations or anything else. A volunteer will write back.</p>
            </li>
            <li>
              <h3>Visit</h3>
              <address>
                5765 Arapahoe Ave Unit B
                <br />
                Boulder, CO 80303
              </address>
              <p>
                <a href={MAP}>Get directions in Google Maps</a>
              </p>
              <p>
                The easiest time to stop by is the open house, every Thursday from 5 to 6 pm.{' '}
                <a href={MEETUP}>RSVP for the open house on Meetup</a>.
              </p>
            </li>
            <li>
              <h3>Slack</h3>
              <p>
                Members and friends of SSD chat on Slack about projects, tools and events.{' '}
                <a href={SLACK}>How to join the SSD Slack</a>.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section alt" aria-labelledby="right-place">
        <div className="wrap">
          <h2 id="right-place">Find the right place for your question</h2>
          <ul className="link-list">
            <li>
              Want to join or see the price? Go to the <Link to={JOIN}>Join SSD page</Link>.
            </li>
            <li>
              Looking for a class or event? Check the <Link to={CALENDAR}>Calendar</Link>.
            </li>
            <li>
              Is a tool broken? Members can send a <a href={MAINTENANCE}>maintenance request</a>.
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="social">
        <div className="wrap">
          <h2 id="social">Follow us</h2>
          <ul className="link-list">
            {SOCIAL.map((s) => (
              <li key={s.icon}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
