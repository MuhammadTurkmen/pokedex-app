"use client";

import PokemonList from "./pokemon-list";
import { Pokemon } from "@/utils/types";
import SearchInput from "./search-input";
import { useState } from "react";

export default function PokemonWrapper({
  pokemons: initialPokemons,
}: {
  pokemons: Pokemon[];
}) {
  const [filteredPokemons, setFilteredPokemons] = useState(initialPokemons);

  const handleSearch = (search: string) => {
    const filtered = initialPokemons.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredPokemons(filtered);
  };

  return (
    <div>
      <SearchInput onSearch={handleSearch} />
      <PokemonList pokemonData={filteredPokemons} />
    </div>
  );
}
