const planets = [
    {
        "name": "Mercury",
        "short_description": "The swiftest planet.",
        "image_url": "mercury.webp"
    },
    {
        "name": "Venus",
        "short_description": "Earth's superheated twin sister.",
        "image_url": "venus.webp"
    },
    {
        "name": "Earth",
        "short_description": "Our homeworld.",
        "image_url": "earth.gif"
    },
    {
        "name": "Mars",
        "short_description": "The Res Planet",
        "image_url": "mars.webp"
    },
    {
        "name": "Jupiter",
        "short_description": "King of the planets.",
        "image_url": "jupiter.webp"
    },
    {
        "name": "Saturn",
        "short_description": "Jewel of the solar system.",
        "image_url": "saturn.gif"
    },
    {
        "name": "Uranus",
        "short_description": "The ice giant.",
        "image_url": "uranus.webp"
    },
    {
        "name": "Neptune",
        "short_description": "The farthest planet in our solar system.",
        "image_url": "neptune.webp"
    }
]

document.addEventListener('DOMContentLoaded', () => {
    for (let i = 0; i < planets.length; i++) {
        console.log(planets[i].name); // Debugging line
        document.getElementById("planet_details").innerHTML += `<div class="detail glow-effect">
        <img src="./images/planets/${planets[i].image_url}" alt="${planets[i].name}"></img>
        <div class="text">
            <span>${planets[i].name}</span>
            <p>${planets[i].short_description}</p>
        </div>
    </div>`
    }
});


document.getElementById("year").innerHTML = new Date().getFullYear().toString()


document.querySelectorAll('a').forEach(a=>{
    if(a.href.includes('#')){
        a.href = location.href.includes("index.html")?location.href.split('index.html').join("pages/error.html"):location.href+"/pages/error.html"
    }
})