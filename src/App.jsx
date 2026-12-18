import { useEffect, useRef, useState } from "react";
import CvPreview from './components/CvPreview.jsx'
import GeneralForm from './components/GeneralForm.jsx'
import EducationForm from './components/EducationForm.jsx'
import ExperienceForm from './components/ExperienceForm.jsx'

import './App.css'

const A4_WIDTH = 794; //px
const STORAGE_KEY = 'cv_builder_data_v1';

export const SAMPLE_DATA = {
  general: [{
    id: 0, name: "Joe Bloggs", email: "joe.bloggs@example.com", number: "+44 0123 456789", location: "London, UK",
  }],
  experience: [
    {
      id: crypto.randomUUID(),
      title: "Job Title",
      company: "Company Name",
      date: "2023 - Present",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae dolorem quod praesentium minima, delectus cum adipisci eos labore culpa similique, nobis voluptatem impedit accusantium tempore odio repudiandae animi consequuntur aliquam.",
    },
    {
      id: crypto.randomUUID(),
      title: "Job Title",
      company: "Company Name",
      date: "2020 - 2023",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae dolorem quod praesentium minima, delectus cum adipisci eos labore culpa similique.",
    },
  ],
  education: [
    {
      id: crypto.randomUUID(),
      title: "Degree Title",
      school: "University Name",
      date: "2017 - 2020",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae dolorem quod praesentium minima, delectus cum adipisci eos labore culpa similique."
    },
  ],
};


function createEmptyData() {
  return {
    general: [{
    id: 0, name: "", email: "", number: "", location: "",
    }],
    experience: [
      createEmptyExp(),
    ],
    education: [
      createEmptyEdu(),
    ],
  };
}

function createEmptyEdu() {
  return {
    id: crypto.randomUUID(),
    title: "",
    school: "",
    date: "",
    desc: "",
  };
}
function createEmptyExp() {
  return {
    id: crypto.randomUUID(),
    title: "",
    company: "",
    date: "",
    desc: "",
  };
}


// 'Add section' elem
function AddSection({ section, onAdd}) {
  return (
    <button type="button" className='addSection'
      onClick={onAdd}>
      <svg className='plusSVG'
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        aria-hidden="true"
        >
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
      <p>{` Add ${section}`}</p>
    </button>
  );
}



function App() {
  // CV data state
  const [cvData, setCvData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : SAMPLE_DATA;
    } catch {
      return SAMPLE_DATA;
    };
  });
  const [dataVersion, setDataVersion] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData));
    } catch {
    };
  }, [cvData]);

  // Reset sample data handler
  const handleReset = () => {
    setCvData(SAMPLE_DATA);
    setDataVersion((prev) => prev+1);
  };

  // Clear CV handler
  const handleClear = () => {
    setCvData(createEmptyData());
    setDataVersion((prev) => prev+1);
  };


  // Form submit handler
  const handleSubmit = (section, updatedItem) => {
    setCvData((prev) => ({
      ...prev,
      [section]: prev[section].map(item =>
        item.id === updatedItem.id ? updatedItem : item
      ),
    }));
  };


  // Add section handler
  const handleAddSection = (section) => {
    const template = section === 'education' ? createEmptyEdu() : createEmptyExp();
    const newItem = {...template, id:crypto.randomUUID()};
    setCvData((prev) => ({
      ...prev,
      [section]: [...prev[section], newItem],
    }));
  };

  // Remove section handler
  const handleRemoveSection = (section, id) => {
    setCvData((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id),
    }));
  }



  // PDF scaling logic
  const containerRef = useRef(null);
  const sheetRef = useRef(null);

  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState(undefined);
  
  useEffect(() => {
    const containerEl = containerRef.current;
    const sheetEl = sheetRef.current;
    if (!containerEl || !sheetEl) return;

    const updateScale = () => {
      const horizontalPadding = 32;
      const availableWidth = Math.max(0, containerEl.clientWidth - horizontalPadding);

      const nextScale = Math.min(1, availableWidth / A4_WIDTH);
      setScale(nextScale);

      const naturalHeight = sheetEl.offsetHeight;
      setScaledHeight(naturalHeight * nextScale);
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(containerEl);
    observer.observe(sheetEl);

    return () => observer.disconnect();
  }, []);



  return (
    <>
      <nav>
        <h2>CV Builder</h2>
        <div>
          <button id='btnDownload' type="button" onClick={() => window.print()}>Download PDF</button>
          <button id='btnReset' type="button" onClick={handleReset}>Reset Sample Data</button>
          <button id='btnClear' type="button" onClick={handleClear}>Clear Fields</button>
        </div>
      </nav>

      <div className='mainWrapper'>
        <aside className='inputContainer'>
          <GeneralForm key={`general-${dataVersion}`} generalData={cvData.general[0]} onSubmit={handleSubmit} />

          {cvData.education.map((edu, index) => (
            <EducationForm
            key={`${edu.id}-${dataVersion}`}
            isFirst={index === 0}
            educationData={edu}
            onSubmit={handleSubmit}
            onRemove={() => handleRemoveSection('education', edu.id)} />
          ))}

          <AddSection section='Education' onAdd={() => handleAddSection('education')} />

          {cvData.experience.map((exp, index) => (
            <ExperienceForm
            key={`${exp.id}-${dataVersion}`}
            isFirst={index === 0}
            experienceData={exp}
            onSubmit={handleSubmit}
            onRemove={() => handleRemoveSection('experience', exp.id)} />
          ))}

          <AddSection section='Experience' onAdd={() => handleAddSection('experience')} />

        </aside>

        <main className='previewContainer' ref={containerRef}>
          <div
          className='pdfScaleWrapper'
          style={{
              width: `${A4_WIDTH * scale}px`,
              height: scaledHeight ? `${scaledHeight}px` : "auto",
            }}
          >
            <div
              id='pdfContainer'
              ref={sheetRef}
              style={{
                transform: `scale(${scale})`,
              }}
            >
              <CvPreview cvData={cvData} />
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default App
