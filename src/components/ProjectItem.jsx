export default function ProjectItem({ project, lang = 'en', withImage = true }) {
  const desc = lang === 'en' ? project.description : project.descriptionPl

  return (
    <article className="space-y-2">
      <h3 className="project-title">{project.title}</h3>

      <p className="project-desc">{desc}</p>

      {project.tech && <p className="project-tech">Tech: {project.tech}</p>}

      {withImage && (
        <div className="mt-2 md:mt-1 max-h-[40svh] md:max-h-[220px]">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={`${project.title} screenshot`}
              className="project-image animate-fade-in-up object-cover"
              loading="lazy"
            />
          ) : (
            <div
              aria-hidden="true"
              className="project-image"
              style={{
                background:
                  'repeating-linear-gradient(135deg, #1a1824, #1a1824 8px, #151321 8px, #151321 16px)',
              }}
            />
          )}
        </div>
      )}

      <div className="project-links">
        {project.liveUrl && (
          <a href={project.liveUrl} className="project-link">
            Live →
          </a>
        )}
        {project.codeUrl && (
          <a href={project.codeUrl} className="project-link">
            Code →
          </a>
        )}
      </div>
    </article>
  )
}
