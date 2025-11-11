let contador = 0;
let input = document.getElementById('inputTarefa');
let btnAdd = document.getElementById('btn-add');
let main = document.getElementById('areaLista');

function addTarefa() {
    let valorInput = input.value;

    if (valorInput.trim() !== "") {

        ++contador;


        let novoItem = `
        <div id="${contador}" class="item">
            <div onclick="marcarTarefa(${contador})" class="item-icone">
                <i id="icone_${contador}" class="mdi mdi-circle-outline"></i>
            </div>
            <div onclick="marcarTarefa(${contador})" class="item-nome">
                ${valorInput}
            </div>

            <div class="item-botao">
                
                <button onclick="editarTarefa(${contador})" class="edit">
                    <i class="mdi mdi-pencil"></i> Editar
                </button>

            <div class="item-botao">
                <button onclick="deletar(${contador})" class="delete">
                    <i class="mdi mdi-delete"></i> Deletar
                </button>
            </div>
        </div>`;

        // Adicionar o novo item no main
        main.innerHTML += novoItem;

        // Limpar o input e focar nele
        input.value = "";
        input.focus();
    }
}

function editarTarefa(id) {
    var item = document.getElementById(id);
    
    var nomeTarefa = item.querySelector('.item-nome');

    var textoAtual = nomeTarefa.innerText;

    var novoTexto = prompt("Editar tarefa:", textoAtual);

    if (novoTexto !== null && novoTexto.trim() !== "") {
        nomeTarefa.innerText = novoTexto;
    }
}
function deletar(id) {
    var tarefa = document.getElementById(id);
    tarefa.remove();
}

function marcarTarefa(id) {
    var item = document.getElementById(id);
    var icone = document.getElementById('icone_' + id);


    if (item.classList.contains('clicado')) {

        item.classList.remove('clicado');
        
        icone.classList.remove('mdi-check-circle');
        icone.classList.add('mdi-circle-outline');

        
    } else {
        item.classList.add('clicado');

        icone.classList.remove('mdi-circle-outline');
        icone.classList.add('mdi-check-circle');

        main.appendChild(item);
    }
}

input.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        btnAdd.click();
    }
});