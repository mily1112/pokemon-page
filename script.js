// Top 10 popular Pokémon IDs to fetch
const popularPokemonIds = [25, 6, 9, 3, 149, 65, 95, 76, 59, 131]; // Pikachu, Charizard, Blastoise, Venusaur, Dragonite, Alakazam, Machamp, Golem, Arcanine, Lapras

// Fetch Pokémon data and populate the grid
async function loadPokemon() {
    const pokemonGrid = document.getElementById('pokemonGrid');
    pokemonGrid.innerHTML = ''; // Clear existing content

    for (const id of popularPokemonIds) {
        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
            const pokemon = await response.json();

            // Create card element
            const card = document.createElement('div');
            card.className = 'pokemon-card';

            // Get the type
            const type = pokemon.types[0].type.name;

            // Get the image
            const image = pokemon.sprites.other['official-artwork'].front_default ||
                pokemon.sprites.front_default;

            // Build card HTML
            card.innerHTML = `
                <img src="${image}" alt="${pokemon.name}" class="pokemon-image" onerror="this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png'">
                <h3 class="pokemon-name">#${pokemon.id} ${pokemon.name}</h3>
                <span class="pokemon-type">${type}</span>
                <p class="pokemon-id">Height: ${pokemon.height * 10}cm | Weight: ${pokemon.weight / 10}kg</p>
            `;

            pokemonGrid.appendChild(card);
        } catch (error) {
            console.error(`Error loading Pokémon ${id}:`, error);
        }
    }
}

// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add click handlers for buttons
document.querySelector('.cta-button').addEventListener('click', function () {
    const pokedexSection = document.getElementById('pokedex');
    pokedexSection.scrollIntoView({ behavior: 'smooth' });
});

// Handle trainer button clicks
document.querySelectorAll('.trainer-btn').forEach(button => {
    button.addEventListener('click', function () {
        alert('Trainer profile loading feature coming soon!');
    });
});

// Handle battle button clicks
document.querySelectorAll('.battle-btn').forEach(button => {
    button.addEventListener('click', function () {
        alert('Battle arena feature coming soon!');
    });
});

// Handle newsletter form submission
document.querySelector('.newsletter-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    alert(`Thank you for subscribing with ${email}!`);
    this.reset();
});

// Add scroll animation for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'slideInLeft 0.8s ease';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.trainer-card, .battle-card, .news-card').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// Load Pokémon data when page loads
document.addEventListener('DOMContentLoaded', loadPokemon);

// Add some interactivity to pokemon cards
document.addEventListener('click', function (e) {
    if (e.target.closest('.pokemon-card')) {
        const card = e.target.closest('.pokemon-card');
        const pokemonName = card.querySelector('.pokemon-name').textContent;
        console.log(`Clicked on: ${pokemonName}`);
    }
});
