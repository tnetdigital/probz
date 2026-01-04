// Atualizar data atual
document.addEventListener('DOMContentLoaded', function() {
    const dateElement = document.getElementById('current-date');
    const now = new Date();
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    dateElement.textContent = now.toLocaleDateString('pt-BR', options);

    // Botão de teste interativo
    const testButton = document.getElementById('test-button');
    const testResult = document.getElementById('test-result');
    let clickCount = 0;

    testButton.addEventListener('click', function() {
        clickCount++;
        const messages = [
            '✅ Teste bem-sucedido!',
            '🎉 Funcionando perfeitamente!',
            '⚡ Sistema operacional!',
            '🚀 Tudo pronto para uso!',
            '💯 Excelente! Tudo funcionando!'
        ];

        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        testResult.textContent = `${randomMessage} (Clique #${clickCount})`;

        // Animação
        testResult.style.opacity = '0';
        setTimeout(() => {
            testResult.style.transition = 'opacity 0.5s';
            testResult.style.opacity = '1';
        }, 100);
    });

    // Log de inicialização
    console.log('🚀 Probz inicializado com sucesso!');
    console.log('📅 Data:', now.toLocaleString('pt-BR'));
    console.log('🌐 Ambiente: Local');
});

// Função para verificar status
function checkStatus() {
    const statusText = document.getElementById('status-text');
    const isOnline = navigator.onLine;

    if (isOnline) {
        statusText.textContent = 'Online e Funcionando';
        statusText.style.color = '#10b981';
    } else {
        statusText.textContent = 'Modo Offline';
        statusText.style.color = '#f59e0b';
    }
}

// Verificar status de conexão
window.addEventListener('online', checkStatus);
window.addEventListener('offline', checkStatus);
