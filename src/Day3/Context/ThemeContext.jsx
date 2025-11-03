import { createContext, useState } from "react"

export const ThemeContext=createContext()
export const ThemeProvider=({children})=>{

    const [theme,setTheme]=useState(false)

    const ToggleTheme=()=>{
        
        setTheme(c=>!c)
    }

   return <ThemeContext value={{theme,ToggleTheme}}>
        {children}
        </ThemeContext>

}