import { useState } from "react";
import '../styles/InputForm.css'


function GeneralForm({ generalData, onSubmit }) {
    const [formData, setFormData] = useState(generalData);
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };

    return (
        <div className='inputCard' id='generalCard'>
            <header>
                <span className='inputTitle'>1. General Information</span>
                <div>
                    <button className='btnSubmit' type='button'
                        onClick={()=>onSubmit('general', formData)}
                    >Submit</button>
                </div>
            </header>
            <form>
                <div className='inputWrapper generalInputs'>
                    <label htmlFor='name'>Full Name</label>
                    <input id='inputName' name='name' type='text' placeholder='Joe Bloggs'
                        onChange={handleChange}
                        defaultValue={generalData.name}
                    ></input>
                </div>

                <div className='inputWrapper generalInputs'>
                    <label htmlFor='email'>Email Address</label>
                    <input id='inputEmail' name='email' type='email' placeholder='joe.bloggs@example.com'
                        onChange={handleChange}
                        defaultValue={generalData.email}
                    ></input>
                </div>

                <div className='inputWrapper generalInputs'>
                    <label htmlFor='number'>Phone Number</label>
                    <input id='inputNumber' name='number' type='tel' placeholder='+44 0123 456789'
                        onChange={handleChange}
                        defaultValue={generalData.number}
                    ></input>
                </div>

                <div className='inputWrapper generalInputs'>
                    <label htmlFor='location'>Location</label>
                    <input id='inputLocation' name='location' type='text' placeholder='London, UK'
                        onChange={handleChange}
                        defaultValue={generalData.location}
                    ></input>
                </div>
            </form>
        </div>
    )
};

export default GeneralForm;