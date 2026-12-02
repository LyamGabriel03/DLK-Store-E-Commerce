import { TAXA_USD_PARA_BRL, formatarMoeda, traduzirCategoria } from '../Utils/formatters.js';

function gerarEstrelasAvaliacao(classificacao) {
    const estrelasPreenchidas = Math.round(classificacao);
    return '★'.repeat(estrelasPreenchidas) + '☆'.repeat(5 - estrelasPreenchidas);
}

function gerarOpcoesParcelamento(preco) {
    let opcoes = '';
    for (let i = 1; i <= 5; i++) {
        const valorParcela = preco / i;
        opcoes += `<option value="${i}">${i}x de ${formatarMoeda(valorParcela)} sem juros</option>`;
    }
    return opcoes;
}

let cartCount = 0;

function adicionarCarrinho() {
    cartCount++;
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        badge.textContent = cartCount;
    }
}

export function exibirProdutos(produtos) {
    const gradeProdutos = document.getElementById('products-grid');
    gradeProdutos.innerHTML = '';

    produtos.forEach(produto => {
        const precoBRL = produto.price * TAXA_USD_PARA_BRL;
        const cartaoProduto = document.createElement('div');
        cartaoProduto.className = 'product-card';

        cartaoProduto.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${produto.image}" alt="${produto.title}">
            </div>
            <span class="product-category">${traduzirCategoria(produto.category)}</span>
            <h3 class="product-title">${produto.title}</h3>
            
            <div class="product-rating">
                <span class="stars">${gerarEstrelasAvaliacao(produto.rating.rate)}</span>
                <span class="rating-count">(${produto.rating.count})</span>
            </div>

            <p class="product-description">${produto.description}</p>

            <div class="product-price-box">
                <div class="price-main">${formatarMoeda(precoBRL)}</div>
                <div class="installment-highlight">
                    ou 5x de ${formatarMoeda(precoBRL / 5)} sem juros
                </div>
                
                <!-- Seletor de Parcelas (1x até 5x) -->
                <select class="installment-select">
                    ${gerarOpcoesParcelamento(precoBRL)}
                </select>

                 <!-- Botão Adicionar ao Carrinho -->
                <button type="button" class="add-to-cart-btn">
                    Adicionar ao carrinho
                </button>
            </div>
        `;

        const addBtn = cartaoProduto.querySelector('.add-to-cart-btn');
    addBtn.addEventListener('click', () => {
      adicionarCarrinho();

      const originalText = addBtn.textContent;
      addBtn.textContent = 'Adicionado!';
      addBtn.classList.add('added');

      setTimeout(() => {
        addBtn.textContent = originalText;
        addBtn.classList.remove('added');
      }, 800);
    });

        gradeProdutos.appendChild(cartaoProduto);
    });
}


    