import { profile } from '../data/resume.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <p className="footer__sig">
          designed &amp; built by{' '}
          <a href={profile.github} target="_blank" rel="noreferrer">
            @{profile.githubHandle}
          </a>{' '}
          — React · Tailwind · Vite
        </p>
      </div>
    </footer>
  )
}
