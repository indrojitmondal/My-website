import React, { useEffect, useState } from 'react';
import Banner from './Banner';
import TechnologiesIWorkWith from './TechnologiesIworkWith';
import WhatIWorkOn from './WhatIWorkOn';
import MyRecentProjects from './MyRecentProjects';
import HireMe from './HireMe';
import Sliders from './Sliders';
import { Helmet } from 'react-helmet-async';
import Loader from './Loader';

const Home = () => {
    const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }
    return (
        <div >
              <Helmet>
              <title>Indrojit Mondal | Programmer | Software Engineer</title>
              </Helmet>
              <Banner></Banner>
              {/* <Sliders></Sliders> */}
              <TechnologiesIWorkWith></TechnologiesIWorkWith>
              <WhatIWorkOn></WhatIWorkOn>
              <MyRecentProjects></MyRecentProjects>
              <HireMe></HireMe>
              
        </div>
    );
};

export default Home;