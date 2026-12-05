# Lauren Jude portfolio: design notes

The single source of truth for how this site looks and speaks. Read it before changing anything visual.

## Audience and job
Two readers. Business owners who might hire Lauren for a project, and companies hiring an automation engineer (remote anywhere, on-site or hybrid in Nigeria). Every section must help one of them decide. Client bookings go to Lauren's personal Calendly (calendly.com/laurenjude9/intro-call).

## The four colours (never add more)
Light (default): background #F5F1E8, accent #7A5617 (dark gold, shared with Automation Prime Africa), bad news #B3261E, ink #1B1A17.
Dark: background #12110E, accent #D9AE55, bad news #FF7B72, ink #EEE9DE.
Everything else is a neutral mixed from ink and background. Bad news colour is only for errors and form failures.

## Two fonts
Newsreader (display and body, always upright, never italic). IBM Plex Mono for small uppercase labels, buttons and metadata.

## Metaphor
Grid paper: the site is Lauren's drawing board. Work is shown as small workflow diagrams (nodes joined by lines), because the systems are the work. The hero scene is a Lagos skyline with a workflow wired across the rooftops. Node, the little mascot, sits on the portrait frame; its eyes follow the cursor and it talks when tapped.

## Motion
Entrances only, staggered about 80ms apart, back ease cubic-bezier(.36,-0.35,.3,1). Numbers count up once. The skyline workflow draws itself once. Everything becomes simple fades under prefers-reduced-motion. No idle animation except Node's occasional blink.

## Copy rules
Lead with the client's pain, then the system, then the result. Short sentences, no hype words, no italics. Real numbers only.
