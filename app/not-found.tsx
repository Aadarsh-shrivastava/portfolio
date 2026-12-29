import Image from "next/image";

export default function NotFound() {
    return (
        <main className="flex flex-col items-center justify-center min-h-screen text-center p-8">
            <h1 className="text-5xl font-bold mb-4">🚀 Lost in Space</h1>
            <p className="text-lg mb-8">
                The page you're looking for dosen't exists, but I can make it if you want.
            </p>
            <Image
                src="https://media.giphy.com/media/26AHONQ79FdWZhAI0/giphy.gif"
                alt="Lost in space"
                width={320}
                height={240}
                className="mb-8 rounded-card shadow-card"
            />
            <a
                href="/"
                className="px-6 py-3 rounded-full bg-accent text-white font-semibold hover:opacity-85 transition-opacity"
            >
                Take Me Home 🌍
            </a>
        </main>
    );
}
