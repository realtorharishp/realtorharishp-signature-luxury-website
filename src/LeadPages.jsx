import React from 'react'

const KEY = 'f4aedf9e-e6a7-4792-aa46-6783dd738aa8'

const contact = [
  ['name', 'Your name', 'text', true, 'name'],
  ['phone', 'Phone number', 'tel', true, 'tel'],
  ['email', 'Email address', 'email', false, 'email']
]

const pages = {
  '/open-house': {
    title: 'Open House Sign-In',
    subject: 'Open House Visitor',
    eyebrow: 'Welcome',
    heading: 'Open house sign-in',
    intro: 'Thanks for stopping by. Sign in and Harish will send you the details for this home.',
    button: 'Sign in',
    done: 'You are signed in. Enjoy the home, and ask Harish anything.',
    fields: [
      ['home', 'Which home are you visiting?', ['2351 Glen Heather Lane, Prosper', '725 Bird Creek Drive, Little Elm', 'Another home']],
      ['looking_to', 'What are you looking to do?', ['Buy', 'Lease', 'Sell my home', 'Just looking']],
      ['timeline', 'When would you like to move?', ['Within 30 days', '1 to 3 months', '3 to 6 months', 'Not sure yet']],
      ['working_with_agent', 'Are you working with an agent?', ['No', 'Yes']]
    ]
  },
  '/rentals': {
    title: 'Homes for Lease in McKinney, Prosper and Van Alstyne',
    subject: 'Rental Request',
    eyebrow: 'Homes for lease',
    heading: 'Find your next rental',
    intro: 'Tell Harish what you need and he will reply with homes that fit, including ones not shown here.',
    button: 'Send my request',
    done: 'Your request is on its way. Harish will call or text you soon.',
    fields: [
      ['bedrooms', 'Bedrooms needed', ['1 or 2', '3', '4', '5 or more']],
      ['budget', 'Monthly budget', ['Up to $2,200', '$2,200 to $3,000', '$3,000 to $4,000', 'Over $4,000']],
      ['move_in', 'Move-in time', ['As soon as possible', 'Within 30 days', '1 to 3 months', 'Not sure yet']],
      ['housing_voucher', 'Do you have a housing voucher?', ['No', 'Yes', 'Prefer to discuss by phone']]
    ],
    note: 'Preferred city, pets, or voucher size (optional)'
  },
  '/home-value': {
    title: 'What Is Your North Texas Home Worth?',
    subject: 'Home Value Request',
    eyebrow: 'For homeowners',
    heading: 'What is your home worth?',
    intro: 'Send your address and Harish will prepare a price estimate based on recent sales near you. There is no cost and no obligation. The estimate is not an appraisal.',
    button: 'Request my estimate',
    done: 'Your request is on its way. Harish will follow up with your estimate.',
    first: [['property_address', 'Property address', 'text', true, 'street-address']],
    fields: [
      ['condition', 'Condition of the home', ['Recently updated', 'Well kept', 'Needs some work']],
      ['timeline', 'When might you sell?', ['Within 3 months', '3 to 6 months', '6 to 12 months', 'Just curious']]
    ],
    note: 'Updates or anything else Harish should know (optional)'
  },
  '/moving-to-dfw': {
    title: 'Moving to Dallas-Fort Worth',
    subject: 'Relocation Request',
    eyebrow: 'Relocating to North Texas',
    heading: 'Moving to Dallas-Fort Worth?',
    intro: 'Tell Harish where you will be working, your budget and your timing. He will suggest cities and homes that fit, whether you plan to buy or lease first.',
    button: 'Plan my move',
    done: 'Your request is on its way. Harish will call, text or email you soon.',
    first: [['moving_from', 'Moving from (city and state)', 'text', true, 'off']],
    fields: [
      ['plan', 'Do you plan to buy or lease?', ['Buy', 'Lease first, then buy', 'Lease', 'Not sure yet']],
      ['budget', 'Budget', ['Lease up to $3,000 a month', 'Lease over $3,000 a month', 'Buy up to $400,000', 'Buy $400,000 to $600,000', 'Buy $600,000 to $900,000', 'Buy over $900,000', 'Not sure yet']],
      ['move_date', 'When are you moving?', ['Within 30 days', '1 to 3 months', '3 to 6 months', 'More than 6 months']],
      ['home_to_sell', 'Do you have a home to sell first?', ['No', 'Yes, in Texas', 'Yes, in another state']]
    ],
    note: 'Work location, bedrooms, or anything else that matters (optional)',
    links: [['Prosper', '/cities/prosper'], ['Frisco', '/cities/frisco'], ['McKinney', '/cities/mckinney'], ['Plano', '/cities/plano']]
  }
}

