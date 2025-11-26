import React from 'react'
import { AuroraText } from "@/components/ui/aurora-text"

const HeroSection = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden">

      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 
      animate-gradient blur-3xl opacity-40"></div>

      {/* Content */}
      <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-7xl relative z-10">
        Discover <AuroraText>Books</AuroraText>
      </h1>

      <p className="mt-4 text-lg md:text-xl text-gray-700 relative z-10">
        Browse, borrow, and manage your favorite books effortlessly with BookWise
      </p>

      <div className="mt-6 relative z-10">
        <a
          href="/catalog"
          className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg 
          hover:bg-blue-700 transition-colors duration-300"
        >
          Browse Catalog
        </a>
      </div>
    </section>
  )
}

export default HeroSection;
