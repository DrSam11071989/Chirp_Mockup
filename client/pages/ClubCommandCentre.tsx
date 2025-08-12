import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Brain,
  Activity,
  Users,
  DollarSign,
  Calendar,
  MapPin,
  TrendingUp,
  AlertTriangle,
  Zap,
  Cloud,
  Shield,
  Leaf,
  Heart,
  Trophy,
  Target,
  Eye,
  Bell,
  Settings,
  Wifi,
  Battery,
  Thermometer,
  Wind,
  Droplets,
  Sun,
  Moon,
  ChevronUp,
  ChevronDown,
  PlayCircle,
  PauseCircle,
  RefreshCw,
  BarChart3,
  PieChart,
  LineChart,
  Gauge,
  Radio,
  Smartphone,
  Camera,
  Mic,
  Volume2,
  Navigation,
  Clock,
  Star,
  TrendingDown,
} from "lucide-react";

const mockData = {
  liveKPIs: {
    attendance: { value: 347, trend: 12, target: 400, status: "good" },
    revenue: { value: 45280, trend: 8, target: 50000, status: "good" },
    weatherRisk: { value: 23, trend: -5, target: 50, status: "excellent" },
    energyEfficiency: { value: 87, trend: 3, target: 85, status: "excellent" },
    securityIndex: { value: 94, trend: 0, target: 90, status: "excellent" },
  },
  aiInsights: [
    {
      type: "prediction",
      title: "Rain Impact Alert",
      message: "Rain in 43 mins may cause 12% drop in outdoor seating",
      urgency: "medium",
      timeToAction: "40 minutes",
    },
    {
      type: "opportunity",
      title: "Revenue Optimization",
      message: "Hot weather perfect for pool-side drinks. Push cocktail specials now",
      urgency: "low",
      timeToAction: "15 minutes",
    },
    {
      type: "maintenance",
      title: "Predictive Alert",
      message: "Cart #7 showing early wear signs. Schedule maintenance this week",
      urgency: "low",
      timeToAction: "3 days",
    },
  ],
  membership: {
    currentCheckins: 127,
    vipMembers: 23,
    churnRisk: [
      { name: "Michael Johnson", risk: 87, reason: "Low engagement, missed events" },
      { name: "Sarah Williams", risk: 72, reason: "Complaint history, billing issues" },
    ],
    spendingHeatmap: {
      platinum: 2340,
      gold: 1890,
      silver: 1120,
    },
    upcomingEvents: [
      { type: "birthday", member: "Alexander Pemberton III", date: "Today" },
      { type: "anniversary", member: "Victoria Ashworth", date: "Tomorrow" },
    ],
  },
  events: {
    teeTimes: {
      occupied: 24,
      total: 36,
      nextAvailable: "2:30 PM",
    },
    pacePrediction: "4h 15m avg (normal)",
    tournament: {
      active: true,
      name: "Member-Guest Championship",
      leaders: ["Smith/Johnson", "Davis/Wilson", "Brown/Taylor"],
    },
  },
  fnb: {
    activeOrders: 15,
    outlets: [
      { name: "Main Dining", orders: 8, staff: 3, efficiency: 92 },
      { name: "Pro Shop", orders: 4, staff: 2, efficiency: 88 },
      { name: "Pool Bar", orders: 3, staff: 1, efficiency: 95 },
    ],
    inventory: [
      { item: "Premium Wine", level: 23, reorderPoint: 25, status: "low" },
      { item: "Steaks", level: 67, reorderPoint: 30, status: "good" },
    ],
  },
  weather: {
    current: {
      temp: 78,
      feelsLike: 82,
      humidity: 65,
      windSpeed: 8,
      uvIndex: 6,
      condition: "Partly Cloudy",
    },
    forecast: [
      { time: "Now", condition: "sunny", temp: 78, rain: 0 },
      { time: "1h", condition: "cloudy", temp: 77, rain: 15 },
      { time: "2h", condition: "rain", temp: 75, rain: 85 },
      { time: "3h", condition: "rain", temp: 73, rain: 60 },
    ],
    lightning: { distance: "12 miles", risk: "low" },
  },
  facilities: {
    course: {
      moisture: 78,
      turfQuality: 92,
      irrigation: "Auto",
      cartPaths: "Cart Path Only - Holes 3,7,12",
    },
    maintenance: [
      { equipment: "Mower #3", status: "operational", nextService: "2 days" },
      { equipment: "Cart #15", status: "warning", issue: "Battery low" },
      { equipment: "HVAC Zone 2", status: "optimal", efficiency: 94 },
    ],
  },
  security: {
    cameras: { active: 24, alerts: 1 },
    incidents: { today: 0, week: 2, trend: "down" },
    staffResponse: { avgTime: "3.2 min", target: "< 5 min" },
    emergencyReadiness: 98,
  },
  sustainability: {
    energy: { usage: 2340, trend: -8, efficiency: 87 },
    water: { usage: 15600, trend: -12, efficiency: 92 },
    waste: { reduction: 34, recycling: 78 },
    carbonFootprint: { today: 234, target: 200, trend: -15 },
  },
  sentiment: {
    overall: 4.6,
    trending: ["Great Service", "Weather Perfect", "Food Quality"],
    alerts: ["Slow WiFi complaints", "Pool temperature cold"],
  },
};

