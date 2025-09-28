import React, { useEffect, useState } from 'react'
import Nav from '../components/Nav'
import Button from '../components/Button'
import { useColor } from '../Context'
import Loader from '../components/Loader'
import axios from 'axios'
import { use } from 'react'

const Pokemon = () => {
    const {color} = useColor();
    const [pokemon, setPokemon] = useState(localStorage.getItem("pokemon") || "pikachu");
    const [pokemonDetails, setPokemonDetails] = useState(localStorage.getItem("pokemonDetails") ? JSON.parse(localStorage.getItem("pokemonDetails")) : {name: "pikachu", species: "mouse", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png", type: "electric"});
    const [loading, setLoading] = useState(true);

    const findPokemon = () => {
        axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
        .then((response) => {
            setPokemonDetails({name: pokemon,
                 species: response.data.species.name,
                  img: response.data.sprites.front_default,
                   type: response.data.types[0].type.name});
                     localStorage.setItem("pokemon", pokemon);
    
            localStorage.setItem("pokemonDetails", JSON.stringify({name: pokemon,
                 species: response.data.species.name,
                  img: response.data.sprites.front_default,
                   type: response.data.types[0].type.name}));
                   
            setLoading(false);            
            // console.log(response);
        })
        setPokemon("");
    }

    const handleEnter = (e) => {
        if(e.key === "Enter"){
            findPokemon()
        }
    }
    // if(loading){
    //     return <Loader />
    // }

  return (
    <>
    <Nav />
    <section className='flex justify-center items-center h-[90vh]'>
        <div className='w-170 h-fit px-10 py-5 border-1 border-gray-200 shadow-md space-y-10'>
            <h1 className='font-bold text-xl' style={{color: color}}>Pokemon - {pokemon}</h1>
            <div className='w-full bg-gray-200 h-30 shadow-sm rounded-md flex justify-between items-center'>
                <div className='w-1/2 h-full flex flex-col justify-center items-center'>
                    <img src={pokemonDetails.img} alt="Pokemon" />
                </div>
                <div className='w-2/4 flex flex-col items-start space-y-2'>
                    <h1 className='font-semibold text-lg'>Pokemon Name - <span className='font-mono'>{pokemonDetails.name}</span></h1>
                    <p className='!text-gray-500'>Pokemon Species - <span className='font-mono'>{pokemonDetails.species}</span></p>
                    <p className='!text-gray-500'>Pokemon Type - <span className='font-mono'>{pokemonDetails.type}</span></p>
                </div>
            </div>
            <div className='w-full bg-gray-200 shadow-sm h-20 flex p-2 space-x-2 rounded-md'>
                <input type="text" className='w-full bg-white h-full px-5 outline-0 rounded-md text-gray-700' placeholder='Enter a Pokimon' value={pokemon} onChange={(e) => setPokemon(e.target.value)} onKeyDown={handleEnter} />
                <button className='w-70 h-full text-white font-semibold rounded-md cursor-pointer' style={{background: color}} onClick={findPokemon}>Find Poki</button>
            </div>
        </div>
    </section>
    </>
  )
}

export default Pokemon