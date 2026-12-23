import { useTheme } from '../context/ThemeContext'

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  return (
    <header className="site-header">
      <nav aria-label="Main">
        <a href="#systems">Systems</a>
        <a href="#stack">Stack</a>
        <a href="#experience">Experience</a>
        <a href="#certificates">Certificates</a>
      </nav>
      <button type="button" onClick={toggleTheme}>{theme === 'dark' ? 'Light' : 'Dark'}<span> mode</span></button>
    </header>
  )
}
