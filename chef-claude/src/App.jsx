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

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Main />
      <ManifestBuilder /> 

      <FavoriteColor />
      <StateCounter />
      <GoingOut />
      <MyFavoriteThings />
    </>
  )
}

export default App
