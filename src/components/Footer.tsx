import { Link } from 'react-router'
import { profile, resumeUrl, socials } from '../data/profile'
import { footerFrag } from '../gl/shaders'
import { Shader } from '../gl/Shader'
import { Logo } from './Logo'
import { PlusButton } from './PlusButton'
import { WordGame } from './WordGame'

const snippets = [
  `def hello(self):
    print("I build things that replace manual work")`,
  `class Eric:
    def find_the_slow_step(self):
        self.watch_how_people_work()
        self.ask_what_goes_wrong()

    def fix_it(self):
        self.automate()
        self.test()
        self.write_it_down()`,
  `while process.is_manual():
    eric.measure()
    eric.automate()
    eric.validate()
    log.success("✓ Hours saved")`,
]

export function Footer() {
  return (
    <>
      <section className="word-section" aria-labelledby="word-title" data-cursor="guess(word);">
        <h2 id="word-title" className="display text-center">Guess the <span>five-letter word</span></h2>
        <p className="mx-auto mt-5 max-w-md text-center text-muted">
          You have six tries. A green tile is in the right spot. An amber outline means the letter belongs somewhere else.
        </p>
        <WordGame />
      </section>
      <footer className="footer" id="contact" data-tone="light" data-cursor="eric.connect();">
        <Shader frag={footerFrag} density={0.5} className="absolute inset-0" />
        <Logo className="footer-logo" />
        {snippets.map((code) => <pre key={code} aria-hidden="true" className="footer-code">{code}</pre>)}
        <div className="footer-main">
          <h2 className="raster">Let’s get<br />connected</h2>
          <p>I’m open to full-time roles and collaborations.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PlusButton href={`mailto:${profile.email}`}>Email me</PlusButton>
            <PlusButton href={resumeUrl}>Read my resume</PlusButton>
          </div>
        </div>
        <div className="footer-links">
          <ul>{socials.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/#experience">Experience</Link></li>
            <li><a href={resumeUrl}>Resume</a></li>
          </ul>
        </div>
      </footer>
    </>
  )
}
