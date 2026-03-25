import React from 'react';

const OnSubmit = () => {

    const handleOnSubmit = (e) => {
        e.preventDefault()
        console.log(e.target.name.value)
    }
    return (
        <div>
            <p>On Submit</p>
            <form onSubmit={handleOnSubmit}>
                <input type="text" name="name" id="" placeholder='Your Name'/>
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default OnSubmit;