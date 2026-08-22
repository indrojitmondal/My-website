import React, { useEffect, useState } from "react";
import Banner from "./Banner";
import TechnologiesIWorkWith from "./TechnologiesIworkWith";
import WhatIWorkOn from "./WhatIWorkOn";
import MyRecentProjects from "./MyRecentProjects";
import HireMe from "./HireMe";
import Sliders from "./Sliders";
import Loader from "./Loader";
import { Helmet } from "react-helmet-async";

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if loader has already been shown
    const hasVisited = sessionStorage.getItem("portfolioVisited");

    if (hasVisited) {
      setLoading(false);
      return;
    }

    // First visit
    const timer = setTimeout(() => {
      setLoading(false);

      // Remember that the user has visited
      sessionStorage.setItem("portfolioVisited", "true");
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <Helmet>
        <title>Indrojit Mondal | Programmer | Software Engineer</title>
      </Helmet>

      <Banner />

      {/* <Sliders /> */}

      <TechnologiesIWorkWith />

      <WhatIWorkOn />

      <MyRecentProjects />

      <HireMe />
    </div>
  );
};

export default Home;