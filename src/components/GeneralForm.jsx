import { useState } from 'react'
import '../styles/GeneralForm.css'


function GeneralForm() {

    return (
        <>
            <div className='inputCard' id='generalCard'>
                <header>
                    <span className='inputTitle'>1. General Information</span>
                    <button className='btnSubmit'>Submit</button>
                </header>
                <form>
                    <div className='inputWrapper generalInputs'>
                        <label htmlFor='inputName'>Full Name</label>
                        <input id='inputName' name='inputName' type='text' placeholder='Joe Bloggs'></input>
                    </div>

                    <div className='inputWrapper generalInputs'>
                        <label htmlFor='inputEmail'>Email Address</label>
                        <input id='inputEmail' name='inputEmail' type='email' placeholder='joe.bloggs@email.com'></input>
                    </div>

                    <div className='inputWrapper generalInputs'>
                        <label htmlFor='inputPhone'>Phone Number</label>
                        <input id='inputPhone' name='inputPhone' type='tel' placeholder='+44 0123 456789'></input>
                    </div>

                    <div className='inputWrapper generalInputs'>
                        <label htmlFor='inputLocation'>Location</label>
                        <input id='inputLocation' name='inputLocation' type='text' placeholder='London, UK'></input>
                    </div>
                </form>
            </div>
        </>
    )
};

export default GeneralForm;