export const leadPageFor = (path) => pages[path.replace(/\/$/, '')]

export default function LeadPage({ page, Header, Footer, rentals }) {
  const [state, setState] = React.useState('idle')

  React.useEffect(() => {
    document.title = `${page.title} | Harish Patel`
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.intro)
  }, [page])

  const homeParam = new URLSearchParams(window.location.search).get('home')
  const preset = (name, options) => (name === 'home' && homeParam && options.find((o) => o.toLowerCase().includes(homeParam.toLowerCase()))) || ''

  const submit = async (e) => {
    e.preventDefault()
    if (state === 'sending') return
    setState('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(e.target) })
      const data = await res.json()
      setState(res.ok && data.success ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  const input = ([name, label, type, required, auto]) => (
    <label key={name}>{label}{!required && ' (optional)'}<input name={name} type={type} required={required} autoComplete={auto} /></label>
  )

  return (
    <div>
      <Header />
      <main className="leadPage">
        <p className="eyebrow dark">{page.eyebrow}</p>
        <h1>{page.heading}</h1>
        {state === 'done' ? (
          <div className="leadDone" role="status">
            <p>{page.done}</p>
            <a className="btnGold" href="/#listings">See current listings</a>
          </div>
        ) : (
          <>
            <p className="leadIntro">{page.intro}</p>
            <form className="leadForm" onSubmit={submit}>
              <input type="hidden" name="access_key" value={KEY} />
              <input type="hidden" name="subject" value={`${page.subject} - realtorharish.com`} />
              <input type="checkbox" name="botcheck" tabIndex="-1" aria-hidden="true" style={{ display: 'none' }} />
              {(page.first || []).map(input)}
              {contact.map(input)}
              {page.fields.map(([name, label, options]) => (
                <label key={name}>{label}
                  <select name={name} required defaultValue={preset(name, options)}>
                    <option value="" disabled>Choose one</option>
                    {options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>
              ))}
              {page.note && <label className="full">{page.note}<textarea name="notes" rows="3" /></label>}
              <p className="leadConsent full">By sending this form, you agree that Harish Patel may call, text or email you about your request. Message and data rates may apply.</p>
              {state === 'error' && <p className="leadError full" role="alert">That did not go through. Please try again, or call or text 972-552-0158.</p>}
              <button className="full" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : page.button}</button>
            </form>
          </>
        )}
        {page.links && (
          <section className="leadLinks">
            <h2>Look around North Texas</h2>
            <p>{page.links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}<a href="/rentals">Homes for lease</a><a href="/#listings">All listings</a></p>
          </section>
        )}
        {rentals && (
          <section className="leadRentals">
            <h2>Available now and soon</h2>
            <div className="activityGrid">
              {rentals.map((r) => (
                <a className="activityCard" key={r.address} href={r.link}>
                  <img src={r.image} alt={r.address} loading="lazy" />
                  <div className="activityBody"><h4>{r.address}</h4><p>{r.city}</p><strong>{r.price}</strong>{r.vouchers && <p className="voucherTag">Housing vouchers welcome</p>}</div>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
