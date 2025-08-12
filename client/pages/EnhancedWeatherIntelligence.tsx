import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Wind,
  Thermometer,
  Droplets,
  Eye,
  Activity,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Clock,
  MapPin,
  Zap,
  Umbrella,
  TreePine,
  Users,
  Car,
  Coffee,
  Utensils,
  Waves,
  Mountain,
  Sunrise,
  Sunset,
  Navigation,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Target,
  Brain,
  Lightbulb,
  Settings,
  Bell,
  Smartphone,
  Mail,
  MessageSquare,
  Shield,
  Leaf,
  Snowflake,
  CloudLightning,
  Gauge,
  Compass,
  Timer,
  Award,
  Star,
  Heart,
  Building,
  Plane,
  Globe,
  Wifi,
  Radio,
} from "lucide-react";

interface WeatherData {
  current: {
    temperature: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    windDirection: string;
    pressure: number;
    visibility: number;
    uvIndex: number;
    condition: string;
    icon: string;
    precipitationChance: number;
    dewPoint: number;
    cloudCover: number;
  };
  hourly: Array<{
    time: string;
    temperature: number;
    condition: string;
    precipitationChance: number;
    windSpeed: number;
  }>;
  daily: Array<{
    date: string;
    high: number;
    low: number;
    condition: string;
    precipitationChance: number;
    windSpeed: number;
    humidity: number;
  }>;
  alerts: Array<{
    id: string;
    type: "severe" | "moderate" | "watch";
    title: string;
    description: string;
    startTime: string;
    endTime: string;
    severity: number;
  }>;
}

interface AIInsight {
  id: string;
  category: "operations" | "events" | "facilities" | "member-experience" | "revenue" | "safety";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  impact: string;
  recommendations: string[];
  confidence: number;
  estimatedRevenue?: string;
  membersSaved?: number;
  timeToAct?: string;
}

const mockWeatherData: WeatherData = {
  current: {
    temperature: 74,
    feelsLike: 78,
    humidity: 65,
    windSpeed: 8,
    windDirection: "SW",
    pressure: 30.15,
    visibility: 10,
    uvIndex: 6,
    condition: "Partly Cloudy",
    icon: "partly-cloudy",
    precipitationChance: 20,
    dewPoint: 62,
    cloudCover: 35
  },
  hourly: [
    { time: "2:00 PM", temperature: 75, condition: "Sunny", precipitationChance: 10, windSpeed: 7 },
    { time: "3:00 PM", temperature: 76, condition: "Partly Cloudy", precipitationChance: 15, windSpeed: 8 },
    { time: "4:00 PM", temperature: 74, condition: "Partly Cloudy", precipitationChance: 20, windSpeed: 9 },
    { time: "5:00 PM", temperature: 72, condition: "Cloudy", precipitationChance: 30, windSpeed: 10 },
    { time: "6:00 PM", temperature: 70, condition: "Light Rain", precipitationChance: 60, windSpeed: 12 },
  ],
  daily: [
    { date: "Today", high: 76, low: 62, condition: "Partly Cloudy", precipitationChance: 30, windSpeed: 8, humidity: 65 },
    { date: "Tomorrow", high: 68, low: 55, condition: "Rainy", precipitationChance: 80, windSpeed: 15, humidity: 85 },
    { date: "Friday", high: 72, low: 58, condition: "Partly Cloudy", precipitationChance: 20, windSpeed: 10, humidity: 60 },
    { date: "Saturday", high: 78, low: 64, condition: "Sunny", precipitationChance: 5, windSpeed: 6, humidity: 55 },
    { date: "Sunday", high: 80, low: 66, condition: "Sunny", precipitationChance: 0, windSpeed: 5, humidity: 50 },
  ],
  alerts: [
    {
      id: "alert1",
      type: "moderate",
      title: "Thunderstorm Watch",
      description: "Possible thunderstorms this evening with heavy rain and gusty winds",
      startTime: "6:00 PM",
      endTime: "10:00 PM",
      severity: 6
    }
  ]
};

