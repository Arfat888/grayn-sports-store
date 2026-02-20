import React from 'react';
import Navbar from '../components/Navbar';
import FamiliesSlider from '../components/FamiliesSlider'; 

const Home = () => {
  return (
    <div className="min-h-screen bg-[#e8e8e0]">
    
      <Navbar />

      <main className="px-8 py-6">
      


        
        <FamiliesSlider />
      </main>
    </div>
  );
};

export default Home;