export default function ClubCommandCentre() {
  const [selectedMode, setSelectedMode] = useState("operations");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isNightMode, setIsNightMode] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "text-green-600 bg-green-50 border-green-200";
      case "good": return "text-blue-600 bg-blue-50 border-blue-200";
      case "warning": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "critical": return "text-red-600 bg-red-50 border-red-200";
      default: return "text-slate-600 bg-slate-50 border-slate-200";
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high": return "border-l-red-500 bg-red-50";
      case "medium": return "border-l-yellow-500 bg-yellow-50";
      case "low": return "border-l-blue-500 bg-blue-50";
      default: return "border-l-slate-500 bg-slate-50";
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isNightMode ? 'bg-slate-900 text-white' : 'bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50'}`}>
      {/* Header with Live KPIs */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 text-white shadow-2xl">
        <div className="px-8 py-6">
          <div className="max-w-7xl mx-auto">
            {/* Header Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Club Command Centre</h1>
                  <p className="text-blue-200">{currentTime.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Mode Selector */}
                <div className="flex bg-white/10 rounded-lg p-1">
                  {["operations", "events", "crisis"].map((mode) => (
                    <Button
                      key={mode}
                      variant={selectedMode === mode ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setSelectedMode(mode)}
                      className={selectedMode === mode ? "bg-blue-600 text-white" : "text-blue-200 hover:text-white"}
                    >
                      {mode.charAt(0).toUpperCase() + mode.slice(1)}
                    </Button>
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsNightMode(!isNightMode)}
                  className="border-white/30 text-white hover:bg-white/20"
                >
                  {isNightMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {/* Live KPI Rings */}
            <div className="grid grid-cols-5 gap-6">
              {Object.entries(mockData.liveKPIs).map(([key, kpi]) => (
                <Card key={key} className="bg-white/10 border-white/20 backdrop-blur-sm">
                  <CardContent className="p-4 text-center">
                    <div className="relative mb-3">
                      <div className="w-16 h-16 mx-auto">
                        <svg className="w-16 h-16 transform -rotate-90">
                          <circle
                            cx="32"
                            cy="32"
                            r="28"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="4"
                            fill="none"
                          />
                          <circle
                            cx="32"
                            cy="32"
                            r="28"
                            stroke={kpi.status === "excellent" ? "#10b981" : kpi.status === "good" ? "#3b82f6" : "#f59e0b"}
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray={`${(kpi.value / kpi.target) * 175.929} 175.929`}
                            className="transition-all duration-1000"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-lg font-bold text-white">
                            {typeof kpi.value === 'number' && kpi.value > 1000 
                              ? `${(kpi.value / 1000).toFixed(0)}k` 
                              : kpi.value}
                          </span>
                        </div>
                      </div>
                    </div>
                    <h3 className="text-sm font-medium text-blue-200 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </h3>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      {kpi.trend > 0 ? (
                        <TrendingUp className="w-3 h-3 text-green-400" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-400" />
                      )}
                      <span className={`text-xs ${kpi.trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {Math.abs(kpi.trend)}%
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* AI Insights Ticker */}
          <Card className="border-0 shadow-xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Live AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0">
                {mockData.aiInsights.map((insight, index) => (
                  <div key={index} className={`p-4 border-l-4 ${getUrgencyColor(insight.urgency)} border-b last:border-b-0`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900">{insight.title}</h4>
                        <p className="text-sm text-slate-600">{insight.message}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="text-xs">
                          {insight.timeToAction}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Functional Boards */}
          <Tabs defaultValue="membership" className="space-y-6">
            <TabsList className="grid w-full grid-cols-8">
              <TabsTrigger value="membership">Membership</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
              <TabsTrigger value="fnb">F&B</TabsTrigger>
              <TabsTrigger value="weather">Weather</TabsTrigger>
              <TabsTrigger value="facilities">Facilities</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="sustainability">Sustainability</TabsTrigger>
              <TabsTrigger value="sentiment">Sentiment</TabsTrigger>
            </TabsList>

            {/* Membership & Guest Insights */}
            <TabsContent value="membership" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-600" />
                      Live Check-ins
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {mockData.membership.currentCheckins}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Badge className="bg-amber-100 text-amber-800">
                        {mockData.membership.vipMembers} VIP
                      </Badge>
                      <span>members on-site</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                      Churn Risk
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockData.membership.churnRisk.map((member, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">{member.name}</p>
                          <p className="text-xs text-slate-500">{member.reason}</p>
                        </div>
                        <Badge className={member.risk > 80 ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"}>
                          {member.risk}% risk
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-green-600" />
                      Spending Heatmap
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.entries(mockData.membership.spendingHeatmap).map(([tier, amount]) => (
                      <div key={tier} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="capitalize font-medium">{tier}</span>
                          <span>${amount}</span>
                        </div>
                        <Progress value={(amount / 2500) * 100} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-purple-600" />
                    VIP Occasions Today
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {mockData.membership.upcomingEvents.map((event, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                          {event.type === "birthday" ? "🎂" : "🎉"}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{event.member}</p>
                          <p className="text-sm text-purple-600 capitalize">{event.type} - {event.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Events & Tee Time Management */}
            <TabsContent value="events" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-green-600" />
                      Tee Sheet Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-green-600">
                          {mockData.events.teeTimes.occupied}/{mockData.events.teeTimes.total}
                        </div>
                        <p className="text-sm text-slate-600">Occupied Slots</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold">{mockData.events.teeTimes.nextAvailable}</p>
                        <p className="text-sm text-slate-600">Next Available</p>
                      </div>
                    </div>
                    <Progress 
                      value={(mockData.events.teeTimes.occupied / mockData.events.teeTimes.total) * 100} 
                      className="h-3" 
                    />
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-blue-600" />
                      Pace of Play
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        {mockData.events.pacePrediction}
                      </div>
                      <Badge className="bg-green-100 text-green-800">Normal Pace</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {mockData.events.tournament.active && (
                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-600" />
                      Live Tournament: {mockData.events.tournament.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      {mockData.events.tournament.leaders.map((team, index) => (
                        <div key={index} className="text-center p-4 bg-amber-50 rounded-lg">
                          <div className="text-lg font-bold text-amber-800">#{index + 1}</div>
                          <div className="text-sm font-medium">{team}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* F&B & Concessions */}
            <TabsContent value="fnb" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-orange-600" />
                      Live Orders
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-3xl font-bold text-orange-600 mb-4">
                      {mockData.fnb.activeOrders} Active Orders
                    </div>
                    {mockData.fnb.outlets.map((outlet, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                        <div>
                          <p className="font-medium">{outlet.name}</p>
                          <p className="text-sm text-slate-600">{outlet.orders} orders • {outlet.staff} staff</p>
                        </div>
                        <Badge className={outlet.efficiency > 90 ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                          {outlet.efficiency}% efficiency
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                      Inventory Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockData.fnb.inventory.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{item.item}</p>
                          <p className="text-sm text-slate-600">Reorder at {item.reorderPoint} units</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">{item.level}</div>
                          <Badge className={item.status === "low" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}>
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Weather Intelligence */}
            <TabsContent value="weather" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Cloud className="w-5 h-5 text-blue-600" />
                      Current Conditions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">{mockData.weather.current.temp}°F</div>
                        <p className="text-sm text-slate-600">Feels like {mockData.weather.current.feelsLike}°F</p>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold">{mockData.weather.current.condition}</div>
                        <p className="text-sm text-slate-600">UV Index: {mockData.weather.current.uvIndex}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                      <div className="text-center">
                        <Droplets className="w-6 h-6 mx-auto text-blue-500 mb-1" />
                        <div className="font-bold">{mockData.weather.current.humidity}%</div>
                        <div className="text-xs text-slate-600">Humidity</div>
                      </div>
                      <div className="text-center">
                        <Wind className="w-6 h-6 mx-auto text-slate-500 mb-1" />
                        <div className="font-bold">{mockData.weather.current.windSpeed} mph</div>
                        <div className="text-xs text-slate-600">Wind</div>
                      </div>
                      <div className="text-center">
                        <Zap className="w-6 h-6 mx-auto text-yellow-500 mb-1" />
                        <div className="font-bold">{mockData.weather.lightning.distance}</div>
                        <div className="text-xs text-slate-600">Lightning</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-purple-600" />
                      Forecast Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockData.weather.forecast.map((forecast, index) => (
                        <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                          <div className="flex items-center gap-3">
                            <span className="font-medium text-sm">{forecast.time}</span>
                            <span className="text-sm">{forecast.condition}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-bold">{forecast.temp}°F</span>
                            <Badge className={forecast.rain > 50 ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}>
                              {forecast.rain}% rain
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Other tabs would be implemented similarly... */}
            <TabsContent value="facilities">
              <div className="text-center py-12">
                <p className="text-slate-600">Facilities management panel coming soon...</p>
              </div>
            </TabsContent>

            <TabsContent value="security">
              <div className="text-center py-12">
                <p className="text-slate-600">Security monitoring panel coming soon...</p>
              </div>
            </TabsContent>

            <TabsContent value="sustainability">
              <div className="text-center py-12">
                <p className="text-slate-600">Sustainability metrics panel coming soon...</p>
              </div>
            </TabsContent>

            <TabsContent value="sentiment">
              <div className="text-center py-12">
                <p className="text-slate-600">Member sentiment analysis panel coming soon...</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
