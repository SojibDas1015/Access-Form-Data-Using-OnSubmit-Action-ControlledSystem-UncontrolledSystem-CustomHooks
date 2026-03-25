import React, { useRef } from 'react';

const UnControlledFromUseRef = () => {
    const emailRef = useRef('');
    const passwordRef = useRef('');
    const handleUnControlled = (e) => {
        e.preventDefault();
        console.log(emailRef.current.value)
        console.log(passwordRef.current.value)
    }
    return (
        <div>
            <p>Un Controlled useRef</p>
            <form onSubmit={handleUnControlled}>
                <input ref={emailRef} type="email" name="" id="" />
                <br />
                <input ref={passwordRef} type="password" name="" id="" />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default UnControlledFromUseRef;