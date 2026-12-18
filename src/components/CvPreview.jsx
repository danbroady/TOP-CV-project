import { useState } from 'react'
import '../styles/CvPreview.css'


function CvPreview({ cvData }) {

    return (
        <>
            <div className='previewSection' id='previewGeneral'>
                <h1 id='previewTitle'>{cvData.general[0].name}</h1>
                <span>
                    <p id='previewEmail'>{cvData.general[0].email}</p>
                    <p id='previewNumber'>{cvData.general[0].number}</p>
                    <p id='previewLocation'>{cvData.general[0].location}</p>
                </span>
            </div>

            <div className='previewSection' id='previewExperience'>
                <h3>PRACTICAL EXPERIENCE</h3>

                {cvData.experience.map(exp => {
                    return (
                        <div className='previewExperience' id={exp.id}>
                            <span>
                                <h4 className='previewTitle'>{exp.title}</h4>
                                <h6 className='previewDate'>{exp.date}</h6>
                            </span>
                            <p className='previewSubTitle'>{exp.company}</p>
                            <p className='previewDesc'>{exp.desc}</p>
                        </div>
                    );
                })}
            </div>

            <div className='previewSection' id='previewEducation'>
                <h3>EDUCATION</h3>

                {cvData.education.map(edu => {
                    return (
                        <div className='previewExperience' id={edu.id}>
                            <span>
                                <h4 className='previewTitle'>{edu.title}</h4>
                                <h6 className='previewDate'>{edu.date}</h6>
                            </span>
                            <p className='previewSubTitle'>{edu.school}</p>
                            <p className='previewDesc'>{edu.desc}</p>
                        </div>
                    );
                })}
            </div>
        </>
    )
};

export default CvPreview;