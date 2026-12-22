export async function fetchProducts() {
    const response = await fetch("https://dummyjson.com/products?limit=100");

    if (!response.ok) {
        throw new Error(`Не удалось загрузить товары (код ${response.status})`);
    }

    const data = await response.json();
    return data.products;
}
