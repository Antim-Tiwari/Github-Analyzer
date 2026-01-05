import { useState } from 'react'
import './App.css'
import Home from './pages/Home';

function App() {
  const token = import.meta.env.VITE_GITHUB_TOKEN;

  return (
    <>
      <Home/>
    </>
  )
}

export default App
