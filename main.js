const botonBuscar = document.getElementById("botonBuscar");
const inputNombre = document.getElementById("nombre");
const id = document.getElementById("id");
const imagenFDefault = document.getElementById("imagenFDefault");
const imagenBDefault = document.getElementById("imagenBDefault");
const imagenFShiny = document.getElementById("imagenFShiny");
const imagenBShiny = document.getElementById("imagenBShiny");
const imagenFDWorld = document.getElementById("imagenFDWorld");
const listaStats = document.getElementById("listaStats");

async function buscarPokemon(){ //async es para algo similar a await
    const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/" + inputNombre.value); //await es como para que espere a que se le brinde la información porque, al ser un servidor en línea, dependemos de este para la velocidad de respueta 
    const infoPokemon = await respuesta.json();

    //poner el id dentro del párrafo llamado id
    id.innerText = infoPokemon.id;

    //imagenDefault 
    imagenFDefault.src = infoPokemon.sprites.other.showdown.front_default;

    //imagenBDefault
    imagenBDefault.src = infoPokemon.sprites.other.showdown.back_default;

    //imagenShiny
    imagenFShiny.src = infoPokemon.sprites.other.showdown.front_shiny;

    //imagenBShiby
    imagenBShiny.src = infoPokemon.sprites.other.showdown.back_shiny;

    //imagenFDWolrd
    imagenFDWorld.src = infoPokemon.sprites.other.dream_world.front_default; 

    //stats
    listaStats.innerHTML = ""; // Limpia las estadísticas anteriores
    infoPokemon.stats.forEach(s => {
        const item = document.createElement("li");
        item.innerText = `${s.stat.name}: ${s.base_stat}`;
        listaStats.appendChild(item);
});;
} 

botonBuscar.addEventListener("click", e => {
    e.preventDefault();
    buscarPokemon();
});