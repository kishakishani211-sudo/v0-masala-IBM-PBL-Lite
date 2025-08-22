import { LiveTrackingPage } from "@/components/live-tracking-page"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function LiveTracking() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <LiveTrackingPage />
      </main>
      <Footer />
    </div>
  )
}
