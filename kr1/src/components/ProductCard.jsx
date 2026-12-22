import {useZustandStore} from "../store/zustand.js";

export default function ProductCard({product}) {
    const isZustand = useZustandStore((state) =>
        state.zustandProducts.some((item) => item.id === product.id)
    );
    const addZustand = useZustandStore((state) => state.addZustand);
    const removeZustand = useZustandStore((state) => state.removeZustand);

    const toggleZustand = () => {
        if (isZustand) removeZustand(product.id);
        else addZustand(product);
    };

    return (
        <li className="card">
            <img src={product.thumbnail} alt={product.title}/>
            <h3>{product.title}</h3>
            <p className="category">{product.category}</p>
            <p className="price">${product.price}</p>
            <button className={isZustand ? "active" : ""} onClick={toggleZustand}>
                {isZustand ? "Убрать из избранного" : "Избранное"}
            </button>
        </li>
    );
}