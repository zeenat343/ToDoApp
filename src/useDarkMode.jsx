

 import { useState, useEffect } from "react";

const useDarkMode = () => {
       const [isDark, setIsDark] = useState(
      localStorage.getItem("IsDark") === "dark"
    );
        useEffect(() => {
      if (isDark) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("IsDark", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("IsDark", "light");
      }
    }, [isDark]);
  return  [isDark, setIsDark];
    
  
}

export default useDarkMode
