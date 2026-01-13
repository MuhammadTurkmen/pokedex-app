import { Pokemon } from "@/utils/types";
import Image from "next/image";
import PokemonCard from "./pokemon-card";

export default function PokemonList({
  pokemonData,
}: {
  pokemonData: Pokemon[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
      {pokemonData.map((pokemon: Pokemon, index: number) => (
        <PokemonCard key={`${index}-${pokemon.name}`} {...pokemon} />
      ))}
    </div>
  );
}
