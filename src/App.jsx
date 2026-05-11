import React, { useState } from 'react'
import AddNotes from './components/AddNotes'
import GetNotes from './components/GetNotes'
import './App.css'

function App( ){
  const [refresh , setRefresh] = useState(false)

  const handleAddNote = () => {
    setRefresh(prev => !prev)
  }

  return (
    <div className='app-wrapper' >
      <header className='app-header'>
      <h1>My Offline Notes App</h1>
   </header>

      <AddNotes onNoteAdded={handleAddNote} />
      <GetNotes refresh={refresh} />
    </div>
  )
}
export default App