import React, { useState } from "react";
import { ThemeContext } from "./ThemeContext";
import Youtube from "./Youtube";
function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div>
      <ThemeContext.Provider
        value={{ isDark, setIsDark }}>
          <Youtube/>
      </ThemeContext.Provider>
    </div>
  );
}

export default ThemeToggle;
