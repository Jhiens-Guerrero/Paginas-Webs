function showFlowers(type) {
    const container = document.getElementById("flowersContainer");
    container.innerHTML = ""; // Limpiar contenido anterior

    let images = [];

    if(type === 'girasoles') {
        images = [
            "Girasoles.png"
            
        ];
    } else if(type === 'tulipanes') {
        images = [
            "tulipanes.jpg"
        ];
    }

    images.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        container.appendChild(img);
    });

    if(type === 'girasoles') {
        const text = document.createElement("p");
        text.textContent = "Que estas flores amarillas iluminen tu día, tanto como lo haces tú en mi vida 🌻";
        text.style.fontSize = "20px";
        text.style.color = "#ff8c00";
        text.style.marginTop = "20px";
        container.appendChild(text);
    }

    if(type === 'tulipanes') {
        const text = document.createElement("p");
        text.textContent = "Quisiera que estas flores pudieran hablar y contarte cuánto te extraño y te amo 🌷";
        text.style.fontSize = "20px";
        text.style.color = "#ff1493";
        text.style.marginTop = "20px";
        container.appendChild(text);
    }


    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}
