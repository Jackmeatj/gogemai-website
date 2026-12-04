import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bot, BrainCircuit, Check,
  ChevronDown, CircleDot, Clock3, Command, Gauge, Globe2, Layers3,
  Mail, Menu, MessageCircle, MousePointer2, Network, Play, Send,
  Sparkles, Target, Workflow, X, Zap
} from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Target,
    title: 'AI lead generation',
    text: 'Build focused prospect lists, identify buying signals and route promising leads to your sales pipeline.',
    tags: ['Prospect research', 'Lead enrichment', 'Lead scoring'],
    tone: 'lavender',
  },
  {
    number: '02',
    icon: MessageCircle,
    title: 'AI sales & customer engagement',
    text: 'Respond faster, qualify enquiries and keep conversations moving with helpful AI-assisted experiences.',
    tags: ['Website assistants', 'Enquiry qualification', 'Follow-ups'],
    tone: 'blue',
  },
  {
    number: '03',
    icon: Layers3,
    title: 'Content & social media systems',
    text: 'Plan, create and coordinate on-brand content with repeatable workflows and human approval built in.',
    tags: ['Content calendars', 'Creative workflows', 'Publishing support'],
    tone: 'peach',
  },
  {
    number: '04',
    icon: Send,
    title: 'Email & campaign automation',
    text: 'Create timely customer journeys that nurture interest, re-engage audiences and support retention.',
    tags: ['Email journeys', 'Segmentation', 'Campaign reporting'],
    tone: 'mint',
  },
  {
    number: '05',
    icon: Gauge,
    title: 'SEO & website optimization',
    text: 'Find opportunities to improve search visibility, content quality and the experience visitors have on your site.',
    tags: ['SEO audits', 'Keyword insights', 'Conversion reviews'],
    tone: 'blue',
  },
  {
    number: '06',
    icon: Workflow,
    title: 'Sales & workflow automation',
    text: 'Connect the tools your team already uses and reduce repetitive hand-offs, updates and admin.',
    tags: ['CRM workflows', 'Integrations', 'Dashboards'],
    tone: 'lavender',
  },
]

const steps = [
  ['01', 'Capture', 'A visitor enquires through your website, campaign or social channel.'],
  ['02', 'Understand', 'AI helps classify intent, summarize context and prioritize the next action.'],
  ['03', 'Connect', 'The right details flow into your CRM and notify the right person.'],
  ['04', 'Follow through', 'A thoughtful follow-up is triggered, with people in control when it matters.'],
]

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="GOGEM AI home">
      <span className="brand-symbol"><Sparkles size={18} strokeWidth={2.4} /></span>
      <span className="brand-name">GOGEM<span>AI</span></span>
    </a>
  )
}

function WorkflowVisual() {
  return (
    <div className="workflow-visual">
      <div className="visual-topline">
        <span className="live-dot" /> LIVE WORKFLOW PREVIEW
        <span className="visual-top-right">SALES ENGINE <ArrowUpRight size={13} /></span>
      </div>
      <div className="flow-canvas">
        <div className="flow-node node-source">
          <div className="node-icon source-icon"><Globe2 size={18} /></div>
          <div><b>New website lead</b><small>Form submitted</small></div>
          <span className="node-check"><Check size={12} /></span>
        </div>
        <div className="flow-connector"><span /></div>
        <div className="flow-node node-ai">
          <div className="node-icon ai-icon"><BrainCircuit size={19} /></div>
          <div><b>AI lead assistant</b><small>Qualifies & summarizes</small></div>
          <span className="ai-chip">AI</span>
        </div>
        <div className="flow-connector"><span /></div>
        <div className="flow-branches">
          <div className="flow-node mini-node">
            <div className="node-icon crm-icon"><Layers3 size={16} /></div>
            <div><b>CRM updated</b><small>Lead saved</small></div>
          </div>
          <div className="flow-node mini-node">
            <div className="node-icon mail-icon"><Mail size={16} /></div>
            <div><b>Follow-up sent</b><small>Personalized email</small></div>
          </div>
        </div>
      </div>
      <div className="visual-footer">
        <span><span className="tiny-green" /> All steps completed</span>
        <span>Example workflow · Illustrative</span>
      </div>
    </div>
  )
}

