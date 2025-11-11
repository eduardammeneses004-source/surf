const slides = [
    {
        title: 'HTLV - Linha de Cuidados',
        content: 'Uma abordagem integral para o manejo do paciente',
    },
    {
        title: 'Introdução',
        content: 'O que é o HTLV? Epidemiologia e formas de transmissão.',
    },
    {
        title: 'Desenvolvimento',
        content: 'Diagnóstico, manejo clínico, e acompanhamento multidisciplinar.',
    },
    {
        title: 'Conclusão',
        content: 'Desafios, perspectivas futuras e a importância do cuidado contínuo.',
    },
];

let currentSlide = 0;

function showSlide(index) {
    const presentation = document.getElementById('presentation');
    presentation.innerHTML = ''; // Limpa o slide anterior

    const slideData = slides[index];

    const slideElement = document.createElement('div');
    slideElement.className = 'slide active';

    const title = document.createElement('h1');
    title.textContent = slideData.title;

    const content = document.createElement('p');
    content.textContent = slideData.content;

    slideElement.appendChild(title);
    slideElement.appendChild(content);

    presentation.appendChild(slideElement);

    currentSlide = index;
}

document.getElementById('next').addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
        showSlide(currentSlide + 1);
    }
});

document.getElementById('prev').addEventListener('click', () => {
    if (currentSlide > 0) {
        showSlide(currentSlide - 1);
    }
});

// Mostra o primeiro slide inicialmente
showSlide(0);