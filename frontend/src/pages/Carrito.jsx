    import { useContext } from "react";
    import { CartContext } from "../context/CartContext";
    import { Plus, Minus, Trash } from "lucide-react";

    const Carrito = () => {
    const { cart, total, addToCart, removeFromCart, clearCart } = useContext(CartContext);

    return (
        <div className="min-h-screen flex flex-col p-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">🛒 Tu Carrito</h2>

        {cart.length === 0 ? (
            <p className="text-center text-gray-500 text-lg mt-20">
            No hay productos en tu carrito. ¡Agrega algunos!
            </p>
        ) : (
            <div className="flex flex-col flex-grow">
            <ul className="space-y-6">
                {cart.map((item) => {
                const precio = Number(item.precio);
                return (
                    <li
                    key={item.id}
                    className="flex flex-col sm:flex-row items-center sm:justify-between p-4 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
                    >
                    {/* Imagen + Info */}
                    <div className="flex items-center gap-4 w-full sm:w-2/3">
                        <img
                        src={`${import.meta.env.VITE_BACKEND_URL}${item.imagen_url}`}
                        alt={item.nombre}
                        className="w-24 h-24 object-contain rounded-lg bg-gray-50 p-1"
                        />
                        <div>
                        <h3 className="font-semibold text-gray-800 text-lg">{item.nombre}</h3>
                        <p className="text-gray-500 text-sm line-clamp-2">{item.descripcion}</p>
                        <p className="mt-1 text-orange-600 font-bold text-lg">
                            S/. {precio.toFixed(2)}
                        </p>
                        </div>
                    </div>

                    {/* Controles de cantidad */}
                    <div className="flex items-center gap-2 mt-4 sm:mt-0">
                        <button
                        onClick={() => addToCart(item, -1)}
                        className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
                        >
                        <Minus size={16} />
                        </button>
                        <span className="text-lg font-medium px-2">{item.cantidad}</span>
                        <button
                        onClick={() => addToCart(item, 1)}
                        className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
                        >
                        <Plus size={16} />
                        </button>
                        <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 bg-red-200 rounded-full hover:bg-red-300 transition ml-4"
                        >
                        <Trash size={16} />
                        </button>
                    </div>
                    </li>
                );
                })}
            </ul>

            {/* Total + acciones */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between bg-white p-6 rounded-2xl shadow-md">
                <p className="text-2xl font-bold text-gray-800 mb-4 sm:mb-0">
                Total: <span className="text-orange-600">S/. {Number(total).toFixed(2)}</span>
                </p>
                <div className="flex gap-4">
                <button
                    onClick={clearCart}
                    className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors duration-300"
                >
                    Vaciar Carrito
                </button>
                <button
                    onClick={() => alert("Proceder a pagar")}
                    className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors duration-300"
                >
                    Pagar Ahora
                </button>
                </div>
            </div>
            </div>
        )}
        </div>
    );
    };

    export default Carrito;
