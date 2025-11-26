import React, { useEffect, useState } from 'react'
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import FeaturedBooksGrid from '@/components/FeaturedBooksGrid';
import NavBar from '../components/NavBar';
import HeroSection from '@/components/HeroSection';
import GenresSection from '@/components/GenresSection';
import NewArrivals from '@/components/NewArrivals';
import Footer from '@/components/Footer';
import { useLocation } from 'react-router-dom';

const Home = () => {

  const location = useLocation();
  const [genre,setGenre] = useState("All");

   useEffect(() => {
    if (location.state?.scrollTo) {
      const el = document.getElementById(location.state.scrollTo);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    }
  }, [location]);

  return (
    <div>
      <NavBar/>
      <HeroSection/>
      <GenresSection onSelect={ (genre)=>setGenre(genre)}/>
      <div id='featured-books'>
        <FeaturedBooksGrid genre={genre}/>
      </div>
      <div id='newArrivals'>  
        <NewArrivals/>
      </div>
      <Footer/>
    </div>
  )
}

export default Home;
