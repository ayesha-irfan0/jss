import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main>
      {/* Hero Section */}
      <div className="relative w-full h-[75vh]">
        <Image
          src="/books-hero.jpg"
          alt="Stack of books"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Discover Stories That Inspire
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed">
            Explore a curated collection of books across genres.  
            Your next favorite read awaits at <span className="text-indigo-400 font-semibold">BookNest</span>.
          </p>
        </div>
      </div>

      {/* Info Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-indigo-600">
          Why Readers Love BookNest
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          We bring you hand-picked titles, from timeless classics to trending releases.  
          Whether you're a casual reader or a book enthusiast, we make it easy to find 
          books you’ll love.
        </p>
      </section>
    </main>
  );
};

export default Home;
