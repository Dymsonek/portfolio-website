import { useState } from 'react'
import Layout from './components/Layout.jsx'
import Section from './components/Section.jsx'
import Sidebar from './components/Sidebar.jsx'
import ProjectItem from './components/ProjectItem.jsx'
import { content, projects } from './config/content.js'

export default function App() {
  const [lang, setLang] = useState('en')
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0)
  const t = content[lang]

  return (
    <div className="app-root">
      <Layout
        sidebar={
          <Sidebar
            t={t}
            lang={lang}
            setLang={setLang}
            selectedProjectIndex={selectedProjectIndex}
            setSelectedProjectIndex={setSelectedProjectIndex}
          />
        }
      >
        <Section title={t.projectsTitle} animationClass="animate-fade-in-up-slow">
          <div className="flex items-center justify-between mb-2">
            <div className="overflow-x-auto md:overflow-hidden [-webkit-overflow-scrolling:touch] w-full">
              <div role="tablist" aria-label={t.projectsTitle} className="tabs-bar">
                {projects.map((p, idx) => {
                  const active = idx === selectedProjectIndex
                  return (
                    <button
                      key={p.title}
                      role="tab"
                      aria-selected={active}
                      aria-controls={`panel-${idx}`}
                      id={`tab-${idx}`}
                      type="button"
                      onClick={() => setSelectedProjectIndex(idx)}
                      className={`tab ${active ? 'tab-active' : ''}`}
                    >
                      {p.title}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="hidden md:block ml-4 flex-shrink-0">
              <div
                role="group"
                aria-label={lang === 'pl' ? 'Zmień język' : 'Change language'}
                className="lang-switch"
              >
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

          {(() => {
            const project = projects[selectedProjectIndex] || projects[0]
            return (
              <div
                className="h-[320px] md:h-[340px] overflow-hidden p-3 md:p-4"
                role="tabpanel"
                id={`panel-${selectedProjectIndex}`}
                aria-labelledby={`tab-${selectedProjectIndex}`}
              >
                <div className="animate-fade-in-up" style={{ animationDelay: `0.15s` }}>
                  <ProjectItem project={project} lang={lang} withImage={true} />
                </div>
              </div>
            )
          })()}
        </Section>

        {/* FOOTER */}
        <footer className={`mt-auto footer-text pt-3 md:pt-4 pb-10 md:pb-1 safe-area-bottom`}>
          © {new Date().getFullYear()} Tomasz Dmowski
        </footer>
      </Layout>
    </div>
  )
}
