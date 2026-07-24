const pokemonList = document.getElementById('pokemonOL');
const loadButton = document.getElementById('loadMoreButton');
const limit = 5;
let offset = 0;


function loadPokemonItens(offset, limit){

    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
    
    const newHtml = pokemons.map((pokemon) => 

                 `
                <li id="pokemonOL" class="pokemon ${pokemon.type}"  onclick="openDetails(${pokemon.number})">

                    <span class="number">#${pokemon.number}</span>
                    <span class="name">${pokemon.name}</span>
                    
                    <div class="detail">
                        
                        <ol class="types">
                            ${pokemon.types.map((type) => `<li class="type ${type}" >${type}</li>`).join('')}
                        </ol>

                        <img src= ${pokemon.photo} alt= ${pokemon.name}>

                    </div>

                </li>

                `).join('')

    pokemonList.innerHTML += newHtml

    })
}


loadPokemonItens(offset, limit)

loadButton.addEventListener('click', () => {
    offset += limit
    loadPokemonItens(offset, limit)
})

function openDetails(id) {
    window.location.href = `details.html?id=${id}`;
}

