let listaDeAmigos = [];

function adicionarAmigo() {
    let nomeDoAmigo = document.getElementById('amigo').value.toLowerCase().trim();

    if (nomeDoAmigo === '') {
        alert('O campo "nome" não pode estar vazio.');
        return;
    }

    if (listaDeAmigos.includes(nomeDoAmigo)) {
        alert('Participante já está na lista!');
        return;
    }

    listaDeAmigos.push(nomeDoAmigo);
    console.log(listaDeAmigos);

    limparCampo();
    atualizaEExibeListaDeParticipantes();
}

function limparCampo() {
    let nomeDoAmigo = document.getElementById('amigo');
    nomeDoAmigo.value = '';
}

function atualizaEExibeListaDeParticipantes() {
    let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = '';
    
    listaDeAmigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

function sortearAmigo() {
    if (listaDeAmigos.length === 0) {
        alert('A lista de amigos está vazia!');
        return;
    }

    let indiceSorteado = Math.floor(Math.random() * listaDeAmigos.length);
    let vencedor = listaDeAmigos[indiceSorteado];

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `Vencedor: <strong>${vencedor}</strong>`;
}