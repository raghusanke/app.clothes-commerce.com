export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO SECTION */}
      <section className="relative h-[70vh] w-full mb-20">
        <img
          src="/fashion-banner.png"
          alt="Fashion Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute left-12 top-1/3 text-white drop-shadow-lg">
          <h1 className="text-6xl font-bold">BluffCore</h1>
          <h2 className="text-4xl mt-2">Premium Fashion</h2>
          <p className="mt-4 w-96 text-gray-200 text-lg leading-relaxed">
            Discover the finest collection of modern, minimal, and stylish
            outfits curated exclusively for you.
          </p>
          <button className="mt-6 px-6 py-3 bg-white text-black text-lg font-medium rounded-lg hover:bg-gray-200 transition">
            Shop Now
          </button>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="px-12 mb-20">
        <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>

        <div className="grid grid-cols-2 gap-6">
          {/* Men Category */}
          <div className="relative h-72 rounded-xl overflow-hidden group cursor-pointer shadow-lg">
            <img
              src="/category-men.png"
              alt="Men Category"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <p className="text-white text-3xl font-semibold">Men</p>
            </div>
          </div>

          {/* Women Category */}
          <div className="relative h-72 rounded-xl overflow-hidden group cursor-pointer shadow-lg">
            <img
              src="/category-women.png"
              alt="Women Category"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <p className="text-white text-3xl font-semibold">Women</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRENDING SECTION */}
      <section className="px-12 mb-20">
        <h2 className="text-3xl font-bold mb-6">Trending This Week</h2>

        <div className="grid grid-cols-4 gap-8">
          {/* Product 1 */}
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="/product1.jpg"
              className="w-full h-72 object-cover rounded-lg mb-4"
              alt="Product 1"
            />
            <h3 className="font-semibold text-lg">Classic Men's Jacket</h3>
            <p className="text-gray-500">₹2,999</p>
          </div>

          {/* Product 2 */}
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="/product2.jpg"
              className="w-full h-72 object-cover rounded-lg mb-4"
              alt="Product 2"
            />
            <h3 className="font-semibold text-lg">Women's Oversize Tee</h3>
            <p className="text-gray-500">₹1,499</p>
          </div>

          {/* Product 3 */}
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="/product3.jpg"
              className="w-full h-72 object-cover rounded-lg mb-4"
              alt="Product 3"
            />
            <h3 className="font-semibold text-lg">Premium Hoodie</h3>
            <p className="text-gray-500">₹1,999</p>
          </div>

          {/* Product 4 */}
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="/product4.jpg"
              className="w-full h-72 object-cover rounded-lg mb-4"
              alt="Product 4"
            />
            <h3 className="font-semibold text-lg">Sport Sneaker</h3>
            <p className="text-gray-500">₹3,499</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-6">
        © {new Date().getFullYear()} BluffCore — All Rights Reserved.
      </footer>
    </div>
  );
}
