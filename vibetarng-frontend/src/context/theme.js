// // src/context/theme.js

import { children, createContext, useEffect, useState } from "react";
import { preview } from "vite";

export const ThemeContext = createContext();
export const ThemeProvider = ({children}) => {
  const getInitialTheme = () => {
    if(typeof window!== 'undefined' && window.localStorage){
      const storedTheme = window.localStorage.getItem('theme');
      if(storedTheme){
        return storedTheme;
      }
      const prefersDark = window.matchMedia(`(prefers-color-scheme: dark)`).matches;
      if(prefersDark){
        return 'dark';
      }
    }
    return 'light';
  };



const [theme,setTheme] = useState(getInitialTheme);
 useEffect(()=>{
  document.documentElement.setAttribute('data-theme',theme);
  window.localStorage.setItem('theme',theme);
 }, [theme]);

 const toggleTheme =()=> {
  setTheme(prevTheme => (prevTheme === 'light' ? 'dark': 'light'));
 };

 return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );

};


