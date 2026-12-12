import { useState } from 'react'
// import CvPreview from './components/CvPreview.jsx'
import GeneralForm from './components/GeneralForm.jsx'
// import EducationForm from './components/EducationForm.jsx'
// import ExperienceForm from './components/ExperienceForm.jsx'

import './App.css'

function App() {



  return (
    <>
      <nav>
        <h2>CV Builder</h2>
        <div>
          <button id='btnReset'>Reset Sample Data</button>
          <button id='btnClear'>Clear Fields</button>
        </div>
      </nav>

      <div className='mainWrapper'>
        <aside className='inputContainer'>
          <GeneralForm />
        </aside>

        <main className='previewContainer'>
          <div id='pdfContainer'></div>
        </main>
      </div>
    </>
  )
}

export default App
