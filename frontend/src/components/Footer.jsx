    import { Link } from "react-router-dom";
    import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

    const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

            {/* Sobre la tienda */}
            <div>
            <h3 className="text-xl font-bold mb-4">MiTienda</h3>
            <p className="text-gray-400 text-sm">
                Tu tienda online de moda y accesorios. Encuentra productos de calidad, con envío rápido y seguro.
            </p>
            <div className="flex items-center gap-4 mt-4">
                <a href="#" className="hover:text-orange-500 transition-colors duration-300"><Facebook size={24} /></a>
                <a href="#" className="hover:text-orange-500 transition-colors duration-300"><Instagram size={24} /></a>
                <a href="#" className="hover:text-orange-500 transition-colors duration-300"><Twitter size={24} /></a>
                <a href="#" className="hover:text-orange-500 transition-colors duration-300"><Youtube size={24} /></a>
            </div>
            </div>

            {/* Enlaces rápidos */}
            <div>
            <h3 className="text-xl font-bold mb-4">Enlaces rápidos</h3>
            <ul className="space-y-2">
                <li><Link to="/" className="hover:text-orange-500 transition-colors duration-300">Inicio</Link></li>
                <li><Link to="/productos" className="hover:text-orange-500 transition-colors duration-300">Productos</Link></li>
                <li><Link to="/contacto" className="hover:text-orange-500 transition-colors duration-300">Contacto</Link></li>
                <li><Link to="/carrito" className="hover:text-orange-500 transition-colors duration-300">Carrito</Link></li>
            </ul>
            </div>

            {/* Ayuda y soporte */}
            <div>
            <h3 className="text-xl font-bold mb-4">Ayuda</h3>
            <ul className="space-y-2">
                <li><Link to="/faq" className="hover:text-orange-500 transition-colors duration-300">Preguntas frecuentes</Link></li>
                <li><Link to="/envios" className="hover:text-orange-500 transition-colors duration-300">Envíos y devoluciones</Link></li>
                <li><Link to="/privacidad" className="hover:text-orange-500 transition-colors duration-300">Política de privacidad</Link></li>
                <li><Link to="/terminos" className="hover:text-orange-500 transition-colors duration-300">Términos y condiciones</Link></li>
            </ul>
            </div>

            {/* Newsletter */}
            <div>
            <h3 className="text-xl font-bold mb-4">Suscríbete al Newsletter</h3>
            <p className="text-gray-400 text-sm mb-2">Recibe ofertas y novedades directamente en tu correo.</p>
            <div className="flex flex-col sm:flex-row gap-2">
                <input
                type="email"
                placeholder="Tu correo electrónico"
                className="px-4 py-2 rounded-lg text-gray-800 flex-grow"
                />
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors duration-300">
                Suscribirse
                </button>
            </div>
            </div>
        </div>

        {/* Derechos reservados */}
        <div className="mt-12 border-t border-gray-700 py-6 text-center text-gray-400 text-sm">
            © 2025 MiTienda - Todos los derechos reservados
        </div>
        </footer>
    );
    };

    export default Footer;
