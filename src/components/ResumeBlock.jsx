export default function ResumeBlock({ block }) {
  switch (block.type) {
    case 'header':
      return (
        <header>
          <h1 className="resume-name">{block.data.name}</h1>
          <p className="resume-title">{block.data.title}</p>
          <div className="resume-divider" aria-hidden="true" />
          <p className="resume-contact">{block.data.contact}</p>
        </header>
      )

    case 'section-title':
      return <p className="resume-section-title">{block.data.text}</p>

    case 'summary':
      return <p className="resume-summary">{block.data.text}</p>

    case 'skill':
      return (
        <ul className="resume-list">
          <li>
            <span className="resume-bold">{block.data.category}:</span> {block.data.items}
          </li>
        </ul>
      )

    case 'job-header': {
      const { job } = block.data
      return (
        <div className="resume-entry">
          <p className="resume-job-company">
            <span>{job.company} </span>
            <span className="resume-body">– </span>
            <span className="resume-job-location">{job.location}</span>
          </p>
          <p className="resume-job-role">{job.role}</p>
          <p
            className={
              job.datesMuted ? 'resume-job-dates resume-job-dates-muted' : 'resume-job-dates'
            }
          >
            {job.dates}
          </p>
        </div>
      )
    }

    case 'job-bullet':
      return (
        <ul className="resume-list">
          <li className="resume-body">{block.data.text}</li>
        </ul>
      )

    case 'job-tech':
      return (
        <p className="resume-body resume-entry">
          <span className="resume-tech-label">Technologies:</span> {block.data.text}
        </p>
      )

    case 'education': {
      const { edu } = block.data
      return (
        <article className="resume-entry">
          <p className="resume-job-company">
            <span>{edu.institution} </span>
            <span className="resume-body">- </span>
            <span className="resume-edu-location">{edu.location}</span>
          </p>
          <p className="resume-body">
            <span className="resume-bold">{edu.degree}</span>: {edu.field}
          </p>
          <p className="resume-edu-dates">{edu.dates}</p>
        </article>
      )
    }

    default:
      return null
  }
}
