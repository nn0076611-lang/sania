import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        {/* Left side - image */}
        <div className="flex items-center">
          <Image
            src="/img.jpg" // apni image public folder me daal dena
            alt="Profile"
            width={50}
            height={50}
            className="rounded-full"
          />
        </div>

        {/* Center - Name */}
        <div className="absolute left-1/2 transform -translate-x-1/2 text-center">
          <h1 className="text-2xl font-bold">Noor Fatima</h1>
        </div>
      </nav>

      {/* Info Section */}
      <main className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
        <h2 className="text-xl font-semibold">Welcome to my personal website</h2>
        <p className="mt-3 max-w-xl text-gray-600">
          Ye website meri personal information aur portfolio ke liye banai gayi hai.
          Yahan aap mere projects aur details dekh sakte ho.
        </p>
      </main>
    </div>
  );
}
