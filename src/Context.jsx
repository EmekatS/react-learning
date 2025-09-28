import { createContext, useContext, useEffect, useState } from "react";

const colorContext = createContext();

export const ColorProvider = ({children}) => {
    const [color, setColor] = useState(localStorage.getItem("color") || "#5c0c1d");

    useEffect(() => {
        localStorage.setItem("color", color);
    }, [color])

    return(
        <colorContext.Provider value={{ color, setColor }}>
            {children}
        </colorContext.Provider>
    )
}

export const useColor = () => useContext(colorContext);