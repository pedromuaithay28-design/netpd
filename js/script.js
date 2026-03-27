const toggle = document.getElementById('theme-toggle');
const body = document.body;

// Carregar tema salvo
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.classList.add(savedTheme);
    updateToggleIcon(savedTheme);
}

// Alternar tema
toggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const currentTheme = body.classList.contains('light-mode') ? 'light-mode' : '';
    localStorage.setItem('theme', currentTheme);
    updateToggleIcon(currentTheme);
});

function updateToggleIcon(theme) {
    toggle.textContent = theme === 'light-mode' ? '☀️' : '🌙';
}

// Seleção de perfil na página inicial
function setActiveProfile(profileCard) {
    const nomeElement = profileCard.querySelector('figcaption');
    const imagemElement = profileCard.querySelector('img');

    const nome = nomeElement ? nomeElement.textContent.trim() : 'Usuário';
    const imagem = imagemElement ? imagemElement.src : '';

    localStorage.setItem('perfilAtivoNome', nome);
    localStorage.setItem('perfilAtivoImagem', imagem);

    window.location.href = 'catalogo/catalogo.html';
}

function attachProfileSelection() {
    const profileCards = document.querySelectorAll('.profile');

    if (profileCards.length === 0) return;

    profileCards.forEach((card) => {
        card.addEventListener('click', () => setActiveProfile(card));

        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setActiveProfile(card);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', attachProfileSelection);