import Header from "./components/header";
import Footer from "./components/footer";
import Parent from "./components/parent";
import ConditionalRendering from "./components/conditionalRendering";
import Counter from "./components/hooks/counter";
import ThemeToggle from "./components/hooks/ThemeToggle";
import React, { useState } from "react";

import ListKeys from "./components/list&keys/list&keys";
import TodoList from "./components/list&keys/todoList";
import Datafetch from "./components/test/dataFetch";

const App = () => {
   const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  let loggedin = false;
  let notificationStatus = true;
  return (
     <div
      style={{
        backgroundColor: darkMode ? "#121212" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
        transition: "0.3s",
      }}
    >
      {/* <h1 className="text-center bg-danger text-white p-5"> Hello world from app component </h1> */}
{/* 
      <Header darkMode={darkMode} toggleTheme={toggleTheme} />

      <Footer /> */}

      {/* <Parent /> */}

      {/* <ConditionalRendering isLoggedIn={loggedin} hasNotification={notificationStatus} /> */}
   {/* <Counter />
   <ThemeToggle /> */}

   {/* <ListKeys /> */}
   <TodoList />
   {/* <Datafetch/> */}
    </div>
  );
};

export default App;
