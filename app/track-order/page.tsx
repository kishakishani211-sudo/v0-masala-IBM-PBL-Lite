import { TrackOrderPage } from "@/components/track-order-page"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TrackOrder() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <TrackOrderPage />
      </main>
      <Footer />
    </div>
  )
}
