import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setplayerData } from "../redux/slice";
//import { FaYoutube } from "react-icons/fa";  

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const handleSearch = async () => {
    if (!searchTerm) {
      alert("Please type a movie name");
      return;
    }

    // Step 1: Search movie in TMDb
    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=f57379e081fa179e5f6e5d3e3849453e&query=${searchTerm}`
    );
    const data = await res.json();

    if (data && data.results && data.results.length > 0) {
      const movie = data.results[0];
      const movieId = movie.id;

      // Step 2: Full details
      const res2 = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=f57379e081fa179e5f6e5d3e3849453e&append_to_response=credits,videos`
      );
      const movieDetails = await res2.json();

      // Step 3: OMDb
      let omdbData = null;
      if (movieDetails.imdb_id) {
        const res3 = await fetch(
          `https://www.omdbapi.com/?i=${movieDetails.imdb_id}&apikey=152dfd51`
        );
        omdbData = await res3.json();
      }

      // Step 4: Providers
      const res4 = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/watch/providers?api_key=f57379e081fa179e5f6e5d3e3849453e`
      );
      const providersdata = await res4.json();

      const providersInfo= providersdata.results.IN || providersdata.results.US

      const trailer=movieDetails.videos?.results?.find(
        (vid)=>vid.type==="Trailer" && vid.site==="YouTube"
      )

      const trailerUrl = trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null;

      const finalMovieData = {
        ...movieDetails,
        omdbData,
        providers: {
          link: providersInfo?.link || null,
          flatrate: providersInfo?.flatrate || [],
        },
        trailerUrl
      };

      dispatch(setplayerData(finalMovieData));
    } else {
      alert("Movie not found");
    }
  };

return (
  <div className="flex flex-row justify-between ">

    <div className="flex flex-row gap-2">
      <input
        type="text"
        placeholder="Search a movie..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border border-white p-2 rounded-2xl text-white mt-3 ml-2"
      />
      <button
        onClick={handleSearch}
        className="bg-yellow-300 p-1 font-semibold rounded-2xl transition-transform duration-300 ease-in-out scale-110 hover:scale-100 mt-3"
      >
        Search here
      </button>
    </div>
   


    <div className="mr-3 mt-4 flex flex-row gap-6 text-white font-semibold">
      <NavLink className="transition-transform duration-300 ease-in-out  hover:scale-110 text-2xl" to="/">Home</NavLink>
      <NavLink className="transition-transform duration-300 ease-in-out hover:scale-110 text-2xl" to="/about">About</NavLink>
      <NavLink className=" transition-transform duration-300 ease-in-out hover:scale-110 text-2xl " to="/contact">Contact Us</NavLink>
    </div>
  </div>
);
}
export default Navbar;