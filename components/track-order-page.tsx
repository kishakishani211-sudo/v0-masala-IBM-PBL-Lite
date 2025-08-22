"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { OrderTracker } from "@/components/order-tracker"
import { Package, Search, MapPin, Clock } from "lucide-react"

export function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("")
  const [trackingData, setTrackingData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Mock tracking data
  const mockTrackingData = {
    orderNumber: "VKKS123456789",
    status: "in_transit",
    estimatedDelivery: "2024-01-25",
    currentLocation: "Colombo Distribution Center",
    items: [
      { name: "Chilli Powder", quantity: 2, image: "/red-chilli-powder-jar.png" },
      { name: "Turmeric Powder", quantity: 1, image: "/turmeric-powder-jar.png" },
    ],
    timeline: [
      {
        status: "order_placed",
        title: "Order Placed",
        description: "Your order has been successfully placed",
        timestamp: "2024-01-20 10:30 AM",
        completed: true,
      },
      {
        status: "confirmed",
        title: "Order Confirmed",
        description: "Your order has been confirmed and is being prepared",
        timestamp: "2024-01-20 11:15 AM",
        completed: true,
      },
      {
        status: "processing",
        title: "Processing",
        description: "Your spices are being carefully packed",
        timestamp: "2024-01-21 09:00 AM",
        completed: true,
      },
      {
        status: "shipped",
        title: "Shipped",
        description: "Your order has been shipped from our facility",
        timestamp: "2024-01-22 02:30 PM",
        completed: true,
      },
      {
        status: "in_transit",
        title: "In Transit",
        description: "Your package is on its way to you",
        timestamp: "2024-01-23 08:45 AM",
        completed: true,
        current: true,
      },
      {
        status: "out_for_delivery",
        title: "Out for Delivery",
        description: "Your package is out for delivery",
        timestamp: "Expected: 2024-01-25 09:00 AM",
        completed: false,
      },
      {
        status: "delivered",
        title: "Delivered",
        description: "Your order has been delivered",
        timestamp: "Expected: 2024-01-25 12:00 PM",
        completed: false,
      },
    ],
    deliveryAddress: {
      name: "John Doe",
      address: "123 Main Street, Colombo 07, Sri Lanka",
      phone: "+94 77 123 4567",
    },
  }

  const handleTrackOrder = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      if (orderNumber.toUpperCase().includes("VKKS") || orderNumber === "123456789") {
        setTrackingData(mockTrackingData)
      } else {
        setTrackingData(null)
      }
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-foreground">Track Your Order</h1>
        <p className="text-muted-foreground">Enter your order number to track your spice delivery</p>
      </div>

      {/* Order Number Input */}
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-center">Enter Order Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="orderNumber">Order Number</Label>
            <Input
              id="orderNumber"
              placeholder="e.g., VKKS123456789"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
            />
          </div>
          <Button onClick={handleTrackOrder} disabled={isLoading || !orderNumber} className="w-full">
            <Search className="w-4 h-4 mr-2" />
            {isLoading ? "Tracking..." : "Track Order"}
          </Button>
        </CardContent>
      </Card>

      {/* Tracking Results */}
      {trackingData && (
        <div className="space-y-6">
          {/* Order Status Overview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Order #{trackingData.orderNumber}</CardTitle>
                <Badge
                  className={
                    trackingData.status === "delivered"
                      ? "bg-green-100 text-green-800"
                      : trackingData.status === "in_transit"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-yellow-100 text-yellow-800"
                  }
                >
                  {trackingData.status.replace("_", " ").toUpperCase()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Current Location</p>
                    <p className="text-sm text-muted-foreground">{trackingData.currentLocation}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Estimated Delivery</p>
                    <p className="text-sm text-muted-foreground">{trackingData.estimatedDelivery}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Package className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Items</p>
                    <p className="text-sm text-muted-foreground">{trackingData.items.length} items</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Delivery Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <OrderTracker timeline={trackingData.timeline} />
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trackingData.items.map((item: any, index: number) => (
                  <div key={index} className="flex items-center space-x-4">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Delivery Address */}
          <Card>
            <CardHeader>
              <CardTitle>Delivery Address</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-medium">{trackingData.deliveryAddress.name}</p>
                <p className="text-muted-foreground">{trackingData.deliveryAddress.address}</p>
                <p className="text-muted-foreground">{trackingData.deliveryAddress.phone}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {trackingData === null && orderNumber && !isLoading && (
        <Card className="max-w-md mx-auto">
          <CardContent className="p-6 text-center">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Order not found. Please check your order number and try again.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
