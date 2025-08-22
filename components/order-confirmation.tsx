"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Package, Truck, MapPin } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/hooks/use-cart"
import { useEffect } from "react"

export function OrderConfirmation() {
  const { clearCart } = useCart()

  useEffect(() => {
    // Clear cart after successful order
    clearCart()
  }, [clearCart])

  const orderNumber = "VKKS" + Math.random().toString(36).substr(2, 9).toUpperCase()
  const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
        <h1 className="text-3xl font-bold text-foreground">Order Confirmed!</h1>
        <p className="text-muted-foreground">
          Thank you for your order. We've received your order and will start processing it soon.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between">
            <span className="font-medium">Order Number:</span>
            <span className="font-mono">{orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Order Date:</span>
            <span>{new Date().toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Estimated Delivery:</span>
            <span>{estimatedDelivery}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Delivery Address:</span>
            <span className="text-right">
              199/2 Hill Street
              <br />
              Hatton, Sri Lanka
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What's Next?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start space-x-3">
            <Package className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">Order Processing</p>
              <p className="text-sm text-muted-foreground">We'll prepare your spices with care</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Truck className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">Shipping</p>
              <p className="text-sm text-muted-foreground">Your order will be shipped within 1-2 business days</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">Delivery</p>
              <p className="text-sm text-muted-foreground">Estimated delivery: {estimatedDelivery}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/track-order" className="flex-1">
          <Button variant="outline" className="w-full bg-transparent">
            Track Your Order
          </Button>
        </Link>
        <Link href="/products" className="flex-1">
          <Button className="w-full">Continue Shopping</Button>
        </Link>
      </div>

      <div className="text-center text-sm text-muted-foreground">
        <p>
          Questions about your order? Contact us at{" "}
          <a href="mailto:info@vkksstores.lk" className="text-primary hover:underline">
            info@vkksstores.lk
          </a>{" "}
          or call{" "}
          <a href="tel:+94512223456" className="text-primary hover:underline">
            +94 51 222 3456
          </a>
        </p>
      </div>
    </div>
  )
}
