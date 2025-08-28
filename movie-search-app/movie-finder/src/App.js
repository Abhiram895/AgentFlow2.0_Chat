import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// --- Helper Components ---

const Icon = ({ path, className = "w-6 h-6", type = "stroke" }) => (
  <svg className={className} fill={type === 'fill' ? 'currentColor' : 'none'} stroke={type === 'stroke' ? 'currentColor' : 'none'} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path}></path>
  </svg>
);

const SearchIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"></path>
    </svg>
);
const MovieIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 R0 00-1-1zM4 4h3a1 1 0 001-1V2a1 1 0 00-1-1H4a1 1 0 00-1 1v1a1 1 0 001 1zm12 0h-3a1 1 0 00-1 1v1a1 1 0 001 1h3a1 1 0 001-1V5a1 1 0 00-1-1zM4 9a1 1 0 00-1 1v7a1 1 0 001 1h12a1 1 0 001-1v-7a1 1 0 00-1-1H4z"></path>
    </svg>
);
const ErrorIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-9a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1zm1-4a1 1 0 011 1v3a1 1 0 11-2 0V6a1 1 0 011-1z"></path>
    </svg>
);

const FunnelIcon = () => <Icon path="M3 6h18M7 12h10M10 18h4" />;

// --- Reusable Components ---

const SearchBar = ({ searchQuery, setSearchQuery, onSearch, suggestions, setSuggestions }) => {
  const searchContainerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setSuggestions]);

  const handleSuggestionClick = (movie) => {
    setSearchQuery(movie.Title);
    onSearch(null, movie.imdbID, true);
  };

  return (
    <form onSubmit={(e) => onSearch(e)} className="w-full max-w-2xl">
      <div className="relative" ref={searchContainerRef}>
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <SearchIcon />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for movies (e.g., The Matrix, Star Wars...)"
          className="block w-full pl-10 pr-3 py-3 border border-gray-600 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
        <button type="submit" className="absolute inset-y-0 right-0 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-r-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900">
          Search
        </button>
        {suggestions.length > 0 && (
          <ul className="absolute z-10 w-full bg-gray-800 border border-gray-600 rounded-lg mt-1 shadow-lg">
            {suggestions.map((movie) => (
              <li key={movie.imdbID} onMouseDown={() => handleSuggestionClick(movie)} className="px-4 py-2 text-white hover:bg-indigo-600 cursor-pointer">
                {movie.Title} ({movie.Year})
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  );
};

const MovieCard = ({ movie, onCardClick }) => {
  const posterUrl = movie.Poster === 'N/A' 
    ? `https://placehold.co/400x600/111827/FFFFFF?text=${movie.Title.replace(/\s/g, '+')}`
    : movie.Poster;

  return (
    <div 
      className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer"
      onClick={() => onCardClick(movie.imdbID)}
    >
      <img
        src={posterUrl}
        alt={`${movie.Title} Poster`}
        className="w-full h-96 object-cover"
        onError={(e) => { 
          e.target.onerror = null; 
          e.target.src = `https://placehold.co/400x600/111827/FFFFFF?text=${movie.Title.replace(/\s/g, '+')}`; 
        }}
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-white">{movie.Title}</h3>
        <p className="text-gray-400 mt-1">{movie.Year}</p>
      </div>
    </div>
  );
};

const MovieGrid = ({ movies, onCardClick }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
    {movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} onCardClick={onCardClick} />)}
  </div>
);

const LoadingSpinner = () => (
  <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-500"></div>
  </div>
);

const MessageDisplay = ({ icon, title, message }) => (
  <div className="text-center text-gray-400 py-16 px-4">
    <div className="inline-block bg-gray-800 p-4 rounded-full mb-4">{icon}</div>
    <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
    <p>{message}</p>
  </div>
);

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex justify-center items-center mt-12 space-x-2">
      {pageNumbers.map(number => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`px-4 py-2 rounded-lg transition-colors duration-200 ${currentPage === number ? 'bg-indigo-600 text-white font-bold' : 'bg-gray-800 text-gray-400 hover:bg-indigo-500 hover:text-white'}`}
        >
          {number}
        </button>
      ))}
    </nav>
  );
};

