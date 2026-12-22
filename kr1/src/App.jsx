import Catalog from "./pages/Catalog.jsx";
import {useZustandStore} from "./store/zustand.js";

export default function App() {
    const count = useZustandStore((state) => state.zustandProducts.length);

    return (
        <>
            <header className="header">
                <h1>Каталог товаров</h1>
                <span>Избранное: {count}</span>
            </header>
            <Catalog/>
        </>
    );
}
