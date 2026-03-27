import { useState } from "react";

function Theme(){
    const [darkMode,setDarkMode]=useState(false);
    return (
        <div style={{
            backgroundColor :darkMode?'white':'black',
            color:darkMode?'black':'white'
        }}>
            <h1>{darkMode?'dark mode':'light mode'}</h1>
            <button onClick={()=>setDarkMode(!darkMode)}>
                click me
            </button>
        </div>
    );
}
export default Theme;