
const pokeApi = {}

function convertPokeApiToClass(pokemonDetail) {
    const pokemon = new Pokemon()
    pokemon.name = pokemonDetail.name
    pokemon.number = pokemonDetail.id
    const types = pokemonDetail.types.map(typeSlot => typeSlot.type.name)
    const [type] = types // está passando apenas a primeira casa, como se fosse type = types[0]
    pokemon.types = types
    pokemon.type = type
    pokemon.image = pokemonDetail.sprites.other.dream_world.front_default

    return pokemon
}

pokeApi.getPokemonDetail = (pokemon) => {
    return fetch(pokemon.url)
        .then(response => response.json()
        .then(convertPokeApiToClass)
    )
}


pokeApi.getPokemons = (offset=0, limit=10) => {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;
    return fetch(url)
    .then((response) => response.json()) // arrow retornando o arquivo json (return)
    .then((jsonBody) => jsonBody.results) // o primeiro then está retornando esse json
    .then(pokemons => pokemons.map(pokeApi.getPokemonDetail))
    .then(detailRequest => Promise.all(detailRequest))
    .then(pokemonsDetail => pokemonsDetail)
}
