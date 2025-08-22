import { CheckCircle, Circle, Clock, Package, Truck, MapPin, Home } from "lucide-react"

interface TimelineItem {
  status: string
  title: string
  description: string
  timestamp: string
  completed: boolean
  current?: boolean
}

interface OrderTrackerProps {
  timeline: TimelineItem[]
}

export function OrderTracker({ timeline }: OrderTrackerProps) {
  const getIcon = (status: string, completed: boolean, current?: boolean) => {
    const iconClass = `w-6 h-6 ${completed ? "text-green-500" : current ? "text-primary" : "text-muted-foreground"}`

    switch (status) {
      case "order_placed":
        return <Package className={iconClass} />
      case "confirmed":
        return <CheckCircle className={iconClass} />
      case "processing":
        return <Clock className={iconClass} />
      case "shipped":
        return <Truck className={iconClass} />
      case "in_transit":
        return <MapPin className={iconClass} />
      case "out_for_delivery":
        return <Truck className={iconClass} />
      case "delivered":
        return <Home className={iconClass} />
      default:
        return <Circle className={iconClass} />
    }
  }

  return (
    <div className="space-y-6">
      {timeline.map((item, index) => (
        <div key={index} className="flex items-start space-x-4">
          <div className="flex flex-col items-center">
            <div
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${
                item.completed
                  ? "bg-green-50 border-green-500"
                  : item.current
                    ? "bg-primary/10 border-primary"
                    : "bg-muted border-muted-foreground"
              }`}
            >
              {getIcon(item.status, item.completed, item.current)}
            </div>
            {index < timeline.length - 1 && (
              <div
                className={`w-0.5 h-12 mt-2 ${
                  item.completed ? "bg-green-500" : item.current ? "bg-primary" : "bg-muted-foreground"
                }`}
              />
            )}
          </div>

          <div className="flex-1 pb-8">
            <div className="flex items-center justify-between mb-1">
              <h3
                className={`font-semibold ${
                  item.completed ? "text-green-700" : item.current ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.title}
              </h3>
              <span className="text-sm text-muted-foreground">{item.timestamp}</span>
            </div>
            <p className="text-muted-foreground text-sm">{item.description}</p>
            {item.current && (
              <div className="mt-2">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-primary">Current Status</span>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
