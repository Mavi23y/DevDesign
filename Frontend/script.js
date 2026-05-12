// 1. Funções de controle do Modal
function abrirModal() {
    document.getElementById("modalLogin").style.display = "block";
}

function fecharModal() {
    document.getElementById("modalLogin").style.display = "none";
}

function abrirModalCriar() {
    document.getElementById("modalCriar").style.display = "block";
}

function fecharModalCriar() {
    document.getElementById("modalCriar").style.display = "none";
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

    // Atualiza a imagem do perfil
    const fotoPerfil = document.getElementById('logoImg');
    if (fotoPerfil && user.url_imagem) {
        fotoPerfil.src = `img/${user.url_imagem}`;
        fotoPerfil.style.borderRadius = "50%";
        fotoPerfil.style.objectFit = "cover";
    }

    // Mostra o botão de criar atividade
    const btnCriar = document.getElementById('btnatvd');
    if (btnCriar) {
        btnCriar.style.display = "block"; 
        btnCriar.disabled = false;
        btnCriar.onclick = abrirModalCriar;
    }

    // Transforma o botão de "Login" em botão de "Sair"
    const btnLogin = document.getElementById('btnLogin');
    if (btnLogin) {
        btnLogin.innerText = "Sair";
        btnLogin.onclick = logout; 
        btnLogin.style.backgroundColor = "#ff4d4d"; 
    }
}

// 4. Buscar cores já existentes no Banco de Dados
async function carregarCoresDoBanco() {
    try {
        const res = await fetch('http://localhost:3000/cores');
        if (res.ok) {
            const cores = await res.json();
            // Limpa o container para não duplicar se a função for chamada de novo
            document.getElementById('Dmeio').innerHTML = '';
            cores.forEach(cor => {
                // Aqui usamos cor.hexadecimal porque é assim que vem do seu banco
                adicionarCardNaTela(cor.nome, cor.hexadecimal, cor.rgb, cor.data_hora);
            });
        }
    } catch (error) {
        console.error("Erro ao carregar:", error);
    }
}

// 5. Lógica principal ao carregar a página
window.onload = () => {
    const logado = localStorage.getItem('usuarioLogado');
    if (logado) {
        atualizarInterface(JSON.parse(logado));
    }

    carregarCoresDoBanco();

    // Evento de Login
    const formLogin = document.getElementById('formLogin');
    if (formLogin) {
        formLogin.addEventListener('submit', async (e) => {
            e.preventDefault();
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
                    // Recarrega as cores para garantir que pegamos as do usuário certo
                    carregarCoresDoBanco();
                } else { 
                    alert(data.mensagem); 
                }
            } catch { 
                alert("Erro de conexão!"); 
            }
        });
    }

    // Evento de Criar Nova Cor (Salvar no Banco)
    const formCriarCor = document.getElementById('formCriarCor');
    if (formCriarCor) {
        formCriarCor.addEventListener('submit', async (event) => {
            event.preventDefault();

            // 1. Pegar valores primeiro (Certifique-se que o ID no HTML seja 'hexadecimalCor')
            const nome = document.getElementById('nomeCor').value;
            const hexadecimal = document.getElementById('hexadecimalCor').value;
            const rgb = document.getElementById('rgbCor').value;
            
            const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
            // Usando usuarios_id para bater com a sua coluna do banco
            const usuarios_id = usuarioLogado ? usuarioLogado.id : null;

            // 2. Enviar para o banco
            try {
                const res = await fetch('http://localhost:3000/cores/cadastrar', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ nome, hexadecimal, rgb, usuarios_id })
                });

                if (res.ok) {
                    // 3. Adiciona na tela e limpa o form
                    adicionarCardNaTela(nome, hexadecimal, rgb); 
                    formCriarCor.reset();
                    fecharModalCriar();
                    alert("Cor salva com sucesso!");
                } else {
                    const errorData = await res.json();
                    alert("Erro ao salvar: " + (errorData.mensagem || "Erro no servidor"));
                }
            } catch (err) {
                console.error(err);
                alert("Servidor caiu ou erro de rede.");
            }
        });
    }
};

// 6. Função que cria o card visualmente
function adicionarCardNaTela(nome, hexadecimal, rgb, dataBanco = null) {
    const containerPai = document.getElementById('Dmeio');
    if (!containerPai) return;

    const novoCard = document.createElement('div');
    novoCard.className = 'card-container';

    // Se vier do banco, usa a data do banco. Se for novo, usa a hora agora.
    let dataTexto, horaTexto;
    
    if (dataBanco) {
        const d = new Date(dataBanco);
        dataTexto = d.toLocaleDateString('pt-BR');
        horaTexto = d.toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'});
    } else {
        dataTexto = new Date().toLocaleDateString('pt-BR');
        horaTexto = new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'});
    }

    novoCard.innerHTML = `
        <div class="cardD">
            <div class="userS">
                <div class="image">
                    <div style="background-color: ${hexadecimal}; width: 80px; height: 80px; border-radius: 50%; border: 1px solid #ddd;"></div>
                </div>
                <div class="user-name">Cor ${nome}</div>
            </div>
            <div class="tipo-central">COR</div>
            <div class="timestamp">${horaTexto} - ${dataTexto}</div>
        </div>

        <div class="card-footer-inner">
            <div class="info-group">
                <div class="info-item"><span>Nome</span>${nome}</div>
                <div class="info-item"><span>Código Hexadecimal</span>${hexadecimal}</div>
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

    containerPai.prepend(novoCard);
}