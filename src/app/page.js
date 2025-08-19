export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center">
      {/* Hero Section */}
      <section className="w-full text-center py-20">
        <h1 className="text-5xl font-bold">Webframe</h1>
        <p className="mt-4 text-lg text-gray-600">
          A professional frontend dev kit for building modern websites.
        </p>
        <button className="mt-6 px-6 py-3 bg-black text-white rounded-xl">
          Get Started
        </button>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8 max-w-5xl w-full py-20">
        <div className="p-6 border rounded-xl shadow-sm">
          <h3 className="font-semibold">⚡ Ready-to-use</h3>
          <p className="text-gray-600 mt-2">Copy-paste React components.</p>
        </div>
        <div className="p-6 border rounded-xl shadow-sm">
          <h3 className="font-semibold">🌐 Plasmic-friendly</h3>
          <p className="text-gray-600 mt-2">Works seamlessly in Plasmic Studio.</p>
        </div>
        <div className="p-6 border rounded-xl shadow-sm">
          <h3 className="font-semibold">📦 Lightweight</h3>
          <p className="text-gray-600 mt-2">No bloat, just clean code.</p>
        </div>
      </section>
    </main>
  )
}
