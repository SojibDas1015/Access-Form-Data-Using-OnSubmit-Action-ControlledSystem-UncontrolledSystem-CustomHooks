import React from 'react';
import useInputField from '../../Hooks/useInputField';

const HookForm = () => {
    const [name, handleOnChangeName] = useInputField('')
    const [email, handleOnChangeEmail] = useInputField('')
    const handleOnSubmit = (event) =>{
        event.preventDefault()
        console.log(name, email)
    }
    return (
        <div>
            <p>Custom Hook Form</p>
            <form onSubmit={handleOnSubmit}>
                <input value={name} type="text" name="" onChange={handleOnChangeName} id="" placeholder='Your Name'/>
                <br />
                <input value={email} type="email" name="" onChange={handleOnChangeEmail} id="" placeholder='Your Email'/>
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default HookForm;