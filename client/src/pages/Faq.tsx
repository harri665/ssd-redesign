import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { usePage } from '../usePage.ts'
import {
  CALENDAR,
  CONTACT,
  FACILITIES,
  FAQ,
  HOME,
  JOIN,
  MAINTENANCE,
  MAP,
  MEETUP,
  MEMBER_PORTAL,
  RESERVE,
  SHOPBOT,
} from '../links.ts'

interface Question {
  id: string
  q: string
  a: ReactNode
}

interface Topic {
  id: string
  title: string
  questions: Question[]
}

const TOPICS: Topic[] = [
  {
    id: 'visiting',
    title: 'Visiting',
    questions: [
      {
        id: 'when-visit',
        q: 'When can I visit?',
        a: (
          <>
            <p>
              Come to the open house any Thursday from 5 to 6 pm. Walk-ins are welcome and a member will give you a tour.
              If you can, please <a href={MEETUP}>RSVP for the open house on Meetup</a> so we know you are coming.
            </p>
            <p>
              The other regular events are on our <Link to={CALENDAR}>Calendar page</Link>.
            </p>
          </>
        ),
      },
      {
        id: 'where',
        q: 'Where is Solid State Depot?',
        a: (
          <p>
            We are at 5765 Arapahoe Ave Unit B, Boulder, CO 80303. <a href={MAP}>Get directions in Google Maps</a>.
          </p>
        ),
      },
      {
        id: 'access',
        q: 'Is the building wheelchair accessible?',
        a: (
          <>
            <p>Yes. Here is what to expect when you visit:</p>
            <ul>
              <li>
                <strong>Entrance:</strong> the main entrance has a ramp.
              </li>
              <li>
                <strong>Parking:</strong> accessible parking is near the roll-up door on the east side of the building.
              </li>
              <li>
                <strong>Inside:</strong> the main shop aisles are wide enough for a wheelchair. Some of the older
                workbenches are fixed at standing height.
              </li>
              <li>
                <strong>Restrooms:</strong> the ground floor restrooms are ADA compliant with a wide stall.
              </li>
            </ul>
            <p>
              If you have other questions, please <Link to={CONTACT}>contact us</Link> before your visit so we can talk
              through access and any accommodations you need. You can also mention it in the{' '}
              <Link to={JOIN + '#plan'}>Plan your first visit form</Link>.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: 'joining',
    title: 'Joining',
    questions: [
      {
        id: 'cost',
        q: 'How much does a membership cost?',
        a: (
          <p>
            A regular membership is $85 a month. Students, seniors and service members pay $50 a month, and a family of
            2 people in the same household pays $130 a month. The full table is on the{' '}
            <Link to={JOIN}>Join SSD page</Link>.
          </p>
        ),
      },
      {
        id: 'how-join',
        q: 'How do I join?',
        a: (
          <p>
            Fill out the membership application, come to a Thursday open house to sign the paperwork and get a safety
            briefing, and then pick up your key fob. The <Link to={JOIN}>Join SSD page</Link> walks through each step.
          </p>
        ),
      },
      {
        id: 'hours',
        q: 'When can members use the space?',
        a: <p>Members get keycard access 24 hours a day, 7 days a week.</p>,
      },
    ],
  },
  {
    id: 'shops',
    title: 'Shops and tools',
    questions: [
      {
        id: 'tools',
        q: 'What tools do you have?',
        a: (
          <>
            <p>We have these shops and work areas:</p>
            <ul>
              <li>A metal shop with a mill, lathe, CNC, drill press and saws</li>
              <li>A welding room with TIG and MIG welders, a plasma cutter and a kiln</li>
              <li>A wood shop with a table saw, miter saw, planer, jointer and a laser cutter</li>
              <li>A ShopBot CNC router in its own enclosure</li>
              <li>An electronics lab with soldering irons, a microscope and an oscilloscope</li>
              <li>A textiles area with a sewing machine and a serger</li>
              <li>A 3D printer bench with Creality and Snapmaker printers and a computer with CAD software</li>
            </ul>
            <p>
              Photos and the full list are on the <a href={FACILITIES}>Facilities page</a>.
            </p>
          </>
        ),
      },
      {
        id: 'training',
        q: 'Do I need training to use the tools?',
        a: (
          <p>
            Some tools need training first. You need training before you use the mills and the lathe, and you need to
            take the ShopBot class before you use the CNC router. Read the <a href={SHOPBOT}>ShopBot guide</a> or check
            the <Link to={CALENDAR}>Calendar</Link> for classes.
          </p>
        ),
      },
      {
        id: 'reserve',
        q: 'How do I reserve a tool?',
        a: (
          <p>
            Members can book equipment on the <a href={RESERVE}>Reserve page</a>.
          </p>
        ),
      },
      {
        id: 'broken',
        q: 'What do I do if something is broken?',
        a: (
          <p>
            Send a <a href={MAINTENANCE}>maintenance request</a> so a volunteer can fix it.
          </p>
        ),
      },
    ],
  },
  {
    id: 'account',
    title: 'Your membership',
    questions: [
      {
        id: 'cancel',
        q: 'How do I cancel my membership?',
        a: (
          <ol>
            <li>
              Log in to the <a href={MEMBER_PORTAL}>Wild Apricot membership portal</a>.
            </li>
            <li>Select your name in the top-right corner and choose View Profile.</li>
            <li>
              In the Membership Details section at the bottom, select Stop recurring payments. Your membership ends at
              the end of the period you already paid for.
            </li>
          </ol>
        ),
      },
    ],
  },
]

export default function Faq() {
  const h1Ref = usePage(
    'Frequently Asked Questions | Solid State Depot',
    'Answers about visiting Solid State Depot in Boulder, what a membership costs, which tools need training and how to manage your membership.',
  )

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link to={HOME}>Home</Link></li>
              <li><Link to={FAQ} aria-current="page">Frequently Asked Questions</Link></li>
            </ol>
          </nav>
          <h1 ref={h1Ref} tabIndex={-1}>Frequently Asked Questions</h1>
          <p>
            Answers to the questions people ask us most. If yours isn&apos;t here, <Link to={CONTACT}>contact us</Link>.
          </p>
        </div>
      </div>

      <section className="section" aria-labelledby="faq-topics">
        <div className="wrap">
          <h2 id="faq-topics" className="visually-hidden">Topics</h2>
          <nav className="toc" aria-label="On this page">
            <p className="toc-title">On this page</p>
            <ul>
              {TOPICS.map((topic) => (
                <li key={topic.id}>
                  <a href={`#${topic.id}`}>{topic.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {TOPICS.map((topic, i) => (
        <section className={i % 2 === 0 ? 'section alt' : 'section'} aria-labelledby={topic.id} key={topic.id}>
          <div className="wrap faq">
            {/* tabIndex={-1} allows "On this page" anchor links to move keyboard focus directly to each heading */}
            <h2 id={topic.id} tabIndex={-1}>{topic.title}</h2>
            {topic.questions.map((question) => (
              <div className="faq-item" key={question.id}>
                <h3 id={question.id}>{question.q}</h3>
                {question.a}
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