const aiInsights: AIInsight[] = [
  {
    id: "insight1",
    category: "revenue",
    priority: "high",
    title: "Tomorrow's Rain = Indoor Revenue Opportunity",
    description: "80% chance of rain tomorrow will drive members indoors. Spa bookings typically increase 340% on rainy days.",
    impact: "High revenue potential from indoor services",
    recommendations: [
      "Increase spa staff by 60% tomorrow",
      "Promote indoor dining specials via Bulk Chirp",
      "Open additional private dining rooms",
      "Offer 'Rainy Day Wellness Packages'"
    ],
    confidence: 92,
    estimatedRevenue: "$15,000-$22,000",
    timeToAct: "Next 4 hours"
  },
  {
    id: "insight2",
    category: "events",
    priority: "high",
    title: "Perfect Weekend Weather for Outdoor Events",
    description: "Saturday-Sunday forecast shows ideal conditions (78-80°F, 0-5% rain, light winds) for outdoor activities.",
    impact: "Peak attendance potential for outdoor events",
    recommendations: [
      "Schedule additional golf tournaments",
      "Organize poolside events and activities",
      "Open all outdoor dining areas",
      "Plan outdoor fitness classes"
    ],
    confidence: 88,
    estimatedRevenue: "$35,000-$45,000",
    membersSaved: 150,
    timeToAct: "24 hours"
  },
  {
    id: "insight3",
    category: "safety",
    priority: "high",
    title: "Lightning Safety Protocol Required",
    description: "Thunderstorm alert for this evening requires immediate safety protocols for outdoor areas.",
    impact: "Member safety and liability protection",
    recommendations: [
      "Close golf course at 5:30 PM",
      "Move poolside events indoors",
      "Alert groundskeeping to secure equipment",
      "Send safety notifications to members"
    ],
    confidence: 95,
    timeToAct: "Immediate (next 2 hours)"
  },
  {
    id: "insight4",
    category: "operations",
    priority: "medium",
    title: "Optimal Irrigation Window Tonight",
    description: "Clear skies and low winds tonight create perfect conditions for irrigation systems.",
    impact: "Water efficiency and landscape maintenance",
    recommendations: [
      "Run full irrigation cycle 11 PM - 4 AM",
      "Skip morning watering systems",
      "Schedule landscape maintenance for early morning"
    ],
    confidence: 85,
    timeToAct: "Next 8 hours"
  },
  {
    id: "insight5",
    category: "member-experience",
    priority: "medium",
    title: "High UV Alert - Member Wellness Opportunity",
    description: "UV index of 6 requires member protection but creates opportunities for sun-safety services.",
    impact: "Enhanced member care and additional service revenue",
    recommendations: [
      "Deploy shade structures on terraces",
      "Offer complimentary sunscreen at pool",
      "Promote UV protection packages at spa",
      "Send sun safety tips via member app"
    ],
    confidence: 78,
    estimatedRevenue: "$2,000-$3,500",
    membersSaved: 75
  },
  {
    id: "insight6",
    category: "facilities",
    priority: "low",
    title: "HVAC Optimization Opportunity",
    description: "Tonight's cool temperatures (62°F low) allow for HVAC system maintenance and energy savings.",
    impact: "Reduced energy costs and system maintenance",
    recommendations: [
      "Reduce HVAC cooling by 30% after 10 PM",
      "Schedule filter replacements for early morning",
      "Open windows in common areas overnight"
    ],
    confidence: 82,
    timeToAct: "Next 6 hours"
  }
];