// --- NEW COMPONENT: MOVIE MODAL ---
const MovieModal = ({ movie, onClose, isLoading }) => {
  useEffect(() => {
    // Prevent background scrolling when the modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const posterUrl = movie.Poster === 'N/A' 
    ? `https://placehold.co/400x600/111827/FFFFFF?text=${movie.Title.replace(/\s/g, '+')}`
    : movie.Poster;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl max-h-full overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {isLoading ? (
          <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-500"></div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row">
            <img src={posterUrl} alt={movie.Title} className="w-full md:w-1/3 h-auto object-cover rounded-l-lg"/>
            <div className="p-8 text-white flex-1">
              <h2 className="text-3xl font-bold mb-2">{movie.Title} <span className="text-gray-400 font-normal">({movie.Year})</span></h2>
              <p className="text-sm text-gray-400 mb-4">{movie.Rated} | {movie.Runtime} | {movie.Genre}</p>
              <p className="mb-6">{movie.Plot}</p>
              <div className="space-y-2">
                <p><strong>Director:</strong> {movie.Director}</p>
                <p><strong>Writer:</strong> {movie.Writer}</p>
                <p><strong>Actors:</strong> {movie.Actors}</p>
                <p><strong>IMDb Rating:</strong> {movie.imdbRating} / 10</p>
              </div>
              <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [movies, setMovies] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [searchQuery, setSearchQuery] = useState('avengers');
  const [activeSearch, setActiveSearch] = useState('avengers');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState('none');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalLoading, setIsModalLoading] = useState(false);
  
  const searchFromClick = useRef(false);
  const filterContainerRef = useRef(null);
  
  const API_KEY = 'a5eaf106';

  const fetchApi = useCallback(async (params, shouldSetError = true) => {
    const url = new URL("https://www.omdbapi.com/");
    url.search = new URLSearchParams({ apikey: API_KEY, ...params });
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.Response === 'True') {
        return data;
      }
      if (shouldSetError) {
        setError(data.Error || 'An unknown error occurred.');
      }
      return null;
    } catch (err) {
      console.error("API fetch error:", err);
      if (shouldSetError) {
        setError('Failed to fetch data. Please check your connection.');
      }
      return null;
    }
  }, [API_KEY]);

  const fetchMovies = useCallback(async (query, page = 1) => {
    if (!query) return;
    setLoading(true);
    setError(null);
    const data = await fetchApi({ s: query, page });
    if (data) {
      setMovies(data.Search);
      setTotalResults(Number(data.totalResults));
    } else {
      setMovies([]);
      setTotalResults(0);
    }
    setLoading(false);
  }, [fetchApi]);

  const fetchMovieById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    const data = await fetchApi({ i: id });
    if (data) {
      setMovies([data]);
      setTotalResults(1);
      setCurrentPage(1);
    } else {
      setMovies([]);
      setTotalResults(0);
    }
    setLoading(false);
  }, [fetchApi]);

  const fetchSuggestions = useCallback(async (query) => {
    const data = await fetchApi({ s: query }, false); 
    setSuggestions(data ? data.Search.slice(0, 5) : []);
  }, [fetchApi]);

  const fetchMovieDetails = useCallback(async (id) => {
    setIsModalLoading(true);
    setSelectedMovie({}); // Set a dummy object to open the modal immediately
    const data = await fetchApi({ i: id, plot: 'full' });
    if (data) {
      setSelectedMovie(data);
    } else {
      // If details fail, close the modal
      setSelectedMovie(null);
    }
    setIsModalLoading(false);
  }, [fetchApi]);

  useEffect(() => {
    fetchMovies('avengers');
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (searchFromClick.current) {
      searchFromClick.current = false;
      return;
    }
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(() => fetchSuggestions(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery, fetchSuggestions]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterContainerRef.current && !filterContainerRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e, searchTerm = searchQuery, isIdSearch = false) => {
    if (e) e.preventDefault();
    setSuggestions([]);
    
    if (isIdSearch) {
      setActiveSearch(searchTerm);
      fetchMovieById(searchTerm);
      return;
    }

    const trimmedTitle = searchTerm.trim();
    if (!trimmedTitle || trimmedTitle === activeSearch) return;

    if (!e) searchFromClick.current = true;
    
    setCurrentPage(1);
    setActiveSearch(trimmedTitle);
    setSortOrder('none');
    fetchMovies(trimmedTitle, 1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSortOrder('none');
    fetchMovies(activeSearch, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSortChange = (order) => {
    setSortOrder(order);
    setIsFilterOpen(false);
  };

  const displayedMovies = useMemo(() => {
    if (sortOrder === 'none' || !movies) return movies;
    return [...movies].sort((a, b) => {
      const yearA = parseInt(a.Year, 10) || 0;
      const yearB = parseInt(b.Year, 10) || 0;
      return sortOrder === 'asc' ? yearA - yearB : yearB - yearA;
    });
  }, [movies, sortOrder]);

  const renderContent = () => {
    if (loading) return <LoadingSpinner />;
    if (error) return <MessageDisplay icon={<ErrorIcon />} title="An Error Occurred" message={error} />;
    if (displayedMovies && displayedMovies.length > 0) return <MovieGrid movies={displayedMovies} onCardClick={fetchMovieDetails} />;
    if (activeSearch && activeSearch !== 'avengers') return <MessageDisplay icon={<MovieIcon />} title="No Movies Found" message="Try a different search term." />;
    return <MessageDisplay icon={<SearchIcon />} title="Search for Movies" message="Enter a movie title above to get started." />;
  };

  return (
    <div className="bg-gray-900 min-h-screen font-sans text-white p-4 sm:p-8">
      <div className="container mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-indigo-400 flex justify-center items-center">
            <MovieIcon />
            <span className="ml-3">MovieFinder</span>
          </h1>
          <p className="text-gray-400 mt-2 text-lg">Discover and explore movies from a vast collection.</p>
        </header>
        
        <main>
          <div className="flex justify-center items-start space-x-4 mb-8">
            <SearchBar 
              searchQuery={searchQuery} 
              setSearchQuery={setSearchQuery} 
              onSearch={handleSearch} 
              suggestions={suggestions} 
              setSuggestions={setSuggestions} 
            />
            <div className="relative" ref={filterContainerRef}>
              <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="text-white cursor-pointer p-3 bg-gray-800 border border-gray-600 rounded-lg hover:border-indigo-500">
                <FunnelIcon />
              </button>
              {isFilterOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-gray-700 border border-gray-600 rounded-lg shadow-lg z-20">
                  <ul>
                    <li onClick={() => handleSortChange('none')} className="px-4 py-2 text-white hover:bg-indigo-600 cursor-pointer rounded-t-lg">Reset Sort</li>
                    <li onClick={() => handleSortChange('asc')} className="px-4 py-2 text-white hover:bg-indigo-600 cursor-pointer">Sort Page (Oldest to Newest)</li>
                    <li onClick={() => handleSortChange('desc')} className="px-4 py-2 text-white hover:bg-indigo-600 cursor-pointer rounded-b-lg">Sort Page (Newest to Oldest)</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
          <div className="mt-12">
            {renderContent()}
            <Pagination currentPage={currentPage} totalPages={Math.min(Math.ceil(totalResults / 10), 10)} onPageChange={handlePageChange} />
          </div>
        </main>
        {selectedMovie && <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} isLoading={isModalLoading} />}
      </div>
    </div>
  );
}
