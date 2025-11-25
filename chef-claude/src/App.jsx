import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Main from './components/Main'
import FavoriteColor from './components/FavoriteColor'
import StateCounter from './components/StateCounter'
import GoingOut from './components/GoingOut'  
import ManifestBuilder from './components/ManifestBuilder'
import MyFavoriteThings from './components/MyFavoriteThings'
import RenderMermaid from './components/MermaidChart'

// Import the system context diagram as text
import systemContext from './data/system-context.md?raw'
import c4Container from './data/c4-container.md?raw'
import c4Component from './data/c4-component.md?raw'



function App() {
  const [count, setCount] = useState(0)


  return (
    <>
      <Header />
      <Main />
      
      <ManifestBuilder />


  
      <RenderMermaid 
        mermaidCode={systemContext}
        mermaidConfig={{ startOnLoad: true }}
      />   

      <RenderMermaid 
        mermaidCode={c4Container}
        mermaidConfig={{ startOnLoad: true }}
      />

      <RenderMermaid 
        mermaidCode={c4Component}
        mermaidConfig={{ startOnLoad: true }}
      />


    </>
  )
}

export default App
