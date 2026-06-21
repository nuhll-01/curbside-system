import { Button } from "../@/components/ui/button"

function App() {
  return (
      <div className="min-h-screen bg-background text-foreground">

        {/* Navbar */}
        <nav className="flex items-center justify-between px-8 py-4 border-b">
          <h1 className="text-xl font-bold tracking-tight">🛒 CurbsidePickup</h1>
          <Button variant="outline">Sign In</Button>
        </nav>

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center px-4 py-32 gap-6">
          <h2 className="text-5xl font-bold tracking-tight max-w-2xl">
            Curbside Pickup, Simplified.
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl">
            Manage orders, track inventory, and serve customers faster —
            all from one modern dashboard.
          </p>
          <Button size="lg">Get Started</Button>
        </section>

        {/* Features Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 py-16 max-w-5xl mx-auto">
          {[
            { title: "Order Management", desc: "Track and update customer orders in real time." },
            { title: "Customer Data", desc: "View and manage customer profiles and history." },
            { title: "Inventory Tracking", desc: "Monitor stock levels and get low inventory alerts." },
          ].map((feature) => (
              <div key={feature.title} className="rounded-xl border p-6 flex flex-col gap-2">
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </div>
          ))}
        </section>

        {/* Footer */}
        <footer className="text-center text-muted-foreground text-sm py-8 border-t">
          Built by Erick Chavez · CurbsidePickup System
        </footer>

      </div>
  )
}

export default App
