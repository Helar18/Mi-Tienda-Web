    import { useEffect, useState } from "react";
    import Hero from "../components/Hero";
    import CategoryCarousel from "../components/CategoryCarousel";
    import ProductCard from "../components/ProductCard";

    const Home = () => {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/productos`)
        .then((res) => res.json())
        .then((data) => setProductos(data))
        .catch((err) => console.error("Error cargando productos:", err));
    }, []);

    return (
        <div>
        <Hero />
        <CategoryCarousel />

        {/* Sección productos */}
        <section className="py-12 px-6 bg-gray-50">
            <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 relative inline-block">
                Nuestros Productos
                <span className="block w-16 h-1 bg-orange-500 mx-auto mt-2 rounded-full"></span>
            </h2>
            <p className="mt-2 text-gray-500">
                Descubre lo mejor de nuestra colección
            </p>
            </div>

            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {productos.map((p) => (
                <ProductCard key={p.id} producto={p} />
            ))}
            </div>
        </section>
        </div>
    );
    };

    export default Home;
