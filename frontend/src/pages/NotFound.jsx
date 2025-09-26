    import { Link } from "react-router-dom";

    const NotFound = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
        {/* Emoji grande o icono */}
        <div className="text-6xl mb-6 animate-bounce">🚧</div>

        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Página en construcción
        </h1>

        <p className="text-gray-600 text-lg sm:text-xl mb-8 max-w-md">
            La categoría que intentas ver aún no está disponible. Estamos trabajando para traerte lo mejor.
        </p>

        <Link
            to="/"
            className="inline-block px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
        >
            Volver al inicio
        </Link>
        </div>
    );
    };

    export default NotFound;
