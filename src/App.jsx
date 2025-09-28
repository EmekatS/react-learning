import React from 'react';
import Nav from "./components/Nav";
import { BrowserRouter, Route, Routes } from 'react-router';
import About from './pages/About';
import Home from './pages/Home';
import { Toaster } from 'react-hot-toast';
import Posts from './pages/Posts';
import SinglePost from './pages/SinglePost';
import Add from './pages/Add';
import Pokemon from './pages/Pokemon';
import Apis from './pages/Apis';
import Snap from './pages/Snap';
import Animations from './pages/Animations';
import Basics from './pages/Basics';
import Gestures from './pages/Gestures';
import Controls from './pages/Controls';
import InView from './pages/InView';
import Movies from './pages/Movies'
import Scroll from './pages/Scroll';
import Weather from './pages/Weather';
import MyApi from './pages/MyApi';

function App(){
  return(
    <BrowserRouter>
    <div className='pattern'></div>
    <Toaster position="bottom-center" />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/apis/add-post' element={<Add />} />
        <Route path='/apis/post' element={<Posts />} />\
        <Route path='/post/id' element={<SinglePost />} />
        <Route path='/apis/pokemon' element={<Pokemon />} />
        <Route path='/apis' element={<Apis />} />
        <Route path='/apis/snap' element={<Snap />} />
        <Route path='/apis/movies' element={<Movies />} />
        <Route path='/apis/weather' element={<Weather />} />
        <Route path='/apis/my-api' element={<MyApi />} />
        <Route path='/animations' element={<Animations />} />
        <Route path='/animations/basics' element={<Basics />} />
        <Route path='/animations/gestures' element={<Gestures />} />
        <Route path='/animations/controls' element={<Controls />} />
        <Route path='/animations/in_view' element={<InView />} />
        <Route path='/animations/scroll' element={<Scroll />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;