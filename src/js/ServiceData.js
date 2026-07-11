const services = [
    {
        titulo: 'Guía de Viaje',
        descripcion: 'Destinos, rutas y restaurantes.',
        url: '#',
        imagen: '/src/img/camino.png'
    },

    {
        titulo: 'Taller',
        descripcion: 'Contamos con repuestos y mantenimiento.',
        url: '#',
        imagen: '/src/img/ayuda-mecanico.png'
    },

    {
        titulo: 'Equipamiento',
        descripcion: 'Botas, guantes y cascos.',
        url: '#',
        imagen: '/src/img/Persona.png'
    }
];

function createCard(service) {
    return `
        <article class="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row items-center">
            <div class="card-body p-4 flex-1">
                <h3 class="text-xl font-semibold mb-2">${service.titulo}</h3>
                <p class="text-gray-600">${service.descripcion}</p>
                <a href="${service.url}" data-service="${service.titulo}" class="services-info inline-block mt-4 px-3 py-2 bg-sky-100/90 text-gray-800 rounded-md hover:bg-sky-100">Ver información</a>
            </div>
            <div class="w-full md:w-1/3 p-1 flex justify-center items-center">
                <img src="${service.imagen}" alt="${service.titulo}" class="w-full h-auto max-h-56 md:max-h-48 object-contain rounded-md">
            </div>
        </article>
    `;
}

function renderServices() {
    const container = document.getElementById('services-container');
    container.innerHTML = services.map(createCard).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    renderServices();

    document.querySelectorAll('.services-info').forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const title = button.getAttribute('data-service');
            const service = services.find(s => s.titulo === title);
            console.log(service);
            if (service) alert(`Más información sobre ${service.titulo}`);
        });
    });
});