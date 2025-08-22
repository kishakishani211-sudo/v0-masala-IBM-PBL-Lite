import { Card, CardContent } from "@/components/ui/card"
import { Truck, Shield, Award, Clock } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "Premium Quality",
      description: "Hand-selected spices from the finest sources in Sri Lanka",
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "100% Authentic",
      description: "Traditional recipes and methods passed down through generations",
    },
    {
      icon: <Truck className="w-8 h-8 text-primary" />,
      title: "Fast Delivery",
      description: "Quick and secure delivery to your doorstep across Sri Lanka",
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "25+ Years Experience",
      description: "Trusted by families for over two decades",
    },
  ]

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose VKKS STORES?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Located at 199/2 Hill Street, Hatton, Sri Lanka, we've been serving authentic spices with passion and
            dedication
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
