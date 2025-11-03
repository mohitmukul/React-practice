import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

export const Content=()=>{

    const {theme}=useContext(ThemeContext);
    

    return <main 
    className={` flex justify-center items-center p-6 h-screen ${theme?'bg-gray-300 text-black':'bg-gray-800 text-white'}`}>

        <p>This area is for the content.the current theme is <strong>{theme?"light":"Dark"}</strong> for the page</p>

    </main>
}

