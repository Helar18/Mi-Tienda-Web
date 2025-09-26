    import { useContext, useState, useEffect } from "react";
    import { CartContext } from "../context/CartContext";
    import { ShoppingCart, X, Plus, Minus } from "lucide-react";
    import { useNavigate } from "react-router-dom";

    const ProductCard = ({ producto }) => {
    const { addToCart } = useContext(CartContext);
    const [showModal, setShowModal] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [totalPrice, setTotalPrice] = useState(Number(producto.precio));
    const [showAlert, setShowAlert] = useState(false);
    const navigate = useNavigate();

    if (!producto) return <p className="text-red-500">Producto no disponible</p>;

    const imageUrl = `${import.meta.env.VITE_BACKEND_URL}${producto.imagen_url}`;

    // Actualiza el total dinámicamente
    useEffect(() => {
        setTotalPrice(Number(producto.precio) * quantity);
    }, [quantity]);

    const handleAdd = () => {
        addToCart(producto, quantity);
        setShowModal(false);
        setQuantity(1);
        setShowAlert(true);
    };

    // Al hacer clic en la imagen
    const handleImageClick = () => {
        // Aquí podrías intentar ir a `/producto/${producto.id}` o `/producto/${slug}`
        // Como la página de detalle no existe, redirigimos al NotFound
        navigate("/notfound");
    };

    return (
        <>
        {/* Tarjeta del producto */}
        <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
            <div
            className="w-full h-60 flex items-center justify-center bg-gray-50 overflow-hidden cursor-pointer"
            onClick={handleImageClick}
            >
            <img
                src={imageUrl}
                alt={producto.nombre}
                className="max-h-60 object-contain transform group-hover:scale-105 transition-transform duration-300"
            />
            </div>
            <div className="flex flex-col flex-grow p-5">
            <h3 className="text-lg font-semibold text-gray-800 truncate">
                {producto.nombre}
            </h3>
            <p className="text-sm text-gray-500 flex-grow line-clamp-2">
                {producto.descripcion}
            </p>
            <p className="mt-2 text-xl font-bold text-orange-600">
                S/. {producto.precio}
            </p>

            <button
                onClick={() => setShowModal(true)}
                className="mt-4 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300"
            >
                <ShoppingCart size={18} /> Agregar al carrito
            </button>
            </div>
        </div>

        {/* Modal de cantidad */}
        {showModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white rounded-xl shadow-lg w-96 p-6 relative">
                <button
                onClick={() => setShowModal(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                >
                <X size={22} />
                </button>

                <div className="flex justify-center mb-4">
                <img src={imageUrl} alt={producto.nombre} className="h-32 object-contain" />
                </div>

                <h3 className="text-xl font-semibold text-gray-800 text-center">{producto.nombre}</h3>
                <p className="text-gray-600 text-center text-sm mb-2">{producto.descripcion}</p>

                <p className="text-orange-600 text-lg font-bold text-center mb-4">
                Total: S/. {totalPrice.toFixed(2)}
                </p>

                <div className="flex items-center justify-center gap-4 my-4">
                <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                >
                    <Minus size={18} />
                </button>
                <span className="text-lg font-semibold">{quantity}</span>
                <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                >
                    <Plus size={18} />
                </button>
                </div>

                <button
                onClick={handleAdd}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
                >
                <ShoppingCart size={18} /> Confirmar
                </button>
            </div>
            </div>
        )}

        {/* Modal de alerta después de agregar */}
        {showAlert && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white rounded-xl shadow-lg w-80 p-6 text-center relative">
                <button
                onClick={() => setShowAlert(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                >
                <X size={22} />
                </button>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">✅ Producto agregado correctamente</h3>

                <div className="flex justify-center gap-4">
                <button
                    onClick={() => navigate("/carrito")}
                    className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors duration-300"
                >
                    Ir al carrito
                </button>
                <button
                    onClick={() => setShowAlert(false)}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition-colors duration-300"
                >
                    Cerrar
                </button>
                </div>
            </div>
            </div>
        )}
        </>
    );
    };

    export default ProductCard;
