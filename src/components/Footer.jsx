import { profile } from '../data/resume.js'

export default function Footer() {
  return (
    <footer className="wrap colophon">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  )
}
