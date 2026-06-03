document.addEventListener("DOMContentLoaded", function() {

    // ==========================================================================
    // 1. GERENCIAMENTO DE ACESSIBILIDADE (Fonte & Contraste)
    // ==========================================================================
    let currentFontSize = 16;
    const bodyEl = document.body;
    
    document.getElementById("btn-font-increase").addEventListener("click", () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            bodyEl.style.fontSize = currentFontSize + "px";
        }
    });

    document.getElementById("btn-font-decrease").addEventListener("click", () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            bodyEl.style.fontSize = currentFontSize + "px";
        }
    });

    document.getElementById("btn-contrast").addEventListener("click", () => {
        bodyEl.classList.toggle("high-contrast");
    });

    // ==========================================================================
    // 2. COMPONENTE DINÂMICO: Carrossel renderizado via Objeto de Dados
    // ==========================================================================
    const solucoesDados = [
        {
            titulo: "Análise Digital do Solo",
            descricao: "Mapeamento via satélite das variações de nutrientes agrícolas nas áreas cultivadas de Reserva do Iguaçu, minimizando o desperdício de adubos."
        },
        {
            titulo: "Sistemas Agroflorestais",
            descricao: "Integração planejada de lavoura com faixas de Araucárias e mata nativa protegida, criando barreiras ecológicas contra pragas."
        },
        {
            titulo: "Sensores Hidrológicos",
            descricao: "Monitoramento em tempo real do escoamento e da umidade das microbacias para evitar contaminações acidentais e assoreamentos."
        },
        {
            titulo: "Tratamento de Efluentes",
            descricao: "Pequenas estações de contenção biológica para propriedades de pecuária leiteira locais, reaproveitando resíduos orgânicos biofertilizantes."
        }
    ];

    const track = document.getElementById("carousel-track");
    
    solucoesDados.forEach(item => {
        const slide = document.createElement("div");
        slide.classList.add("carousel-item");
        slide.innerHTML = `
            <h3>${item.titulo}</h3>
            <p>${item.descricao}</p>
        `;
        track.appendChild(slide);
    });

    // Controle de Navegação do Carrossel
    let index = 0;
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    
    function updateCarouselPosition() {
        const itemWidth = document.querySelector(".carousel-item").getBoundingClientRect().width + 24;
        track.style.transform = `translateX(${-index * itemWidth}px)`;
    }

    nextBtn.addEventListener("click", () => {
        const maxItems = solucoesDados.length;
        const visibleItems = window.innerWidth >= 1024 ? 3 : (window.innerWidth >= 768 ? 2 : 1);
        if (index < maxItems - visibleItems) {
            index++;
            updateCarouselPosition();
        } else {
            index = 0; // Loop de retorno
            updateCarouselPosition();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (index > 0) {
            index--;
            updateCarouselPosition();
        }
    });

    window.addEventListener("resize", () => {
        index = 0;
        updateCarouselPosition();
    });

    // ==========================================================================
    // 3. COMPONENTE DINÂMICO: Acordeão de FAQ renderizado via Objeto de Dados
    // ==========================================================================
    const faqDados = [
        {
            pergunta: "Como balancear alta produção de grãos com sustentabilidade?",
            resposta: "Utilizando tecnologias de agricultura de precisão. Sensores e mapeamentos digitais permitem identificar a quantidade exata de recursos necessários por metro quadrado, evitando superdosagens que prejudicam o lençol freático reservense."
        },
        {
            pergunta: "Por que focar nos mananciais e rios de Reserva do Iguaçu?",
            resposta: "O município está estrategicamente posicionado próximo a grandes bacias fluviais e usinas. Proteger as margens com matas ciliares e controlar o escoamento agrícola previne o assoreamento e mantém a sustentabilidade hídrica de toda a região."
        },
        {
            pergunta: "O pequeno produtor local consegue aplicar essas soluções?",
            resposta: "Sim. O conceito de educação digital foca em democratizar dados públicos de satélites e técnicas de baixo custo, como a rotação de culturas e compostagem cooperativa."
        }
    ];

    const accordionContainer = document.getElementById("faq-accordion");

    faqDados.forEach((faq, idx) => {
        const item = document.createElement("div");
        item.classList.add("accordion-item");

        item.innerHTML = `
            <button class="accordion-header" aria-expanded="false" data-target="content-${idx}">
                ${faq.pergunta}
                <span class="icon">&#9662;</span>
            </button>
            <div id="content-${idx}" class="accordion-content">
                <p style="padding: 20px 0;">${faq.resposta}</p>
            </div>
        `;
        accordionContainer.appendChild(item);
    });

    // Lógica de Ativação do Acordeão
    const headers = document.querySelectorAll(".accordion-header");
    
    headers.forEach(header => {
        header.addEventListener("click", function() {
            const content = this.nextElementSibling;
            const isOpen = this.getAttribute("aria-expanded") === "true";
            
            // Fecha todos antes de abrir o atual
            headers.forEach(h => {
                h.setAttribute("aria-expanded", "false");
                h.nextElementSibling.style.maxHeight = null;
            });

            if (!isOpen) {
                this.setAttribute("aria-expanded", "true");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});