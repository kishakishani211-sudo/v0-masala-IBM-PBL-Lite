"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Truck, Clock, Phone, Navigation } from "lucide-react"

export function LiveTrackingPage() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [driverLocation, setDriverLocation] = useState("Kandy Road, Hatton")

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    // Simulate driver location updates
    const locationTimer = setInterval(() => {
      const locations = [
        "Kandy Road, Hatton",
        "Main Street, Hatton",
        "Hill Street Junction",
        "Near VKKS Stores",
        "Approaching destination",
      ]
      setDriverLocation(locations[Math.floor(Math.random() * locations.length)])
    }, 10000)

    return () => {
      clearInterval(timer)
      clearInterval(locationTimer)
    }
  }, [])

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-foreground">Live Tracking</h1>
        <p className="text-muted-foreground">Real-time delivery tracking for your order</p>
      </div>

      {/* Live Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Order #VKKS123456789</CardTitle>
            <Badge className="bg-green-100 text-green-800 animate-pulse">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              LIVE
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Truck className="w-6 h-6 text-primary" />
                <div>
                  <p className="font-medium">Out for Delivery</p>
                  <p className="text-sm text-muted-foreground">Your package is on the way</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="w-6 h-6 text-primary" />
                <div>
                  <p className="font-medium">Current Location</p>
                  <p className="text-sm text-muted-foreground">{driverLocation}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="w-6 h-6 text-primary" />
                <div>
                  <p className="font-medium">Estimated Arrival</p>
                  <p className="text-sm text-muted-foreground">15-20 minutes</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <h3 className="font-medium mb-2">Delivery Driver</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Rajesh Kumar</p>
                    <p className="text-sm text-muted-foreground">Vehicle: TK-1234</p>
                  </div>
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                </div>
              </div>

              <div className="p-4 bg-primary/10 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Navigation className="w-4 h-4 text-primary" />
                  <span className="font-medium text-primary">Live Updates</span>
                </div>
                <p className="text-sm text-muted-foreground">Last updated: {currentTime.toLocaleTimeString()}</p>
              </div>
            </div>
          </div>

          {/* Delivery Progress */}
          <div className="space-y-4">
            <h3 className="font-medium">Delivery Progress</h3>
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">VKKS Stores</span>
                <span className="text-sm text-muted-foreground">Your Location</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: "75%" }}></div>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm font-medium text-primary">Departed</span>
                <span className="text-sm font-medium text-primary">75% Complete</span>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center space-y-2">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">Interactive Map</p>
              <p className="text-sm text-muted-foreground">Real-time delivery tracking</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Delivery Instructions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-muted-foreground">• Please call when you arrive at the gate</p>
            <p className="text-muted-foreground">• Leave package at the front door if no one is home</p>
            <p className="text-muted-foreground">• Contact customer at +94 77 123 4567 for any issues</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
