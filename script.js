// script.js
// This JS file will dynamically populate the Sylhet travel site sections.
document.addEventListener('DOMContentLoaded', function() {
    // Gallery
    const galleryImgs = [
        'https://upload.wikimedia.org/wikipedia/commons/a/a3/Sylhet_tea_garden.jpg',
        'https://upload.wikimedia.org/wikipedia/commons/c/c8/Ratargul_Swamp_Forest_Sylhet.jpg',
        'https://upload.wikimedia.org/wikipedia/commons/9/9f/Jaflong_Sylhet_Bangladesh_20.jpg',
        'https://upload.wikimedia.org/wikipedia/commons/b/bc/Lalakhal_Sylhet_Bangladesh_07.jpg',
        'https://upload.wikimedia.org/wikipedia/commons/a/ae/Sreemangal_Sylhet_Bangladesh_07.jpg'
    ];
    const galleryContainer = document.querySelector('.gallery-container');
    if (galleryContainer) {
        galleryImgs.forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = 'Beautiful Sylhet';
            galleryContainer.appendChild(img);
        });
    }
    // Map
    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
        mapContainer.innerHTML = `<iframe src="https://www.google.com/maps/d/embed?mid=17aQQhvHnItlF7wBpowknfBkphhI&hl=en" width="640" height="380" allowfullscreen></iframe>`;
    }
    // Restaurants/Cafes
    const restaurants = [
        { name: 'Panshi Restaurant', desc: 'Authentic Bangladeshi cuisine, famous for local fish.', url: 'https://goo.gl/maps/FHEpU6P1EnG2' },
        { name: 'Woondaal King Kebab', desc: 'Popular for kebabs and Indian food.', url: 'https://goo.gl/maps/dnwM4NSbDqP2' },
        { name: 'Kutum Bari', desc: 'Homestyle food, great ambiance.', url: 'https://goo.gl/maps/N5PSZPrYQBP2' },
        { name: 'Café La Vista', desc: 'Trendy cafe with coffee and pastries.', url: 'https://goo.gl/maps/6Tj8Denn9e22' }
    ];
    const restList = document.querySelector('.restaurants-list');
    if (restList) {
        restaurants.forEach(r => {
            const div = document.createElement('div');
            div.className = 'restaurant-item';
            div.innerHTML = `<h3><a href="${r.url}" target="_blank">${r.name}</a></h3><p>${r.desc}</p>`;
            restList.appendChild(div);
        });
    }
    // Activities/Attractions
    const activities = [
        { title: 'Ratargul Swamp Forest', desc: 'Boat rides through the only swamp forest in Bangladesh.' },
        { title: 'Jaflong', desc: 'Stunning mountain views, river boating, Khasi villages.' },
        { title: 'Lalakhal', desc: 'Crystal-clear blue water and boat trips.' },
        { title: 'Srimangal', desc: 'World renowned tea gardens and Lawachara jungle.' },
        { title: 'Madhabkunda Waterfall', desc: 'Bangladesh’s largest waterfall.' }
    ];
    const actList = document.querySelector('.activities-list');
    if (actList) {
        activities.forEach(a => {
            const div = document.createElement('div');
            div.className = 'activity-item';
            div.innerHTML = `<h3>${a.title}</h3><p>${a.desc}</p>`;
            actList.appendChild(div);
        });
    }
});
