    import { useNavigate } from "react-router-dom";
    import {
    Shirt,
    ShoppingBag,
    Layers,
    Crown,
    Watch,
    Glasses,
    Gem,
    Backpack,
    } from "lucide-react";

    // Import Swiper (solo para móviles)
    import { Swiper, SwiperSlide } from "swiper/react";
    import { Autoplay } from "swiper/modules";
    import "swiper/css";

    const CategoryCarousel = () => {
    const navigate = useNavigate();

    const categories = [
        { name: "Polos deportivos", icon: <Shirt size={20} /> },
        { name: "Polos urbanos", icon: <Layers size={20} /> },
        { name: "Jeans", icon: <ShoppingBag size={20} /> },
        { name: "Chompas", icon: <Shirt size={20} /> },
        { name: "Gorros", icon: <Crown size={20} /> },
        { name: "Relojes", icon: <Watch size={20} /> },
        { name: "Lentes de sol", icon: <Glasses size={20} /> },
        { name: "Accesorios", icon: <Gem size={20} /> },
        { name: "Mochilas", icon: <Backpack size={20} /> },
    ];

    const goToCategory = (cat) => {
        const slug = cat.toLowerCase().replace(/\s+/g, "-");
        navigate(`/categoria/${slug}`);
    };

    return (
        <section className="w-full bg-white py-8">
        {/* Título */}
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
            Categorías
        </h2>

        {/* ✅ Vista móvil → Carrusel */}
        <div className="block md:hidden px-4">
            <Swiper
            modules={[Autoplay]}
            spaceBetween={12}
            slidesPerView={2}
            loop={true}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            >
            {categories.map((cat, i) => (
                <SwiperSlide key={i}>
                <button
                    onClick={() => goToCategory(cat.name)}
                    className="flex items-center gap-2 w-full justify-center px-6 py-3 bg-gray-100 hover:bg-orange-500 hover:text-white text-gray-700 rounded-full shadow-md transition-all duration-300 hover:scale-105"
                >
                    {cat.icon}
                    <span className="font-medium whitespace-nowrap">
                    {cat.name}
                    </span>
                </button>
                </SwiperSlide>
            ))}
            </Swiper>
        </div>

        {/* ✅ Vista tablet/escritorio → Todas centradas */}
        <div className="hidden md:flex justify-center">
            <div className="flex gap-4 flex-wrap justify-center max-w-5xl">
            {categories.map((cat, i) => (
                <button
                key={i}
                onClick={() => goToCategory(cat.name)}
                className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-orange-500 hover:text-white text-gray-700 rounded-full shadow-md transition-all duration-300 hover:scale-105"
                >
                {cat.icon}
                <span className="font-medium whitespace-nowrap">
                    {cat.name}
                </span>
                </button>
            ))}
            </div>
        </div>
        </section>
    );
    };

    export default CategoryCarousel;
