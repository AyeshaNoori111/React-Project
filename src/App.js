import { useState } from "react";
import Links from "./Links/Links";
import Header from "./Header/Header";
import Navbar from "./Navbar/Navbar";
import Login from "./Login/Login";
import { BrowserRouter } from "react-router-dom";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      {isLoggedIn ? (
        <>
          <Header />
          <Navbar />
          <Links />
        </>
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </BrowserRouter>
  );
}

export default App;
