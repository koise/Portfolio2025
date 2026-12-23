import { useTheme } from '../context/ThemeContext'
import { SunIcon, MoonIcon } from './Icons'

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  return (
    <header className="site-header">
      <a className="site-header__name" href="#top">Bart Edades</a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a className="wide-only" href="#certificates">Certificates</a>
        <a href="#contact">Contact</a>
      </nav>
      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
    </header>
  )
}
