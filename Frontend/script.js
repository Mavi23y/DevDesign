// 1. Funções de controle do Modal
function abrirModal() {
    document.getElementById("modalLogin").style.display = "block";
}

function fecharModal() {
    document.getElementById("modalLogin").style.display = "none";
}

// 2. Função para sair (Logout) - Deve ficar fora de tudo para ser acessível
function logout() {
    localStorage.removeItem('usuarioLogado');
    window.location.reload();
}

// 3. Função para atualizar a cara do site com os dados do usuário
function atualizarInterface(user) {
    if (!user) return;
    
    // Atualiza os nomes nos IDs que você criou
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

    // Transforma o botão de "Login" em botão de "Sair"
    const btnLogin = document.getElementById('btnLogin');
    if (btnLogin) {
        btnLogin.innerText = "Sair";
        btnLogin.onclick = logout; // Atribui a função de logout
        btnLogin.style.backgroundColor = "#ff4d4d"; // Cor vermelha para destaque
    }
}

// 4. Lógica principal ao carregar a página
window.onload = () => {
    const formLogin = document.getElementById('formLogin');

    // Tenta recuperar o usuário do localStorage (caso ele já tenha logado antes)
    const logado = localStorage.getItem('usuarioLogado');
    if (logado) {
        atualizarInterface(JSON.parse(logado));
    }

    // Configura o envio do formulário de login
    if (formLogin) {
        formLogin.addEventListener('submit', async (event) => {
            event.preventDefault(); // Não deixa a página recarregar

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
                    // Salva os dados no navegador e atualiza a tela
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