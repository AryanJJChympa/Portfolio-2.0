import React from 'react'
import Hero from './components/Hero'
import Introduction from './components/Introduction'
import Projects from './components/Projects'

const App = () => {
  return (
    <div className='bg-zinc-100'>
      <Hero/>
      <Introduction/>
      <Projects/>
    </div>
  )
}

export default App