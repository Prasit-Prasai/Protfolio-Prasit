import photo from './assets/profile.jpg';
import cv from './assets/cv.pdf';

const stats = [
  { value: 'NPR 10 cr+', label: 'in property deals closed as a broker' },
  { value: '1st', label: 'hourly hotel booking platform in Nepal, which I co-founded' },
];

const work = [
  {
    years: '2026 – now',
    role: 'Division Head',
    org: 'Cashonwheel',
    text: 'I lead the team bringing two new services to market: roadside assistance and a virtual rent-your-car platform. Alongside that, I build AI agents that take repetitive work off our business clients’ plates.',
  },
  {
    years: '2025 – now',
    role: 'Co-founder',
    org: 'Hourlyt Nepal',
    text: 'Nepal’s first hourly hotel booking platform. Most hotels didn’t want to hear about hourly stays at first. I kept going back, listened to what worried them, and by launch more than 20 luxury hotels had signed on.',
  },
  {
    years: '2026',
    role: 'Intern, Foreign Exchange Department',
    org: 'Nepal Rastra Bank',
    text: 'Two months inside Nepal’s central bank, seeing how the country manages foreign exchange.',
  },
  {
    years: '2020 – 2022',
    role: 'Freelance property broker',
    org: 'Self-employed, Jhapa',
    text: 'Straight after school I started brokering property on commission. Over two years I closed deals worth more than NPR 10 crore, and learned how much trust matters in a big decision.',
  },
];

const learning = [
  {
    name: 'Aspire Leaders Program',
    org: 'Aspire Institute',
    date: 'Completed Dec 2026',
    text: '40 hours on leadership, critical thinking and communication, alongside young leaders from around the world.',
  },
  {
    name: 'Google Prompting Essentials',
    org: 'Google, on Coursera',
    date: 'Completed Oct 2026',
    text: 'Four courses on getting real work done with AI, from everyday tasks to data analysis.',
    link: 'https://coursera.org/verify/specialization/HJZJDNDVOOZ1',
  },
  {
    name: 'AMD Developer Program',
    org: 'AMD',
    date: 'In progress',
  },
];

function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">Prasit Prasai</a>
        <nav>
          <a href="#work">Work</a>
          <a href="#learning">Learning</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <div className="band" id="top">
        <section className="hero">
          <div className="hero-text">
            <h1>Founder, division head and business student in Kathmandu.</h1>
            <p className="lead">
              I co-founded Nepal’s first hourly hotel booking platform and now run a division at
              Cashonwheel in Kathmandu. I’m finishing my Bachelor of Information Management at
              Tribhuvan University, and I want to grow into a leader of a global, customer-first
              business.
            </p>
            <div className="actions">
              <a className="btn primary" href={cv} download="Prasit-Prasai-CV.pdf">Download my CV</a>
              <a className="btn" href="mailto:prasaiprasit@gmail.com">Email me</a>
            </div>
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <figure className="hero-photo">
            <img src={photo} alt="Prasit Prasai" />
          </figure>
        </section>

      </div>

      <main>
        <section id="work" className="block">
          <h2>What I’ve been doing</h2>
          <ol className="timeline">
            {work.map((w) => (
              <li key={w.org}>
                <span className="years">{w.years}</span>
                <div>
                  <h3>{w.role}</h3>
                  <p className="org">{w.org}</p>
                  <p>{w.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="learning" className="block">
          <h2>What I’m learning</h2>
          <ol className="timeline">
            {learning.map((l) => (
              <li key={l.name}>
                <span className="years">{l.date}</span>
                <div>
                  <h3>{l.name}</h3>
                  <p className="org">{l.org}</p>
                  {l.text && <p>{l.text}</p>}
                  {l.link && (
                    <a className="more" href={l.link} target="_blank" rel="noreferrer">See certificate</a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="block outside">
          <h2>Outside work</h2>
          <p>
            I play chess, which keeps me patient and makes me think a few moves ahead. I also love
            to sing. I’m drawn to marketing, research and anything where people build something
            together.
          </p>
        </section>
      </main>

      <footer id="contact" className="contact">
        <h2>Contact</h2>
        <p>The quickest way to reach me is email.</p>
        <div className="links">
          <a href="mailto:prasaiprasit@gmail.com">prasaiprasit@gmail.com</a>
          <a href="https://www.linkedin.com/in/prasaiprasit/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/Prasit-Prasai" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </footer>
    </>
  );
}

export default App;
