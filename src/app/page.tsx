import Image from "next/image";

export default function ProfileCard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm">
        
        {/* Profile Picture */}
        <Image
          src="/profile.jpg"
          alt="My Profile"
          width={150}
          height={150}
          className="rounded-full mx-auto shadow-md"
        />

        {/* Name + Bio */}
        <h1 className="mt-4 text-2xl font-bold text-blue-600">Sheeza Fatima</h1>
        <p className="mt-2 text-gray-600">
          I’m learning Next.js 15 and Tailwind CSS 🚀
        </p>

        {/* Button */}
        <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Contact Me
        </button>
      </div>
    </div>
  );
}
