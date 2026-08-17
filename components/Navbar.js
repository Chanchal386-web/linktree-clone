

export default function Navbar() {
  return (
    <nav className="bg-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* Logo */}
        <div>
          <h1 className="text-3xl font-extrabold">Linktree</h1>
        </div>

        {/* Menu */}
        <ul className="hidden lg:flex gap-8 font-semibold">
          <li className="cursor-pointer hover:text-green-700">Products</li>
          <li className="cursor-pointer hover:text-green-700">Templates</li>
          <li className="cursor-pointer hover:text-green-700">Marketplace</li>
          <li className="cursor-pointer hover:text-green-700">Learn</li>
          <li className="cursor-pointer hover:text-green-700">Pricing</li>
        </ul>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="bg-gray-100 px-5 py-2 rounded-full font-medium">
            Log in
          </button>

          <a
            href="/generate"
            className="bg-black text-white px-6 py-3 rounded-full font-medium inline-block"
          >
            Sign up free
          </a>
        </div>

      </div>
    </nav>
  );
}