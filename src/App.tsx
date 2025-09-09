import { useState } from 'react'
import './App.css'
import ToggleSwitch from './components/ToggleSwitch'
import ExtensionCard, { type ExtensionCardType } from './components/ExtensionCard'

function App() {

  let Hello: ExtensionCardType = {icon: "😍", title: 'Hello', description: 'Lorem ipsum2'}

  let CardList : ExtensionCardType[] = [
    {icon: "😁", title: 'AppleTree', description: 'Lorem ipsum4'},
    {icon: "😂", title: 'World', description: 'Lorem ipsum3'}
  ]

  return (
    <div className='cardHolder'>
      <ExtensionCard icon='🤯' title='DevLens' description='Lorem ipsum'/>
      <ExtensionCard {...Hello}/>
      
      { CardList.map((e, idx) => <ExtensionCard key={idx} {...e} />)}

    </div>
  )
}

export default App
