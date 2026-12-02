import { buscarCategoriasAPI, buscarProdutosAPI } from '../Api/FakeStoreAPI.js';
import { exibirProdutos } from '../Components/productCard.js';
import { traduzirCategoria } from '../Utils/formatters.js';

export function inicializarNavegacaoHeader() {
    const itensNavegacaoHeader = document.querySelectorAll('.nav-item-header');

    itensNavegacaoHeader.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            itensNavegacaoHeader.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

export function configurarTodosOsProdutos() {
    const botaoTodosProdutos = document.querySelector('.nav-item[data-category="all"]');

    if (botaoTodosProdutos) {
        botaoTodosProdutos.addEventListener('click', (e) => {
            e.preventDefault();

            document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
            botaoTodosProdutos.classList.add('active');

            carregarProdutos('all');
        });
    }
}

export async function carregarCategorias() {
    try {
        const categorias = await buscarCategoriasAPI();
        const conteinerNavegacao = document.getElementById('categories-nav');

        const linksDinamicos = conteinerNavegacao.querySelectorAll('.nav-item:not([data-category="all"])');
        linksDinamicos.forEach(link => link.remove());

        categorias.forEach(categoria => {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-item';
            link.dataset.category = categoria;
            link.textContent = traduzirCategoria(categoria);

            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
                link.classList.add('active');
                carregarProdutos(categoria);
            });

            conteinerNavegacao.appendChild(link);
        });
    } catch (erro) {
        console.error('Erro ao carregar categorias:', erro);
    }
}

export async function carregarProdutos(categoria) {
    const gradeProdutos = document.getElementById('products-grid');
    gradeProdutos.innerHTML = '<div class="loading">Carregando produtos...</div>';

    try {
        const produtos = await buscarProdutosAPI(categoria);
        exibirProdutos(produtos);
    } catch (erro) {
        gradeProdutos.innerHTML = '<div class="loading">Erro ao carregar os produtos. Tente novamente.</div>';
    }
}

export function inicializarBotaoRodape() {
    const botaoRodapeInicio = document.getElementById('btn-footer-home');
    if (botaoRodapeInicio) {
        botaoRodapeInicio.addEventListener('click', (e) => {
            e.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

            const navegacaoTodosProdutos = document.querySelector('.nav-item[data-category="all"]');
            if (navegacaoTodosProdutos) {
                document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
                navegacaoTodosProdutos.classList.add('active');

                carregarProdutos('all');
            }
        });
    }
}