import { useState } from "react";
import '../styles/InputForm.css'


function EducationForm({ isFirst, educationData, onSubmit, onRemove }) {
    const [formData, setFormData] = useState(educationData);
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };

    return (
        <div className='inputCard' id='educationCard'>
            <header>
                <span className='inputTitle'>{isFirst ? `2. Education & Qualifications` : `Education & Qualifications`}</span>
                <div>
                    <button className='btnSubmit' type='button'
                        onClick={()=>onSubmit('education', formData)}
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
                        defaultValue={educationData.title}
                    ></input>
                </div>

                <div className='inputWrapper generalInputs'>
                    <label htmlFor='school'>Institution Name</label>
                    <input id='inputSchool' name='school' type='text' placeholder='University of Antartica'
                        onChange={handleChange}
                        defaultValue={educationData.school}
                    ></input>
                </div>

                <div className='inputWrapper generalInputs'>
                    <label htmlFor='date'>Date From - Until</label>
                    <input id='inputDate' name='date' type='text' placeholder='2026 - Present'
                        onChange={handleChange}
                        defaultValue={educationData.date}
                    ></input>
                </div>

                <div className='inputWrapper generalInputs'>
                    <label htmlFor='desc'>Further Details</label>
                    <textarea id='inputDescription' name='desc' placeholder='Researched making the perfect coffee...'
                        rows={2}
                        onChange={handleChange}
                        defaultValue={educationData.desc}
                    ></textarea>
                </div>

            </form>
        </div>
    )
};

export default EducationForm;