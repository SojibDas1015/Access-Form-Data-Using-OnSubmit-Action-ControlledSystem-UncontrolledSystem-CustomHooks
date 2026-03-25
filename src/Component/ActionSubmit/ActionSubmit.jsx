import React from 'react';

const ActionSubmit = () => {
    const handleActionSubmit = (ActionSubmit) => {
        console.log(ActionSubmit.get('email'))
        console.log(ActionSubmit.get('password'))
    }
    return (
        <div>
            <p>Action Submit</p>
            <form action={handleActionSubmit}>
                <input type="email" name="email" id="" placeholder='Your Email'/>
                <br />
                <input type="password" name="password" id="" placeholder='Your Password'/>
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default ActionSubmit;