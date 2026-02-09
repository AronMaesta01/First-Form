
const formConta = document.getElementById("formConta");
const lista = document.getElementById("listaContas");


function buscarContas() {
    return JSON.parse(localStorage.getItem("contas")) || [];
}


function salvarContas(contas) {
    localStorage.setItem("contas", JSON.stringify(contas));
}


function listarContas() {
    const contas = buscarContas();
    lista.innerHTML = "";

    contas.forEach((conta) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${conta.nome} - ${conta.email}
        `;
        lista.appendChild(li);
    });
}


formConta.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const contas = buscarContas();

    contas.push({ nome, email });
    salvarContas(contas);

    formConta.reset();
    listarContas();
});


listarContas();
