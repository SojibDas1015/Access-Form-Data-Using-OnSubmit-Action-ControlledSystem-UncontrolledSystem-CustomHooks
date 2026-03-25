import React, { useState } from 'react';

const useInputField = (defaultValue) => {
    const [inputValue, setInputValue] = useState(defaultValue)
    const handleOnChange = (event) => {
        setInputValue(event.target.value);
    }
    return [inputValue, handleOnChange];
};

export default useInputField;