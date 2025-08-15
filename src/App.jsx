import { useState, useEffect } from 'react';
import './App.css'
import Banner from './component/Banner';
import Header from './component/Header';
import MovieList from './component/MovieList';

function App() {
  const [movie, setMovie] = useState([]);
  const [movieRate, setMovieRate] = useState([]);
  const [movieUpcoming, setMovieUpcoming] = useState([]);
  // const [moviePlaying, setMoviePlaying] = useState([]);


  useEffect(() => {
    const fetchMovie = async () => {
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`
        }
      };
      const url1 = 'https://api.themoviedb.org/3/movie/popular?language=vi&page=1';

      const url2 = 'https://api.themoviedb.org/3/movie/top_rated?language=vi&page=1';

      const url3 = 'https://api.themoviedb.org/3/movie/upcoming?language=vi&page=1';

      const url4 = 'https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1';

      // khai bao cac url API phim
      const [res1, res2, res3] = await Promise.all([
        fetch(url1, options),
        fetch(url2, options),
        fetch(url3, options),
        fetch(url4, options),

      ])

      const data1 = await res1.json();
      const data2 = await res2.json();
      const data3 = await res3.json();
      // const data4 = await res4.json();



      setMovie(data1.results)
      setMovieRate(data2.results)
      setMovieUpcoming(data3.results)
      // setMoviePlaying(data4.results)

    }
    fetchMovie();
  }, [])

  return (
    <>
      <div className='bg-black p-3'>
        <Header />
        <Banner />
        <MovieList title={'Sắp Ra Mắt'} data={movieUpcoming.slice(0, 15)} />
        <MovieList title={'Phim Hot'} data={movie.slice(0, 15)} />
        <MovieList title={'Đánh Giá Cao'} data={movieRate.slice(0, 15)} />
      </div>
    </>
  )
}
export default App
