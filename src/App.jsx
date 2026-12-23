import { useState } from 'react'
import ThemeProvider from './context/ThemeContext'
import Header from './components/Header'
import Intro from './components/Intro'
import Systems from './components/Systems'
import StackTable from './components/StackTable'
import Background from './components/Background'

export default function App() {
  const [query, setQuery] = useState('')

  const goToSystems = () => document.getElementById('systems').scrollIntoView()
  const filterBy = (tech) => { setQuery(tech); goToSystems() }

  return (
    <ThemeProvider>
      <a className="skip-link" href="#systems">Skip to systems</a>
      <Header />
      <main>
        <Intro />
        <Systems query={query} setQuery={setQuery} />
        <StackTable onPick={filterBy} />
        <Background />
      </main>
    </ThemeProvider>
  )
}
