import { 
    inicializarNavegacaoHeader, 
    configurarTodosOsProdutos, 
    carregarCategorias, 
    carregarProdutos, 
    inicializarBotaoRodape 
} from './Navigation/navigation.js';

document.addEventListener('DOMContentLoaded', async () => {
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    inicializarNavegacaoHeader();
    configurarTodosOsProdutos();
    await carregarCategorias();
    await carregarProdutos('all');
    inicializarBotaoRodape();
});