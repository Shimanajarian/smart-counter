// import React, { useEffect, useState } from "react";
// import useLocalStorage from "../utils/useLocalStorage";
// import { CiBrightnessDown, CiDark } from "react-icons/ci";

// const Counter = () => {
//   const [count, setCount] = useLocalStorage("count", 0);
//   const [theme, setTheme] = useLocalStorage("theme", "light");
//   const [seconds, setSeconds] = useState(10);

//   const increment = () => setCount((c) => c + 1);
//   const decrement = () => setCount((c) => c - 1);
//   const reset = () => setCount(0);
//   const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

//   // اعمال تم رو body
//   useEffect(() => {
//     document.body.dataset.theme = theme;
//   }, [theme]);

//   // تایمر ریست خودکار
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setSeconds((prev) => {
//         if (prev === 1) {
//           setCount(0);
//           return 10; // ریست تایمر
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [setCount]);

//   return (
//     <div className={`container ${theme}`}>
//       <button className="icon-theme" onClick={toggleTheme}>
//         {theme === "light" ? (
//           <CiBrightnessDown fontSize={"25px"} />
//         ) : (
//           <CiDark fontSize={"25px"} />
//         )}
//       </button>

//       {/* تایمر وسط صفحه */}
//       <div
//         style={{
//           fontSize: "2rem",
//           margin: "1rem 0",
//           textAlign: "center",
//           color: theme === "dark" ? "#fffcc0" : "#222",
//         }}
//       >
//         {seconds} ⏳
//       </div>

//       <div className="counter">
//         <h1>Count : {count}</h1>
//         <div className="control-count">
//           <button onClick={increment}>+</button>
//           <button onClick={reset}>reset</button>
//           <button onClick={decrement}>-</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Counter;
