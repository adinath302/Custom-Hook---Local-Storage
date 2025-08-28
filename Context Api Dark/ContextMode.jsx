import { Children, createContext, useState } from "react";
import UseLocalStorage from "../Custom Hook/useLocalStorage";

export const DarkModeContext = createContext();

export const DarkModeProvider = ({ children }) => {

    const [DarkMode, setDarkMode] = UseLocalStorage("DarkMode", false); // this is an custom hook used to store the data/value in localstorage in the pare of key and value

    const HandleDarkMode = () => {
        setDarkMode(!DarkMode);
    }

    return (
        <DarkModeContext.Provider value={{ DarkMode, setDarkMode, HandleDarkMode }}>
            {children}
        </DarkModeContext.Provider>
    )
}