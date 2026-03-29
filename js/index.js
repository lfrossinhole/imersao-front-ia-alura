document.addEventListener('DOMContentLoaded', () => {
    const profileItems = document.querySelectorAll('.profiles .profile');

    profileItems.forEach(item => {
        const link = item.querySelector('a');
        const img = item.querySelector('img');
        const nameEl = item.querySelector('p');

        if (!link || !img || !nameEl) return;

        // Salva no localStorage quando o usuário clicar no link/imagen do perfil
        link.addEventListener('click', () => {
            try {
                localStorage.setItem('perfilAtivoNome', nameEl.textContent.trim());
                localStorage.setItem('perfilAtivoImagem', img.src);
            } catch (err) {
                // se localStorage não estiver disponível, não fazemos nada além de permitir a navegação
                console.warn('Não foi possível salvar o perfil ativo:', err);
            }
        });

        // Também suportar ativação via teclado (Enter) quando o link estiver em foco
        link.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                try {
                    localStorage.setItem('perfilAtivoNome', nameEl.textContent.trim());
                    localStorage.setItem('perfilAtivoImagem', img.src);
                } catch (err) {
                    console.warn('Não foi possível salvar o perfil ativo:', err);
                }
            }
        });
    });
});
