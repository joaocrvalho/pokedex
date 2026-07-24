const detalhe = document.getElementById("detalhe");

const params = new URLSearchParams(window.location.search);
const pokeID = params.get("id");

pokeApi.getPokemonById(pokeID).then((pokemon) => {

    detalhe.innerHTML = `
        <div class="pokemonInfo ${pokemon.type}" >
            <span id="pokemonName">${pokemon.name}</span>
            <span id="pokemonNumber">#${pokemon.number}</span>
        </div>

        <div class="photo">
            <img src="${pokemon.photo}" alt="${pokemon.name}">
        </div>

        <div id="titleDetails"">Atributos base</div>

        <div class="detalhes">
            <span>HP: ${pokemon.hp}</span>
            <span>Ataque: ${pokemon.attack}</span>
            <span>Defesa: ${pokemon.defense}</span>
            <span>Ataque Especial: ${pokemon.sa}</span>
            <span>Defesa Especial: ${pokemon.sd}</span>
            <span>Velocidade: ${pokemon.speed}</span>
        </div>
    `;
});