import React, { useState } from 'react';

const ControlledForm = () => {
    const [password, setPassword] = useState('')
    const [error, setError] = useState('');
    const handleOnSubmit = (event) => {
        event.preventDefault()
    }
    const handleOnChange = (e) => {
        console.log(e.target.value)
        setPassword(e.target.value);
        if(password.length < 6){
            setError('password must be 6 digit or longer');
        }
        else{
            setError('')
        }
    }
    return (
        <div>
            <p>Controlled Form</p>
            <form onSubmit={handleOnSubmit}>
            <input type="email" name="email" id="" placeholder='Your Email'/>
            <br />
            <input type="password" name="password" id="" onChange={handleOnChange} placeholder='Your Password' defaultValue={password}/>
            <br />
            <input type="submit" value="Submit" />
            </form>
            <p>{error}</p>
        </div>
    );
};

export default ControlledForm;