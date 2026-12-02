export async function buscarCategoriasAPI() {
    try {
        const resposta = await fetch('https://fakestoreapi.com/products/categories');
        return await resposta.json();
    } catch (erro) {
        console.error('Erro ao carregar categorias:', erro);
        throw erro;
    }
}

export async function buscarProdutosAPI(categoria) {
    try {
        const url = categoria === 'all'
            ? 'https://fakestoreapi.com/products'
            : `https://fakestoreapi.com/products/category/${encodeURIComponent(categoria)}`;

        const resposta = await fetch(url);
        return await resposta.json();
    } catch (erro) {
        console.error('Erro ao carregar produtos:', erro);
        throw erro;
    }
}