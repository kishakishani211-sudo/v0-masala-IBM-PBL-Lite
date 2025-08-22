import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Authentic Sri Lankan
              <span className="text-primary block">Spices & Masalas</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Experience the rich flavors of traditional Sri Lankan cuisine with our premium quality spices. From
              aromatic curry powders to exotic whole spices, we bring you the authentic taste of Ceylon.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" className="w-full sm:w-auto">
                  Shop Now
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  Our Story
                </Button>
              </Link>
            </div>
            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Premium Spices</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">25+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="/sri-lankan-spices.png"
              alt="Sri Lankan Spices Collection"
              className="rounded-lg shadow-2xl w-full h-auto"
            />
            <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-lg shadow-lg border border-border">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">Fresh & Authentic</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
