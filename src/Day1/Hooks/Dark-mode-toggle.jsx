import { MoonIcon, SunIcon } from 'lucide-react';

export function Toggle({darkMode, setDarkMode}) {
   

     function onToggle(){
       setDarkMode(prev => !prev)
      }

    
  
  return (
    <button onClick={onToggle} className="p-2 rounded-full bg-white shadow">
      {darkMode ? <SunIcon className='text-black'/> : <MoonIcon />}
    </button>
  );
}