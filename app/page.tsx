import PokemonList from "@/components/pokemon-list";
import PokemonWrapper from "@/components/pokemon-wrapper";
import SearchInput from "@/components/search-input";
import { Pokemon } from "@/utils/types";
import Image from "next/image";

async function getData() {
  const url = "https://pokeapi.co/api/v2/pokemon?limit=20";
  try {
    const response = await fetch(url, { cache: "force-cache" });
    if (!response.ok) {
      throw new Error(`Response Status: ${response.status}`);
    }

    const data = await response.json();
    const pokemanDetails = await Promise.all(
      data.results.map(async (pokeman: { url: string }) => {
        const res = await fetch(pokeman.url);
        const details = await res.json();
        return {
          id: details.id,
          name: details.name,
          types: details.types.map(
            (type: { type: { name: string } }) => type.type.name
          ),
          imageUrl: details.sprites.other["official-artwork"].front_default,
        };
      })
    );
    return pokemanDetails;
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    } else {
      console.log("An unknown error occurred");
    }
  }
  return [];
}

export default async function Home() {
  const pokemonData = await getData();
  return (
    <div className="min-h-screen text-black bg-gradient-to-b from-red-500 to-red-600">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl md:text-6xlfont-bold text-white mb-8 text-center">
          Pokedex
        </h1>
        <PokemonWrapper pokemons={pokemonData} />
      </div>
    </div>
  );
}
