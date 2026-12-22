import {useQuery, useQueryClient} from "@tanstack/react-query";
import {useSearchParams} from "react-router-dom";
import {fetchProducts} from "../products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Catalog() {
    const queryClient = useQueryClient();
    const [searchParams, setSearchParams] = useSearchParams();

    const category = searchParams.get("category") || "all";
    const sort = searchParams.get("sort") || "";

    const {data: products = [], isPending, isError, error, isFetching, refetch} = useQuery({
        queryKey: ["products"],
        queryFn: fetchProducts,
        staleTime: 60 * 1000,
    });

    const updateParam = (key, value) => {
        const next = new URLSearchParams(searchParams);
        if (value && value !== "all") next.set(key, value);
        else next.delete(key);
        setSearchParams(next);
    };

    const refresh = () => queryClient.invalidateQueries({queryKey: ["products"]});

    if (isPending) return <p className="message">Загрузка товаров...</p>;

    if (isError) {
        return (
            <div className="message">
                <p>Ошибка: {error.message}</p>
                <button onClick={() => refetch()}>Повторить</button>
            </div>
        );
    }

    const categories = [...new Set(products.map((product) => product.category))];

    const filtered = category === "all"
        ? products
        : products.filter((product) => product.category === category);

    let visible = filtered;
    if (sort === "asc") visible = [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "desc") visible = [...filtered].sort((a, b) => b.price - a.price);

    return (
        <main className="page">
            <div className="toolbar">
                <select value={category} onChange={(e) => updateParam("category", e.target.value)}>
                    <option value="all">Все товары</option>
                    {categories.map((item) => (
                        <option key={item} value={item}>{item}</option>
                    ))}
                </select>

                <select value={sort} onChange={(e) => updateParam("sort", e.target.value)}>
                    <option value="">Без сортировки</option>
                    <option value="asc">Сначала дешёвые</option>
                    <option value="desc">Сначала дорогие</option>
                </select>

                <button onClick={refresh} disabled={isFetching}>
                    {isFetching ? "Обновление..." : "Обновить товары"}
                </button>
            </div>

            {visible.length === 0 ? (
                <p className="message">В этой категории товаров нет.</p>
            ) : (
                <ul className="grid">
                    {visible.map((product) => (
                        <ProductCard key={product.id} product={product}/>
                    ))}
                </ul>
            )}
        </main>
    );
}