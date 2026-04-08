import React, { useState } from "react"; // useState add kiya
import SearchBar from "../Components/SearchBar.jsx";
import Footer from "../Components/Footer.jsx";
import HeroSection from "../Components/HeroSection.jsx";
import HowItWorks from "../Components/HowItWorks.jsx";
import TablesGrid from "../Components/TablesGrid.jsx";
import About from "../Components/About.jsx";

const Home = () => {
    // 1. Aik state banayi jo search ka data store karegi
    const [searchCriteria, setSearchCriteria] = useState({
        date: '',
        time: '',
        guests: 'all'
    });

    // 2. Function jo SearchBar se data lekar state update karega
    const handleSearchUpdate = (data) => {
        setSearchCriteria(data);
        console.log("Home Page received search data:", data);
    };

    return (
        <>
            <HeroSection />
            
            {/* 3. SearchBar ko function pass kiya taake wo data bhej sakay */}
            <SearchBar onSearch={handleSearchUpdate} />
            
            {/* 4. TablesGrid ko searchCriteria pass kiya taake wo filter kar sakay */}
            <TablesGrid searchCriteria={searchCriteria} />
            
            <HowItWorks />
            <About/>
            <Footer />
        </>
    );
}

export default Home;