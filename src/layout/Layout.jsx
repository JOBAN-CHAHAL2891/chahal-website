import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../navigation/Navbar";

const Layout = () => {

  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {

    if (lightMode) {

      document.body.classList.add("light-theme");

    } else {

      document.body.classList.remove("light-theme");
    }

  }, [lightMode]);

  return (

    <>
      <Navbar
        lightMode={lightMode}
        setLightMode={setLightMode}
      />

      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;