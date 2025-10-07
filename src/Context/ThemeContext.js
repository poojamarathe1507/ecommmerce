import { createContext, useState } from "react";




export const ThemeContext = createContext();// it is used for all pages thats why we have to export

function ThemeProvider(props){

    const [theme,setTheme]= useState('light');
    return(
     <ThemeContext.Provider value={{theme,setTheme}}>
       {props.children}
  </ThemeContext.Provider>
    )
}
export default ThemeProvider;
