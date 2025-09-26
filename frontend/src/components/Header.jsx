    import { Link } from "react-router-dom";
    import { ShoppingCart, Home, Menu, X } from "lucide-react";
    import { useContext, useState } from "react";
    import { CartContext } from "../context/CartContext";

    const Header = () => {
    const { cart } = useContext(CartContext);
    const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hovered, setHovered] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full">
        {/* Barra principal */}
        <div
            className={`w-full transition-colors duration-300 ${
            hovered ? "bg-orange-600" : "bg-orange-500"
            }`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            {/* Logo */}
            <Link
                to="/"
                className="flex items-center gap-2 font-bold text-2xl text-white transition-colors duration-300"
            >
                <Home size={28} />
                MiTienda
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
                <Link
                className="text-white font-semibold hover:text-gray-200 transition-colors duration-300"
                to="/"
                >
                Inicio
                </Link>
                <Link
                className="text-white font-semibold hover:text-gray-200 transition-colors duration-300"
                to="/productos"
                >
                Productos
                </Link>
                <Link
                className="text-white font-semibold hover:text-gray-200 transition-colors duration-300"
                to="/contacto"
                >
                Contacto
                </Link>

                {/* Carrito */}
                <Link
                to="/carrito"
                className="relative flex items-center text-white hover:text-gray-200 transition-colors duration-300"
                >
                <ShoppingCart size={28} />
                {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-white text-orange-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                    </span>
                )}
                </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsMenuOpen(true)}
                className="md:hidden text-white hover:text-gray-200 transition-colors duration-300"
            >
                <Menu size={28} />
            </button>
            </div>
        </div>

        {/* Mobile Fullscreen Menu */}
        <div
            className={`fixed top-0 left-0 w-full h-full bg-orange-500 z-50 flex flex-col items-center justify-center gap-8 transition-transform duration-700 ${
            isMenuOpen ? "translate-y-0" : "-translate-y-full"
            }`}
        >
            {/* Cerrar */}
            <button
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-gray-200 transition-colors duration-300"
            >
            <X size={28} />
            </button>

            <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="text-3xl text-white font-semibold hover:text-gray-200 transition-colors duration-300"
            >
            Inicio
            </Link>
            <Link
            to="/productos"
            onClick={() => setIsMenuOpen(false)}
            className="text-3xl text-white font-semibold hover:text-gray-200 transition-colors duration-300"
            >
            Productos
            </Link>
            <Link
            to="/contacto"
            onClick={() => setIsMenuOpen(false)}
            className="text-3xl text-white font-semibold hover:text-gray-200 transition-colors duration-300"
            >
            Contacto
            </Link>
            <Link
            to="/carrito"
            onClick={() => setIsMenuOpen(false)}
            className="relative flex items-center text-3xl text-white hover:text-gray-200 transition-colors duration-300"
            >
            Carrito
            {totalItems > 0 && (
                <span className="absolute -top-3 -right-4 bg-white text-orange-500 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {totalItems}
                </span>
            )}
            </Link>
        </div>
        </header>
    );
    };

    export default Header;
