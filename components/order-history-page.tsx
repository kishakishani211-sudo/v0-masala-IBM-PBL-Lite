"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Package, Search, Eye, RotateCcw, Star } from "lucide-react"
import Link from "next/link"

export function OrderHistoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  // Mock order data
  const orders = [
    {
      id: "VKKS123456789",
      date: "2024-01-20",
      status: "in_transit",
      total: 1250,
      items: [
        { name: "Chilli Powder", quantity: 2, image: "/red-chilli-powder-jar.png" },
        { name: "Turmeric Powder", quantity: 1, image: "/turmeric-powder-jar.png" },
      ],
      estimatedDelivery: "2024-01-25",
    },
    {
      id: "VKKS987654321",
      date: "2024-01-15",
      status: "delivered",
      total: 890,
      items: [
        { name: "Masala Powder", quantity: 1, image: "/curry-masala-powder.png" },
        { name: "Biryani Powder", quantity: 1, image: "/biryani-spice-mix.png" },
      ],
      deliveredDate: "2024-01-18",
    },
    {
      id: "VKKS456789123",
      date: "2024-01-10",
      status: "delivered",
      total: 650,
      items: [{ name: "Mustard Powder", quantity: 2, image: "/yellow-mustard-powder-jar.png" }],
      deliveredDate: "2024-01-13",
    },
    {
      id: "VKKS789123456",
      date: "2024-01-05",
      status: "cancelled",
      total: 420,
      items: [{ name: "BBQ Powder", quantity: 1, image: "/placeholder.svg" }],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "in_transit":
        return "bg-blue-100 text-blue-800"
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Order History</h1>
          <p className="text-muted-foreground">Track and manage your spice orders</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by order number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Orders</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="in_transit">In Transit</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No orders found</h3>
              <p className="text-muted-foreground mb-6">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "You haven't placed any orders yet"}
              </p>
              <Link href="/products">
                <Button>Start Shopping</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          filteredOrders.map((order) => (
            <Card key={order.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-4">
                      <h3 className="font-semibold text-foreground">Order #{order.id}</h3>
                      <Badge className={getStatusColor(order.status)}>
                        {order.status.replace("_", " ").toUpperCase()}
                      </Badge>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      <p>Order Date: {new Date(order.date).toLocaleDateString()}</p>
                      {order.status === "delivered" && order.deliveredDate && (
                        <p>Delivered: {new Date(order.deliveredDate).toLocaleDateString()}</p>
                      )}
                      {order.status === "in_transit" && order.estimatedDelivery && (
                        <p>Estimated Delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}</p>
                      )}
                    </div>

                    <div className="flex items-center space-x-4">
                      {order.items.slice(0, 3).map((item, index) => (
                        <img
                          key={index}
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      ))}
                      {order.items.length > 3 && (
                        <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                          <span className="text-sm font-medium">+{order.items.length - 3}</span>
                        </div>
                      )}
                    </div>

                    <p className="font-semibold text-foreground">Total: Rs. {order.total}</p>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Link href={`/track-order?order=${order.id}`}>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Eye className="w-4 h-4 mr-2" />
                        Track Order
                      </Button>
                    </Link>

                    {order.status === "delivered" && (
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Star className="w-4 h-4 mr-2" />
                        Review
                      </Button>
                    )}

                    {(order.status === "delivered" || order.status === "cancelled") && (
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reorder
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
