import { useState } from "react";
import '../styles/InputForm.css'


function ExperienceForm({ isFirst, experienceData, onSubmit, onRemove }) {
    const [formData, setFormData] = useState(experienceData);
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };

    return (
        <div className='inputCard' id='experienceCard'>
            <header>
                <span className='inputTitle'>{isFirst ? `3. Practical Experience` : `Practical Experience`}</span>
                <div>
                    <button className='btnSubmit' type='button'
                        onClick={()=>onSubmit('experience', formData)}
                    >Submit</button>
                    {!isFirst && (
                        <button className='btnRemove' type='button'
                            onClick={onRemove}>
                            <svg
                                className="crossSVG"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                aria-hidden="true"
                                >
                                <line x1="6.34" y1="6.34" x2="17.66" y2="17.66" />
                                <line x1="17.66" y1="6.34" x2="6.34" y2="17.66" />
                            </svg>
                        </button>
                    )}
                </div>
            </header>
            <form>
                <div className='inputWrapper generalInputs'>
                    <label htmlFor='title'>Position Title</label>
                    <input id='inputTitle' name='title' type='text' placeholder='Junior Coffee Maker'
                        onChange={handleChange}
                        defaultValue={experienceData.title}
                    ></input>
                </div>

                <div className='inputWrapper generalInputs'>
                    <label htmlFor='company'>Company Name</label>
                    <input id='inputCompany' name='company' type='text' placeholder='ABC Ltd'
                        onChange={handleChange}
                        defaultValue={experienceData.company}
                    ></input>
                </div>

                <div className='inputWrapper generalInputs'>
                    <label htmlFor='date'>Date From - Until</label>
                    <input id='inputDate' name='date' type='text' placeholder='2026 - Present'
                        onChange={handleChange}
                        defaultValue={experienceData.date}
                    ></input>
                </div>

                <div className='inputWrapper generalInputs'>
                    <label htmlFor='desc'>Responsibilities</label>
                    <textarea id='inputDescription' name='desc' placeholder='Led teams to deliver...'
                        rows={4}
                        onChange={handleChange}
                        defaultValue={experienceData.desc}
                    ></textarea>
                </div>
            </form>
        </div>
    )
};

export default ExperienceForm;