const pokemonsList = document.getElementById("pokemonList")
const loadMoreButton = document.getElementById("loadMore")
let offset = 0
const limit = 10
const limitRange = 11

function convertPokemonToHtml(pokemon) {
    return `
        <li class="pokemon ${pokemon.type}">
                <span class="number">#${pokemon.number}</span>
                <span class="name">${pokemon.name}</span>

                <div class="detail">
                    <ol class="types">
                        ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join("")}
                    </ol>

                    <img src="${pokemon.image}" alt="${pokemon.name}">
                </div>
            </li>
    `
}

function LoadMorePokemons(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
    const newList = pokemons.map(convertPokemonToHtml).join("")
    pokemonsList.innerHTML += newList
})
}

LoadMorePokemons(offset, limit)

const eventListener = loadMoreButton.addEventListener("click", () => {
    if (offset + limit > limitRange) {
        // logica pra deletar button: loadMorebutton.parentElement.removeChild(loadMorebutton)
    }
    offset += limit
    console.log(offset);
    LoadMorePokemons(offset, limit)
}) 
