import { isEasingArray } from 'framer-motion'
import React, { useEffect, useState } from 'react'

const UseLocalStorage = (key, initialvalue) => {

    const [Value, SetValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key)
            return item ? JSON.parse(item) : initialvalue
        } catch (error) {
            console.log(error)
            return initialvalue;
        }
    })

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(Value))
        } catch (error) {
            console.log(error)
        }
    }, [key, Value])


    return [Value, SetValue]
}

export default UseLocalStorage