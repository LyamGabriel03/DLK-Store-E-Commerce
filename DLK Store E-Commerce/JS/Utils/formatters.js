export const TAXA_USD_PARA_BRL = 5.60;

export function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function traduzirCategoria(categoria) {
    const mapaCategorias = {
        "electronics": "Eletrônicos",
        "jewelery": "Joalheria",
        "men's clothing": "Moda Masculina",
        "women's clothing": "Moda Feminina"
    };
    return mapaCategorias[categoria] || categoria;
}