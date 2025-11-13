import React from 'react'

const About = () => {
  return (
    <div>
      <div className='text-white font-bold'>
        <div className='flex justify-center items-center m-6'><h1 className='text-4xl'>🎬 About Our Movie Hub</h1></div>
        <p className='text-2xl'>Welcome to Movie Hub, your one-stop destination to explore movies.
           Our platform allows you to search for movies, view detailed information such as release dates, runtime, cast, IMDb rating, and more.
           You can also discover where a movie is streaming (Netflix, Prime, Disney+, etc.) and watch the official trailer directly from YouTube.</p>
         <h2 className='mt-6 text-3xl'>Key Features:</h2>  
         <ol className='text-2xl'>
          <li>🔍 Search Any Movie with real-time results.</li>
          <li>🎥 Watch Trailers directly on YouTube.</li>
          <li>🍿 Find Streaming Platforms (Netflix, Prime Video, Hotstar, etc.).</li>
          <li>⭐ Detailed Info like IMDb rating, genre, director, and cast.</li>
         </ol>
         <h1 className='text-3xl mt-6'>Tech Credits :</h1>
         <p className='text-2xl'>This app is powered by TMDb API and OMDb API to fetch the latest and accurate movie details.</p>
      </div>
    </div>
  )
}

export default About;