function SectionHeading({ eyebrow, title, text, centered = false }) {
  return (
    <div className={`section-heading ${centered ? 'centered' : ''}`}>
      <div className="eyebrow"><span />{eyebrow}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', need: 'Lead generation & sales automation', message: '' })
  const [sent, setSent] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nInterested in: ${form.need}\n\nMessage:\n${form.message}`
    )
    window.location.href = `mailto:hello@gogemai.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div id="top">
      <div className="announcement">
        <span className="announcement-spark"><Sparkles size={13} /></span>
        Practical AI systems for ambitious businesses
        <a href="#services">Explore what we do <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <div className="container nav-wrap">
          <Logo />
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#solutions" onClick={closeMenu}>Solutions</a>
            <a href="#process" onClick={closeMenu}>How it works</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a className="mobile-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
          </nav>
          <a className="button button-dark nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-pad">
          <div className="container hero-grid">
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
              <div className="eyebrow"><span /> AI-POWERED MARKETING & AUTOMATION</div>
              <h1>Make growth feel <span className="headline-gradient">effortless.</span></h1>
              <p className="hero-lede">We build smarter marketing and sales systems that help your business find opportunities, move faster and spend less time on repetitive work.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">Build your growth system <ArrowUpRight size={16} /></a>
                <a className="text-link" href="#solutions"><span className="play-icon"><Play size={12} fill="currentColor" /></span> See how it works</a>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars"><span>G</span><span>A</span><span>+</span></div>
                <div><b>Built around your business</b><small>Thoughtful automation. Human oversight.</small></div>
              </div>
            </motion.div>
            <motion.div className="hero-art" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .75, delay: .12 }}>
              <div className="art-glow" />
              <WorkflowVisual />
              <div className="floating-card floating-card-one"><span className="float-icon purple"><Zap size={16} /></span><div><b>Less busywork</b><small>More time for growth</small></div></div>
              <div className="floating-card floating-card-two"><span className="float-icon green"><CircleDot size={16} /></span><div><b>Connected systems</b><small>From click to customer</small></div></div>
            </motion.div>
          </div>
          <div className="container hero-bottom">
            <span>DESIGNED FOR TEAMS THAT WANT TO</span>
            <div><span><Target size={15}/> Find better leads</span><span><MessageCircle size={15}/> Respond faster</span><span><Workflow size={15}/> Work smarter</span></div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="container">
            <SectionHeading eyebrow="WHAT WE DO" title={<>Marketing expertise.<br /><span className="muted-title">Intelligent execution.</span></>} text="A focused set of services that connect your marketing activity to real business workflows." />
            <div className="services-grid">
              {services.map((service, i) => {
                const Icon = service.icon
                return (
                  <motion.article className="service-card" key={service.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .06, duration: .45 }}>
                    <div className="service-card-top"><span className={`service-icon ${service.tone}`}><Icon size={21} /></span><span className="service-number">{service.number}</span></div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <div className="tag-list">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    <a href="#contact" className="card-link">Discuss this service <ArrowUpRight size={15} /></a>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="solutions-section section-pad" id="solutions">
          <div className="container solutions-grid">
            <div className="solutions-copy">
              <div className="eyebrow"><span /> FROM MANUAL TO MOMENTUM</div>
              <h2>Let your tools work <span className="headline-gradient">together.</span></h2>
              <p>Imagine every new enquiry being captured, understood and routed without someone copying details between apps. That's the kind of practical automation we help design.</p>
              <ul className="check-list">
                <li><Check size={16} /> Capture enquiries from the channels you use</li>
                <li><Check size={16} /> Use AI to organize and summarize information</li>
                <li><Check size={16} /> Connect your CRM, inbox and team workflows</li>
                <li><Check size={16} /> Keep people involved in important decisions</li>
              </ul>
              <a className="button button-dark" href="#contact">Explore an automation <ArrowUpRight size={15} /></a>
            </div>
            <div className="solution-visual-wrap">
              <div className="solution-orbit orbit-one" />
              <div className="solution-orbit orbit-two" />
              <div className="solution-center"><BrainCircuit size={32} /><b>AI</b><small>coordination layer</small></div>
              <div className="orbit-node orbit-top"><Globe2 size={18}/><span>Website</span></div>
              <div className="orbit-node orbit-right"><Mail size={18}/><span>Email</span></div>
              <div className="orbit-node orbit-bottom"><Layers3 size={18}/><span>CRM</span></div>
              <div className="orbit-node orbit-left"><MessageCircle size={18}/><span>Chat</span></div>
              <div className="orbit-caption">ONE CONNECTED CUSTOMER JOURNEY</div>
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="process">
          <div className="container">
            <SectionHeading eyebrow="HOW IT WORKS" title={<>Small steps. <span className="muted-title">Smarter systems.</span></>} text="We start with the business problem, then shape a workflow around your team, tools and customers." centered />
            <div className="process-grid">
              {steps.map(([num, title, text], i) => (
                <div className="process-step" key={num}>
                  <div className="step-top"><span>{num}</span>{i < 3 && <div className="step-line" />}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <div className="process-note"><Sparkles size={16} /> Automation should make the experience better for customers and easier for your team.</div>
          </div>
        </section>

        <section className="industries-section section-pad" id="about">
          <div className="container industries-grid">
            <div>
              <div className="eyebrow"><span /> BUILT FOR REAL-WORLD WORK</div>
              <h2>Useful AI. <span className="muted-title">Not AI for its own sake.</span></h2>
              <p className="industry-intro">The best automation is focused, measurable and designed around the way people already work.</p>
            </div>
            <div className="industry-list">
              <div><span className="industry-icon"><Globe2 size={18}/></span><div><b>Real estate & property</b><small>Enquiry routing, lead follow-up and viewing coordination.</small></div><ArrowUpRight size={17}/></div>
              <div><span className="industry-icon"><Command size={18}/></span><div><b>Professional services</b><small>Lead intake, appointment workflows and client communication.</small></div><ArrowUpRight size={17}/></div>
              <div><span className="industry-icon"><Layers3 size={18}/></span><div><b>E-commerce & retail</b><small>Customer engagement, campaign workflows and insights.</small></div><ArrowUpRight size={17}/></div>
              <div><span className="industry-icon"><Zap size={18}/></span><div><b>Growing small businesses</b><small>Connected tools and less repetitive administration.</small></div><ArrowUpRight size={17}/></div>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-panel">
            <div className="contact-copy">
              <div className="eyebrow eyebrow-light"><span /> LET'S MAKE WORK FLOW</div>
              <h2>Ready to make your next move <span>smarter?</span></h2>
              <p>Tell us where your team spends too much time or where opportunities are slipping through. We'll start with the problem, not a pile of tools.</p>
              <div className="contact-points"><span><Check size={15}/> A practical first conversation</span><span><Check size={15}/> Ideas tailored to your workflow</span></div>
              <div className="contact-email"><Mail size={16}/> hello@gogemai.com</div>
            </div>
            <form className="contact-form" onSubmit={submit}>
              <div className="form-heading"><b>Tell us a little about your business</b><small>Fields marked * are required.</small></div>
              <div className="form-row">
                <label>Your name *<input name="name" value={form.name} onChange={update} placeholder="Jane Smith" required /></label>
                <label>Work email *<input name="email" type="email" value={form.email} onChange={update} placeholder="jane@company.com" required /></label>
              </div>
              <label>Company<input name="company" value={form.company} onChange={update} placeholder="Your company" /></label>
              <label>What would you like help with?
                <select name="need" value={form.need} onChange={update}>
                  <option>Lead generation & sales automation</option>
                  <option>AI customer support</option>
                  <option>Content & social media</option>
                  <option>Email & campaign automation</option>
                  <option>SEO & website optimization</option>
                  <option>Workflow integration</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label>What's the biggest opportunity or challenge?<textarea name="message" value={form.message} onChange={update} placeholder="Tell us what you'd like to improve..." rows="3" /></label>
              <button className="button button-primary form-submit" type="submit">Send enquiry <ArrowUpRight size={16}/></button>
              {sent && <small className="form-feedback">Your email app should open with your enquiry. If it doesn't, write to hello@gogemai.com.</small>}
              <small className="form-privacy">This demo form uses your email app to prepare a message. No information is stored on this website.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand"><Logo/><p>Smarter marketing and connected workflows for businesses ready to grow.</p></div>
          <div className="footer-links"><b>Explore</b><a href="#services">Services</a><a href="#solutions">Solutions</a><a href="#process">How it works</a></div>
          <div className="footer-links"><b>Get in touch</b><a href="mailto:hello@gogemai.com">hello@gogemai.com</a><a href="#contact">Start a conversation</a></div>
          <a className="back-top" href="#top">Back to top <ArrowUpRight size={15}/></a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} GOGEM AI. All rights reserved.</span><span>Brand identity and service details are provisional.</span></div>
      </footer>
    </div>
  )
}

export default App
