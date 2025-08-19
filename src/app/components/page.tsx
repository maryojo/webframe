// import { WebframeButton } from "@/components/webframe/button"
// import { WebframeCard } from "@/components/webframe/card"

export default function ComponentsPage() {
  return (
    <main className="max-w-5xl mx-auto py-20">
      <h1 className="text-4xl font-bold mb-10">Webframe Components</h1>

      {/* Buttons */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Buttons</h2>
        <div className="flex gap-4">
          {/* <WebframeButton>Primary</WebframeButton>
          <WebframeButton variant="secondary">Secondary</WebframeButton> */}
        </div>
      </section>

      {/* Cards */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Cards</h2>
        {/* <WebframeCard title="Sample Card" description="This is a Webframe card." /> */}
      </section>
    </main>
  )
}
