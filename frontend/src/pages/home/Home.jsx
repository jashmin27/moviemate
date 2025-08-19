import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import Show from "../../components/show/Show";
import { Link, useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import "./style.scss";
import Loader from "../../components/loader/Loader";
import { searchContext } from "../../context/searchContext";
import { HiOutlineSparkles, HiOutlineTicket, HiOutlineFire } from "react-icons/hi2";
import { IoPlay, IoArrowForward } from "react-icons/io5";

const Home = () => {
  const { query, setQuery } = useContext(searchContext);
  const navigate = useNavigate();
  const { resData, error, loading } = useFetch(`/api/movie/getmovies`, {
    query,
  });

  if (error) {
    console.error("Error fetching movies:", error);
  }

  const featuredMovie = resData?.data?.movies?.[0];
  const isSearching = query && query.trim() !== "";

  const handleWatchMovie = () => {
    if (featuredMovie?.movieId) {
      navigate(`/showdetails/${featuredMovie.movieId}`);
    } else {
      // Navigate to first available movie or movies list
      navigate("/");
    }
  };

  const handleExploreMovies = () => {
    // Scroll to movies section smoothly
    const moviesSection = document.querySelector('.movies-section');
    if (moviesSection) {
      moviesSection.scrollIntoView({ behavior: 'smooth' });
    }
    // Clear search to show all movies
    if (setQuery) {
      setQuery("");
    }
  };

  const handleBrowseAllMovies = () => {
    // Navigate to a dedicated movies page or clear search and scroll
    navigate("/");
    if (setQuery) {
      setQuery("");
    }
    // Scroll to movies section
    setTimeout(() => {
      const moviesSection = document.querySelector('.movies-section');
      if (moviesSection) {
        moviesSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="homeContainer">
      <div className="home">
          {loading ? (
            <div className="loadingContainer">
              <div className="loading-content">
                <Loader />
                <p>Loading amazing movies...</p>
              </div>
            </div>
          ) : (
            <>
              {/* Hero Section - Only show when not searching */}
              {!isSearching && (
                <div className="hero-section">
                  <div className="hero-background">
                    <div className="hero-overlay"></div>
                    {featuredMovie?.poster && (
                      <img 
                        src={featuredMovie.poster} 
                        alt={featuredMovie.movieName}
                        className="hero-bg-image"
                      />
                    )}
                  </div>
                  
                  <div className="hero-content">
                    <div className="hero-badge">
                      <HiOutlineSparkles />
                      <span>Welcome to MovieMowa</span>
                    </div>
                    
                    <h1 className="hero-title">
                      Experience Cinema
                      <span className="hero-highlight"> Like Never Before</span>
                    </h1>
                    
                    <p className="hero-subtitle">
                      Discover epic adventures, heartfelt stories, and unforgettable moments. 
                      Your next favorite movie is just a click away. ✨
                    </p>
                    
                    <div className="hero-actions">
                      <button onClick={handleExploreMovies} className="hero-btn primary">
                        <IoPlay />
                        Explore Movies
                      </button>
                      <button onClick={handleWatchMovie} className="hero-btn secondary">
                        <HiOutlineTicket />
                        {featuredMovie ? `Book ${featuredMovie.movieName}` : 'Browse All Movies'}
                      </button>
                    </div>
                    
                    <div className="hero-stats">
                      <div className="stat">
                        <div className="stat-number">{resData?.data?.movies?.length || 0}</div>
                        <div className="stat-label">Movies Available</div>
                      </div>
                      <div className="stat">
                        <div className="stat-number">50K+</div>
                        <div className="stat-label">Happy Customers</div>
                      </div>
                      <div className="stat">
                        <div className="stat-number">4.9</div>
                        <div className="stat-label">User Rating</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="hero-scroll-indicator">
                    <div className="scroll-line"></div>
                    <span>Scroll for Movies</span>
                  </div>
                </div>
              )}
              
              {/* Movies Section */}
              <div className="movies-section">
                <div className="section-header">
                  <div className="section-title-container">
                    {isSearching ? (
                      <>
                        <h2 className="section-title">
                          Search Results for <span className="search-query">"{query}"</span>
                        </h2>
                        <p className="section-subtitle">
                          {resData?.data?.movies?.length || 0} movies found
                        </p>
                      </>
                    ) : (
                      <>
                        <h2 className="section-title">
                          <HiOutlineFire className="title-icon" />
                          Trending <span className="title-highlight">Movies</span>
                        </h2>
                        <p className="section-subtitle">
                          Discover the latest blockbusters and timeless classics
                        </p>
                      </>
                    )}
                  </div>
                  
                  {!isSearching && (
                    <button onClick={handleBrowseAllMovies} className="view-all-btn">
                      View All Movies
                      <IoArrowForward />
                    </button>
                  )}
                </div>

                <div className="movies-grid">
                  {resData?.data?.movies && resData.data.movies.length > 0 ? (
                    resData.data.movies.map((movie, index) => (
                      <div key={movie._id} className="movie-item" style={{'--delay': `${index * 0.1}s`}}>
                        <Show data={movie} />
                      </div>
                    ))
                  ) : (
                    <div className="no-movies">
                      <div className="no-movies-icon">🎬</div>
                      <h3>No movies found</h3>
                      <p>
                        {isSearching 
                          ? `No movies match your search for "${query}"`
                          : "No movies available at the moment"
                        }
                      </p>
                      {isSearching && (
                        <button 
                          onClick={handleBrowseAllMovies} 
                          className="retry-btn"
                        >
                          Browse All Movies
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Features Section - Only show when not searching */}
              {!isSearching && (
                <div className="features-section">
                  <div className="features-container">
                    <h2 className="features-title">Why Choose MovieMowa?</h2>
                    <div className="features-grid">
                      <div className="feature-card">
                        <div className="feature-icon">🎭</div>
                        <h3>Cinematic Magic</h3>
                        <p>"Movies are a door to infinite possibilities" - Experience stories that inspire</p>
                      </div>
                      <div className="feature-card">
                        <div className="feature-icon">💺</div>
                        <h3>Seamless Booking</h3>
                        <p>"Your perfect movie night starts here" - Book tickets in just 3 clicks</p>
                      </div>
                      <div className="feature-card">
                        <div className="feature-icon">🍿</div>
                        <h3>Premium Comfort</h3>
                        <p>"Great stories deserve great experiences" - Luxury that enhances every moment</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
  );
};

export default Home;
