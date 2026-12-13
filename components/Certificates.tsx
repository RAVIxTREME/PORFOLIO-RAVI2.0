import { content } from '@/lib/content'

/**
 * Certificates grid. Data lives in lib/content.ts (`certificates`).
 * Renders nothing when the list is empty.
 */
export function Certificates() {
  if (content.certificates.length === 0) return null

  return (
    <ul className="certs">
      {content.certificates.map((c) => (
        <li key={`${c.title}-${c.issuer}`} className="reveal cert-card">
          {c.date && <span className="cert-date">{c.date}</span>}
          <h3 className="cert-title">{c.title}</h3>
          <p className="cert-issuer">{c.issuer}</p>
          {c.url && (
            <a className="cert-link" href={c.url} target="_blank" rel="noopener noreferrer">
              View certificate →
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}