export default function EnhancedWeatherIntelligence() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("today");
  const [activeInsightCategory, setActiveInsightCategory] = useState("all");
  const [weatherData, setWeatherData] = useState<WeatherData>(mockWeatherData);
  const [showActionDialog, setShowActionDialog] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState<AIInsight | null>(null);

  const filteredInsights = aiInsights.filter(insight => 
    activeInsightCategory === "all" || insight.category === activeInsightCategory
  );

  const getConditionIcon = (condition: string) => {
    const icons = {
      "Sunny": Sun,
      "Partly Cloudy": Cloud,
      "Cloudy": Cloud,
      "Rainy": CloudRain,
      "Light Rain": CloudRain,
      "Thunderstorm": CloudLightning,
      "Snow": CloudSnow
    };
    return icons[condition as keyof typeof icons] || Cloud;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "border-red-200 bg-red-50 text-red-800";
      case "medium": return "border-yellow-200 bg-yellow-50 text-yellow-800";
      case "low": return "border-green-200 bg-green-50 text-green-800";
      default: return "border-gray-200 bg-gray-50 text-gray-800";
    }
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      "operations": Settings,
      "events": Calendar,
      "facilities": Building,
      "member-experience": Heart,
      "revenue": TrendingUp,
      "safety": Shield
    };
    return icons[category as keyof typeof icons] || Activity;
  };

  const executeRecommendation = (insight: AIInsight, recommendation: string) => {
    console.log(`Executing: ${recommendation} for insight: ${insight.title}`);
    alert(`Action initiated: ${recommendation}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-2xl">
                    <Cloud className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                      Weather Intelligence Command
                    </h1>
                    <p className="text-xl text-blue-100">
                      AI-Powered Climate Analytics & Operational Insights
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-blue-200">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    <span className="text-sm font-medium">Predictive Analytics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    <span className="text-sm font-medium">Revenue Optimization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    <span className="text-sm font-medium">Safety Intelligence</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Bell className="w-4 h-4 mr-2" />
                  Alert Settings
                </Button>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg">
                  <Zap className="w-4 h-4 mr-2" />
                  Auto-Execute AI
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-12 py-12 max-w-7xl mx-auto space-y-8">
        {/* Current Weather Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <Card className="lg:col-span-2 border-0 shadow-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Current Conditions</h2>
                  <p className="text-blue-100">Live weather data & sensors</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold">{weatherData.current.temperature}°F</div>
                  <div className="text-blue-100">Feels like {weatherData.current.feelsLike}°F</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Droplets className="w-5 h-5 text-blue-200" />
                  <div>
                    <div className="text-sm text-blue-200">Humidity</div>
                    <div className="font-semibold">{weatherData.current.humidity}%</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Wind className="w-5 h-5 text-blue-200" />
                  <div>
                    <div className="text-sm text-blue-200">Wind</div>
                    <div className="font-semibold">{weatherData.current.windSpeed} mph {weatherData.current.windDirection}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-blue-200" />
                  <div>
                    <div className="text-sm text-blue-200">Visibility</div>
                    <div className="font-semibold">{weatherData.current.visibility} mi</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Sun className="w-5 h-5 text-blue-200" />
                  <div>
                    <div className="text-sm text-blue-200">UV Index</div>
                    <div className="font-semibold">{weatherData.current.uvIndex}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                Active Alerts
              </h3>
              {weatherData.alerts.map((alert) => (
                <div key={alert.id} className="p-3 bg-orange-50 border border-orange-200 rounded-lg mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-orange-900">{alert.title}</h4>
                    <Badge className="bg-orange-100 text-orange-800">{alert.type}</Badge>
                  </div>
                  <p className="text-sm text-orange-700 mb-2">{alert.description}</p>
                  <div className="text-xs text-orange-600">
                    {alert.startTime} - {alert.endTime}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-green-500" />
                Impact Meter
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Revenue Impact</span>
                    <span className="font-semibold text-green-600">+$52K potential</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Member Satisfaction</span>
                    <span className="font-semibold text-blue-600">+240 members</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Operational Efficiency</span>
                    <span className="font-semibold text-purple-600">92% optimized</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights Section */}
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-600" />
                AI Weather Intelligence & Recommendations
              </CardTitle>
              <div className="flex gap-2">
                <Select value={activeInsightCategory} onValueChange={setActiveInsightCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="revenue">💰 Revenue Opportunities</SelectItem>
                    <SelectItem value="safety">🛡️ Safety & Security</SelectItem>
                    <SelectItem value="events">📅 Event Operations</SelectItem>
                    <SelectItem value="facilities">🏢 Facility Management</SelectItem>
                    <SelectItem value="member-experience">❤️ Member Experience</SelectItem>
                    <SelectItem value="operations">⚙️ Operations</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredInsights.map((insight) => {
                const CategoryIcon = getCategoryIcon(insight.category);
                return (
                  <Card key={insight.id} className={`border-l-4 ${getPriorityColor(insight.priority)} hover:shadow-lg transition-all`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <CategoryIcon className="w-6 h-6" />
                          <div>
                            <h3 className="font-semibold text-slate-900">{insight.title}</h3>
                            <Badge className={`text-xs capitalize ${getPriorityColor(insight.priority)}`}>
                              {insight.priority} priority
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-slate-700">
                            {insight.confidence}% confidence
                          </div>
                          {insight.timeToAct && (
                            <div className="text-xs text-orange-600 font-medium">
                              ⏰ {insight.timeToAct}
                            </div>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-slate-700 mb-3">{insight.description}</p>
                      
                      <div className="bg-slate-50 p-3 rounded-lg mb-4">
                        <div className="text-xs font-medium text-slate-600 mb-2">IMPACT ANALYSIS</div>
                        <p className="text-sm text-slate-800">{insight.impact}</p>
                        <div className="flex gap-4 mt-2 text-xs">
                          {insight.estimatedRevenue && (
                            <span className="text-green-600 font-medium">
                              💰 {insight.estimatedRevenue}
                            </span>
                          )}
                          {insight.membersSaved && (
                            <span className="text-blue-600 font-medium">
                              👥 {insight.membersSaved} members
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-medium text-slate-600 mb-2">AI RECOMMENDATIONS</div>
                        {insight.recommendations.slice(0, 2).map((rec, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-blue-50 rounded border">
                            <span className="text-sm text-slate-700">{rec}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs"
                              onClick={() => executeRecommendation(insight, rec)}
                            >
                              Execute
                            </Button>
                          </div>
                        ))}
                        {insight.recommendations.length > 2 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full text-xs"
                            onClick={() => {
                              setSelectedInsight(insight);
                              setShowActionDialog(true);
                            }}
                          >
                            View All {insight.recommendations.length} Recommendations
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Weather Forecast */}
        <Tabs defaultValue="hourly" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="hourly">Hourly Forecast</TabsTrigger>
            <TabsTrigger value="daily">7-Day Forecast</TabsTrigger>
            <TabsTrigger value="sensors">Live Sensors</TabsTrigger>
          </TabsList>

          <TabsContent value="hourly">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle>24-Hour Detailed Forecast</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {weatherData.hourly.map((hour, index) => {
                    const Icon = getConditionIcon(hour.condition);
                    return (
                      <Card key={index} className="text-center p-4">
                        <div className="text-sm font-medium text-slate-600 mb-2">{hour.time}</div>
                        <Icon className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                        <div className="text-lg font-bold">{hour.temperature}°</div>
                        <div className="text-xs text-slate-600 mb-1">{hour.condition}</div>
                        <div className="text-xs text-blue-600">{hour.precipitationChance}% rain</div>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="daily">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle>Extended Forecast & Planning</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weatherData.daily.map((day, index) => {
                    const Icon = getConditionIcon(day.condition);
                    return (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50">
                        <div className="flex items-center gap-4">
                          <Icon className="w-8 h-8 text-blue-500" />
                          <div>
                            <div className="font-semibold">{day.date}</div>
                            <div className="text-sm text-slate-600">{day.condition}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-8">
                          <div className="text-center">
                            <div className="text-sm text-slate-600">High/Low</div>
                            <div className="font-semibold">{day.high}° / {day.low}°</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-slate-600">Rain</div>
                            <div className="font-semibold">{day.precipitationChance}%</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-slate-600">Wind</div>
                            <div className="font-semibold">{day.windSpeed} mph</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sensors">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Radio className="w-5 h-5 text-green-500" />
                    Environmental Sensors
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Air Quality Index</span>
                    <Badge className="bg-green-100 text-green-800">Good (42)</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Soil Moisture</span>
                    <span className="font-semibold">78%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Pool Temperature</span>
                    <span className="font-semibold">82°F</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Indoor CO2</span>
                    <Badge className="bg-blue-100 text-blue-800">Optimal (420 ppm)</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="w-5 h-5 text-blue-500" />
                    Golf Course Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Greens Speed</span>
                    <Badge className="bg-green-100 text-green-800">Championship (10.5)</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Fairway Firmness</span>
                    <span className="font-semibold">Firm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Cart Path Only</span>
                    <Badge className="bg-red-100 text-red-800">No</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Lightning Risk</span>
                    <Badge className="bg-orange-100 text-orange-800">Medium (6 PM)</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wifi className="w-5 h-5 text-purple-500" />
                    Smart Facility Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">HVAC Efficiency</span>
                    <Badge className="bg-green-100 text-green-800">92%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Irrigation System</span>
                    <Badge className="bg-blue-100 text-blue-800">Auto-Scheduled</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Outdoor Events</span>
                    <Badge className="bg-green-100 text-green-800">Optimal</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Energy Usage</span>
                    <Badge className="bg-green-100 text-green-800">15% Below Target</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Action Dialog */}
      <Dialog open={showActionDialog} onOpenChange={setShowActionDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Execute AI Recommendations</DialogTitle>
            <DialogDescription>
              {selectedInsight?.title} - All available actions
            </DialogDescription>
          </DialogHeader>
          {selectedInsight && (
            <div className="space-y-4">
              {selectedInsight.recommendations.map((rec, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="text-sm">{rec}</span>
                  <Button
                    size="sm"
                    onClick={() => executeRecommendation(selectedInsight, rec)}
                  >
                    Execute
                  </Button>
                </div>
              ))}
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowActionDialog(false)}>
                  Close
                </Button>
                <Button onClick={() => {
                  selectedInsight.recommendations.forEach(rec => executeRecommendation(selectedInsight, rec));
                  setShowActionDialog(false);
                }}>
                  Execute All
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
