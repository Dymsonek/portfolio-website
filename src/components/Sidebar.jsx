import { links, projects } from '../config/content.js'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

export default function Sidebar({
  t,
  lang,
  setLang,
  selectedProjectIndex,
  setSelectedProjectIndex,
}) {
  const langGroupAria = lang === 'pl' ? 'Zmień język' : 'Change language'

  return (
    <>
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h1 className="name">Tomasz Dmowski</h1>
          <div className="md:hidden ml-2 shrink-0">
            <div role="group" aria-label={langGroupAria} className="lang-switch">
              <button
                onClick={() => setLang('pl')}
                aria-pressed={lang === 'pl'}
                className={`lang-btn ${lang === 'pl' ? 'lang-btn-active-pl' : 'lang-btn-inactive'}`}
              >
                PL
              </button>
              <button
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`lang-btn ${lang === 'en' ? 'lang-btn-active-en' : 'lang-btn-inactive'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
        <p className="role">{t.role}</p>
        {links.companyUrl && links.companyName ? (
          <p className="company-line">
            at{' '}
            <a
              href={links.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="company-link"
            >
              @{links.companyName}
            </a>
          </p>
        ) : (
          t.experience &&
          t.experience[0] && <p className="company-line">at @{t.experience[0].company}</p>
        )}
      </div>

      <div className="hidden">
        <div className={`mb-1 ${'text-[#c8b28a]'} uppercase tracking-[0.2em]`}>
          {t.projectsTitle}
        </div>
        <ul className="space-y-0.5">
          {projects.map((p, idx) => {
            const active = idx === selectedProjectIndex
            return (
              <li key={p.title}>
                <button
                  type="button"
                  onClick={() => setSelectedProjectIndex(idx)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-left pl-3 pr-2 py-1 rounded cursor-pointer transition-colors transition-transform duration-200 ease-out hover:scale-105 focus:scale-105 focus:outline-none border-l-2 ${
                    active
                      ? 'text-[#f5c16c] border-[#f5c16c]'
                      : 'text-[#c3e4dd] hover:text-[#f5c16c] border-transparent focus:border-[#f5c16c]'
                  }`}
                >
                  · {p.title}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <nav aria-label={lang === 'pl' ? 'Nawigacja główna' : 'Primary navigation'}>
        <div className="flex items-center gap-4">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="icon-link focus:outline-none focus:ring-2 focus:ring-offset-2"
          >
            <FaGithub />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="icon-link focus:outline-none focus:ring-2 focus:ring-offset-2"
          >
            <FaLinkedin />
          </a>
          <a
            href={`mailto:${links.email}`}
            aria-label="Email"
            className="icon-link focus:outline-none focus:ring-2 focus:ring-offset-2"
          >
            <MdEmail />
          </a>
        </div>
      </nav>

      <div className="pt-3 md:pt-4 about-sep">
        <h2 className="section-title mb-2">{t.aboutTitle}</h2>
        <p className="project-desc">{t.aboutText}</p>
      </div>

    </>
  )
}
