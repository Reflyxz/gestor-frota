class Carro {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    buzinar() {
        alert(`${this.modelo} está buzinando: BEEP BEEP!`);
    }
}

function atualizarPreview() {
    const marca = document.getElementById("marca").value;
    document.getElementById("preview").innerText = `Preview da marca: ${marca}`;
}

function fabricarCarro() {
    const marca = document.getElementById("marca").value;
    const modelo = document.getElementById("modelo").value;
    const ano = Number(document.getElementById("ano").value);

    if (marca === "" || modelo === "" || ano === 0) {
        alert("Preencha todos os campos antes de fabricar o carro.");
        return;
    }

    const novoCarro = new Carro(marca, modelo, ano);

    const patio = document.getElementById("patio");

    const card = document.createElement("div");
    card.classList.add("carro-card");

    card.innerHTML = `
        <h3>${novoCarro.modelo}</h3>
        <p><strong>Marca:</strong> ${novoCarro.marca}</p>
        <p><strong>Ano:</strong> ${novoCarro.ano}</p>
        <small>Clique para buzinar</small>
    `;

    card.onclick = function() {
        novoCarro.buzinar();
    };

    card.onmouseover = function() {
        card.style.backgroundColor = "#dbeafe";
    };

    card.onmouseout = function() {
        card.style.backgroundColor = "#f3f4f6";
    };

    patio.appendChild(card);

    document.getElementById("marca").value = "";
    document.getElementById("modelo").value = "";
    document.getElementById("ano").value = "";
    document.getElementById("preview").innerText = "Preview da marca: ";
}
