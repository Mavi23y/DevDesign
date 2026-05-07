// 1. Funções de controle do Modal
function abrirModal() {
    document.getElementById("modalLogin").style.display = "block";
}

function fecharModal() {
    document.getElementById("modalLogin").style.display = "none";
}

// 2. Função para sair 
function logout() {
    localStorage.removeItem('usuarioLogado');
    window.location.reload();
}

// 3. Função para atualizar o site com os dados do usuário
function atualizarInterface(user) {
    if (!user) return;
    
    // Atualiza os nomes nos IDs 
    document.getElementById('EcoTitulo').innerText = user.nome;
    document.getElementById('EcoMbaixo').innerText = user.nome;
    
    // Atualiza o contador de cores salvas
    if (document.getElementById('NumA')) {
        document.getElementById('NumA').innerText = user.total_cores || 0;
    }

    // Atualiza a imagem do perfil (troca o logo pela foto)
    const fotoPerfil = document.getElementById('logoImg');
    if (fotoPerfil && user.url_imagem) {
        fotoPerfil.src = `img/${user.url_imagem}`;
        fotoPerfil.style.borderRadius = "50%";
        fotoPerfil.style.objectFit = "cover";
    }
// mostra o botão de criar atividade
    const btnCriar = document.getElementById('btnatvd');
    if (btnCriar) {
        btnCriar.style.display = "block"; 
        btnCriar.disabled = false;
    }

    // Transforma o botão de "Login" em botão de "Sair"
    const btnLogin = document.getElementById('btnLogin');
    if (btnLogin) {
        btnLogin.innerText = "Sair";
        btnLogin.onclick = logout; 
        btnLogin.style.backgroundColor = "#ff4d4d"; 
    }
    
}

// 4. Lógica principal ao carregar a página
window.onload = () => {
    const formLogin = document.getElementById('formLogin');

    // Tenta recuperar o usuário do localStorage 
    const logado = localStorage.getItem('usuarioLogado');
    if (logado) {
        atualizarInterface(JSON.parse(logado));
    }

    // Envio do formulário de login
    if (formLogin) {
        formLogin.addEventListener('submit', async (event) => {
            event.preventDefault(); 

            const email = document.getElementById('loginEmail').value;
            const senha = document.getElementById('loginSenha').value;

            try {
                const res = await fetch('http://localhost:3000/usuarios/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, senha })
                });

                const data = await res.json();

                if (res.ok) {
                    
                    localStorage.setItem('usuarioLogado', JSON.stringify(data.usuario));
                    atualizarInterface(data.usuario);
                    fecharModal();
                    alert("Bem-vindo, " + data.usuario.nome);
                } else {
                    alert(data.mensagem);
                }
            } catch (error) {
                console.error("Erro na conexão:", error);
                alert("Erro ao conectar com o servidor!");
            }
        });
    }
};


// criar card de atividade

function abrirModalCriar() {
    document.getElementById("modalCriar").style.display = "block";
}

function fecharModalCriar() {
    document.getElementById("modalCriar").style.display = "none";
}

// botão "Criar" para abrir o modal
const btnCriar = document.getElementById('btnatvd');
if (btnCriar) {
    btnCriar.onclick = abrirModalCriar;
}

// salvar a cor e gerar o card
const formCriarCor = document.getElementById('formCriarCor');
if (formCriarCor) {
    formCriarCor.addEventListener('submit', (event) => {
        event.preventDefault();

        const nome = document.getElementById('nomeCor').value;
        const hex = document.getElementById('hexCor').value;
        const rgb = document.getElementById('rgbCor').value;

        // função que cria o card visualmente
        adicionarCardNaTela(nome, hex, rgb);

        // Limpa o formulário e fecha
        formCriarCor.reset();
        fecharModalCriar();
    });
}

function adicionarCardNaTela(nome, hex, rgb) {
    const containerPai = document.getElementById('Dmeio');

    const novoCard = document.createElement('div');
    novoCard.className = 'card-container';

    // Pegamos a data atual formatada
    const dataAtual = new Date().toLocaleDateString('pt-BR');
    const horaAtual = new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'});

    novoCard.innerHTML = `
        <div class="cardD">
            <div class="userS">
                <div class="image">
                    <div style="background-color: ${hex}; width: 90%; height: 60px; border-radius: 50%;"></div>
                </div>
                <div class="user-name">Cor ${nome}</div>
            </div>
            <div class="tipo-central">TIPO</div>
            <div class="timestamp">${horaAtual} - ${dataAtual}</div>
        </div>

        <div class="card-footer-inner">
            <div class="info-group">
                <div class="info-item"><span>Nome</span>${nome}</div>
                <div class="info-item"><span>Código hexadecimal</span>${hex}</div>
                <div class="info-item"><span>RGB</span>${rgb}</div>
            </div>
            <div class="stats-group">
                <div class="stat-item">
                    <img class="iconsInt" src="icon/coracao.svg" alt=""><p>0</p>
                </div>
                <div class="stat-item">
                    <img class="iconsInt" src="icon/comentario.svg" alt=""><p>0</p>
                </div>
            </div>
        </div>
    `;

    // Adiciona no topo da lista
    containerPai.prepend(novoCard);
}

