// ThemeContext.js
import React, { createContext, useState, useContext } from 'react';
import { COLORS, FONT, SIZES } from '../../constants';

const ThemeContext = createContext();

const lightTheme = {
  status: "light",
  text: COLORS.black,
  placeholder: COLORS.grayDark,
  background: COLORS.white,
  error: COLORS.error,
  fontFamily: FONT.regular,
  fontSize: SIZES.medium,
};

const darkTheme = {
  status: "dark",
  text: COLORS.white,
  placeholder: COLORS.grayLight,
  background: COLORS.black,
  error: COLORS.error,
  fontFamily: FONT.regular,
  fontSize: SIZES.medium,
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(lightTheme);

  const toggleTheme = () => {
    setTheme((prev) => (prev === lightTheme ? darkTheme : lightTheme));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);


// import React, { createContext, useState, useContext } from 'react';

// const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState("light"); // default is "light"

//   const toggleTheme = () => {
//     setTheme((prev) => (prev === "light" ? "dark" : "light"));
//   };

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// // Hook to use in components
// export const useTheme = () => useContext(ThemeContext);
