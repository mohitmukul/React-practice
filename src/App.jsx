import { useState, useEffect } from "react";
import { Toggle } from "./Day1/Hooks/Dark-mode-toggle";
import { Counter } from "./Day1/Hooks/Counter";
import {PrevCounter} from "./Day2/Hooks/Previous-value";
import { TogglePassword } from "./Day2/Hooks/UseToggle.-hook";
import { SimpleForm } from "./Day1/Hooks/Simple-form";
import { ThemeProvider } from "./Day3/Context/ThemeContext";
import { Content } from "./Day3/Components/Content";
import { Navbar } from "./Day3/Components/Navbar";
import { UserProvider } from "./Day3/Context/User-Context";
import { LoginForm } from "./Day3/Components/loginForm";
import { Header } from "./Day3/Components/Header";
import { Dashboard } from "./Day3/Components/Dashboard";

function App() {
  //const [darkMode, setDarkMode] = useState(false);
  //const themeClass=darkMode ? 'bg-gray-900 text-white' : 'bg-gray-300 text-black'

  return (
    <ThemeProvider>

      <UserProvider>
      <div
        className={` min-h-screen  bg-gray-100`}>

          <Header/>
          <LoginForm/>
          <Dashboard/>
        
      </div>
      </UserProvider>
    </ThemeProvider>
    
  );
}

export default App;
