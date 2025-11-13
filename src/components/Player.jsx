import React from "react";
import { useSelector } from "react-redux";
import { FaYoutube } from "react-icons/fa"; 

const Movie = () => {
  const movie = useSelector((state) => state.player.playerData);

  if (!movie) {
    return <p className="text-white p-4 m-4"></p>;
  }

  return (
    <>
    <div className="text-white text-2xl  px-8 font-bold"> {/* 👈 pt-28 to avoid navbar overlap */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Poster */}
        <div className="rounded-2xl flex-shrink-0">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-72 md:w-96 rounded-2xl shadow-lg transition-transform duration-300 ease-in-out hover:scale-110"
          />
        </div>

        {/* Details */}
        <div className="flex-1">
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">{movie.title}</h1>
          <p><strong>Release Date:</strong> {movie.release_date}</p>
          <p><strong>Runtime:</strong> {movie.runtime} min</p>
          <p><strong>Language:</strong> {movie.original_language}</p>

          {movie.omdbData && (
            <>
              <p className="flex flex-row"><img src="imbd.png" className="w-25 h-20"/><span className="mt-5"> {movie.omdbData.imdbRating}</span><span/></p>
              <p><strong>Genre:</strong> {movie.omdbData.Genre}</p>
              <p><strong>Director:</strong> {movie.omdbData.Director}</p>
              <p><strong>Actors:</strong> {movie.omdbData.Actors}</p>
            </>
          )}

          {movie.providers?.flatrate && (
            <div className="mt-4">
              <p className="text-2xl font-bold">Available On:</p>
              <div className="flex flex-wrap gap-4 mt-2">
                {movie.providers.flatrate.map((provider) => (
                 <a
                    key={provider.provider_id}
                    href={movie.providers.link} // 🔗 Redirect to official watch page
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center hover:scale-110 transition-transform"
                  >
                    <img
                      src={`https://image.tmdb.org/t/p/w92${provider.logo_path}`}
                      alt={provider.provider_name}
                      className="w-12 h-12 rounded"
                    />
                    <p className="text-sm">{provider.provider_name}</p>
                  </a>
                  
                ))}
              </div>
            </div>
          )}
              {movie.trailerUrl && (
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={movie.trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-xl text-white font-semibold hover:scale-105 transition-transform"
                >
                  <FaYoutube size={28} />
                  Watch Trailer
                </a>
              </div>
            )}

            <p className="mt-6">
              <strong>Overview:</strong> {movie.overview}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Movie;