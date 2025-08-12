import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Wind,
  Droplets,
  Eye,
  Thermometer,
  Umbrella,
  Calendar,
  MapPin,
  Activity,
  Shirt,
  Car,
  Plane,
  Clock,
  Zap,
  Heart,
  Brain,
  AlertTriangle,
  CheckCircle,
  Coffee,
  Utensils,
  Waves,
  TreePine,
  Sparkles,
  Target,
  TrendingUp,
  Bell,
  Users,
  Star,
  Crown,
  Diamond,
  Trophy,
  Sunrise,
  Sunset,
  Navigation,
  RefreshCw
} from "lucide-react";

interface WeatherCondition {
  id: string;
  time: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  uvIndex: number;
  precipitation: number;
  pressure: number;
  visibility: number;
}

interface ActivityRecommendation {
  id: string;
  activity: string;
  suitability: "excellent" | "good" | "fair" | "poor";
  reason: string;
  bestTime: string;
  tips: string[];
  icon: any;
  priority: "high" | "medium" | "low";
}

interface PersonalAlert {
  id: string;
  type: "outfit" | "health" | "travel" | "activity" | "dining";
  title: string;
  message: string;
  recommendation: string;
  priority: "high" | "medium" | "low";
  icon: any;
}

const mockWeatherData: WeatherCondition = {
  id: "current",
  time: new Date().toISOString(),
  temperature: 78,
  feelsLike: 82,
  condition: "Partly Cloudy",
  icon: "partly-cloudy",
  humidity: 65,
  windSpeed: 8,
  windDirection: "SW",
  uvIndex: 6,
  precipitation: 15,
  pressure: 30.1,
  visibility: 10
};

const mockActivityRecommendations: ActivityRecommendation[] = [
  {
    id: "golf",
    activity: "Golf",
    suitability: "excellent",
    reason: "Perfect conditions with light breeze and comfortable temperature",
    bestTime: "7:00 AM - 11:00 AM",
    tips: [
      "Bring sun protection (UV 6)",
      "Light, breathable clothing recommended",
      "Stay hydrated - warm conditions",
      "Consider early tee time to avoid afternoon heat"
    ],
    icon: Trophy,
    priority: "high"
  },
  {
    id: "tennis",
    activity: "Tennis",
    suitability: "good",
    reason: "Warm but manageable with gentle breeze",
    bestTime: "6:00 AM - 10:00 AM, 5:00 PM - 7:00 PM",
    tips: [
      "Avoid midday sessions (too warm)",
      "Court surface may be hot - choose shaded courts",
      "Bring extra water and towels"
    ],
    icon: Target,
    priority: "medium"
  },
  {
    id: "pool",
    activity: "Pool & Aquatics",
    suitability: "excellent",
    reason: "Ideal temperature for outdoor swimming and poolside relaxation",
    bestTime: "All day",
    tips: [
      "Perfect pool weather!",
      "Water temperature ideal at 82°F",
      "Great for poolside dining",
      "Don't forget sunscreen reapplication"
    ],
    icon: Waves,
    priority: "high"
  },
  {
    id: "dining",
    activity: "Outdoor Dining",
    suitability: "excellent",
    reason: "Pleasant evening conditions for terrace dining",
    bestTime: "6:00 PM - 9:00 PM",
    tips: [
      "Reserve terrace tables early",
      "Light breeze perfect for al fresco dining",
      "No rain expected - ideal for outdoor events"
    ],
    icon: Utensils,
    priority: "high"
  },
  {
    id: "spa",
    activity: "Spa & Wellness",
    suitability: "good",
    reason: "Warm weather perfect for post-treatment relaxation",
    bestTime: "Any time",
    tips: [
      "Outdoor relaxation areas available",
      "Perfect for post-massage terrace time",
      "Hydration treatments recommended in warm weather"
    ],
    icon: Heart,
    priority: "medium"
  }
];

const mockPersonalAlerts: PersonalAlert[] = [
  {
    id: "outfit",
    type: "outfit",
    title: "Outfit Recommendation",
    message: "Light, breathable fabrics recommended for today's conditions",
    recommendation: "Cotton or linen clothing, breathable shoes, sun hat, sunglasses",
    priority: "medium",
    icon: Shirt
  },
  {
    id: "travel",
    type: "travel",
    title: "Travel Conditions",
    message: "Excellent visibility and clear skies for travel to the club",
    recommendation: "Perfect driving conditions. Consider convertible weather!",
    priority: "low",
    icon: Car
  },
  {
    id: "health",
    type: "health",
    title: "Health Advisory",
    message: "UV index is moderate - sun protection recommended",
    recommendation: "SPF 30+ sunscreen, reapply every 2 hours, seek shade during peak hours",
    priority: "high",
    icon: Heart
  },
  {
    id: "dining",
    type: "dining",
    title: "Dining Experience",
    message: "Perfect evening for outdoor dining on the terrace",
    recommendation: "Reserve terrace seating for dinner - ideal weather for al fresco dining",
    priority: "medium",
    icon: Utensils
  }
];

const hourlyForecast = Array.from({ length: 24 }, (_, i) => ({
  time: new Date(Date.now() + i * 60 * 60 * 1000).toLocaleTimeString('en-US', { hour: 'numeric' }),
  temperature: 78 + Math.sin(i / 4) * 8 + Math.random() * 4 - 2,
  condition: i < 8 ? "Clear" : i < 16 ? "Partly Cloudy" : "Clear",
  precipitation: i > 14 && i < 18 ? Math.random() * 20 : Math.random() * 5,
  icon: i < 8 ? Sun : i < 16 ? Cloud : Sun
}));

const dailyForecast = Array.from({ length: 7 }, (_, i) => {
  const date = new Date(Date.now() + i * 24 * 60 * 60 * 1000);
  return {
    date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
    high: 78 + Math.random() * 10 - 5,
    low: 65 + Math.random() * 8 - 4,
    condition: ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain"][Math.floor(Math.random() * 4)],
    precipitation: Math.random() * 30,
    icon: [Sun, Cloud, CloudRain, CloudSnow][Math.floor(Math.random() * 4)]
  };
});

function getConditionIcon(condition: string) {
  switch (condition.toLowerCase()) {
    case 'clear':
    case 'sunny':
      return Sun;
    case 'partly cloudy':
    case 'cloudy':
      return Cloud;
    case 'rain':
    case 'light rain':
      return CloudRain;
    case 'snow':
      return CloudSnow;
    default:
      return Sun;
  }
}

function getSuitabilityColor(suitability: string) {
  switch (suitability) {
    case 'excellent':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'good':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'fair':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'poor':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

function getPriorityColor(priority: string) {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export default function MemberWeatherIntelligence() {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [weatherData, setWeatherData] = useState<WeatherCondition>(mockWeatherData);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const refreshWeather = () => {
    setLastUpdated(new Date());
    // Simulate data refresh
    setWeatherData({
      ...weatherData,
      temperature: weatherData.temperature + (Math.random() - 0.5) * 2
    });
  };

  const CurrentWeatherIcon = getConditionIcon(weatherData.condition);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-green-600 text-white">
        <div className="px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                  <CurrentWeatherIcon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
                    Your Personal Weather Guide
                  </h1>
                  <p className="text-xl text-blue-100">
                    Tailored insights for your perfect club experience
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold mb-2">{Math.round(weatherData.temperature)}°F</div>
                <div className="text-xl text-blue-100">Feels like {Math.round(weatherData.feelsLike)}°F</div>
                <div className="text-blue-200 mt-2">{weatherData.condition}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4" />
                Riverside Country Club
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Clock className="w-4 h-4" />
                Last updated: {lastUpdated.toLocaleTimeString()}
              </div>
            </div>
            <Button onClick={refreshWeather} variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="forecast">Forecast</TabsTrigger>
            <TabsTrigger value="personal">Personal</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Current Conditions Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-orange-600" />
                    Current Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <CurrentWeatherIcon className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                      <div className="text-3xl font-bold text-slate-900 mb-2">
                        {Math.round(weatherData.temperature)}°F
                      </div>
                      <div className="text-slate-600">{weatherData.condition}</div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Feels Like</span>
                        <span className="font-semibold">{Math.round(weatherData.feelsLike)}°F</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Humidity</span>
                        <span className="font-semibold">{weatherData.humidity}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Wind</span>
                        <span className="font-semibold">{weatherData.windSpeed} mph {weatherData.windDirection}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">UV Index</span>
                        <span className="font-semibold">{weatherData.uvIndex}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Umbrella className="w-5 h-5 text-blue-600" />
                    Rain Chance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {weatherData.precipitation}%
                    </div>
                    <div className="text-sm text-slate-600 mb-4">Next 24 hours</div>
                    <Progress value={weatherData.precipitation} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-600" />
                    Perfect For
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockActivityRecommendations.slice(0, 3).map((activity) => {
                      const IconComponent = activity.icon;
                      return (
                        <div key={activity.id} className="flex items-center gap-3">
                          <IconComponent className="w-5 h-5 text-green-600" />
                          <div>
                            <div className="font-semibold text-sm">{activity.activity}</div>
                            <Badge className={getSuitabilityColor(activity.suitability)}>
                              {activity.suitability}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Personal Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-amber-600" />
                  Personal Weather Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockPersonalAlerts.map((alert) => {
                    const IconComponent = alert.icon;
                    return (
                      <div key={alert.id} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                        <div className={`p-2 rounded-lg ${getPriorityColor(alert.priority)}`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 mb-1">{alert.title}</h4>
                          <p className="text-sm text-slate-600 mb-2">{alert.message}</p>
                          <p className="text-sm font-medium text-slate-800">{alert.recommendation}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activities" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockActivityRecommendations.map((activity) => {
                const IconComponent = activity.icon;
                return (
                  <Card key={activity.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <IconComponent className="w-5 h-5 text-blue-600" />
                          {activity.activity}
                        </CardTitle>
                        <Badge className={getSuitabilityColor(activity.suitability)}>
                          {activity.suitability}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <p className="text-slate-600">{activity.reason}</p>
                        <div>
                          <p className="font-semibold text-sm text-slate-900 mb-1">Best Time:</p>
                          <p className="text-sm text-blue-600">{activity.bestTime}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-slate-900 mb-2">Tips:</p>
                          <ul className="space-y-1">
                            {activity.tips.map((tip, index) => (
                              <li key={index} className="text-sm text-slate-600 flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="forecast" className="space-y-8">
            {/* Hourly Forecast */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  24-Hour Forecast
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-8 gap-4">
                  {hourlyForecast.slice(0, 8).map((hour, index) => {
                    const IconComponent = hour.icon;
                    return (
                      <div key={index} className="text-center p-3 bg-slate-50 rounded-lg">
                        <div className="text-sm font-medium text-slate-600 mb-2">{hour.time}</div>
                        <IconComponent className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <div className="font-bold text-slate-900">{Math.round(hour.temperature)}°</div>
                        <div className="text-xs text-slate-500 mt-1">{Math.round(hour.precipitation)}%</div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* 7-Day Forecast */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  7-Day Forecast
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dailyForecast.map((day, index) => {
                    const IconComponent = day.icon;
                    return (
                      <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-12 text-sm font-medium text-slate-600">
                            {day.date}
                          </div>
                          <IconComponent className="w-8 h-8 text-blue-600" />
                          <div className="text-sm text-slate-600">{day.condition}</div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-sm text-blue-600">
                            {Math.round(day.precipitation)}% rain
                          </div>
                          <div className="text-right">
                            <span className="font-bold text-slate-900">{Math.round(day.high)}°</span>
                            <span className="text-slate-500 ml-2">{Math.round(day.low)}°</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="personal" className="space-y-8">
            {/* Detailed Personal Recommendations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shirt className="w-5 h-5 text-purple-600" />
                    What to Wear
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Perfect Outfit for Today</h4>
                      <ul className="space-y-2 text-sm text-blue-800">
                        <li>• Light cotton or linen shirt</li>
                        <li>• Breathable chinos or golf shorts</li>
                        <li>• Comfortable walking shoes</li>
                        <li>• Sun hat and sunglasses</li>
                        <li>• Light jacket for evening (optional)</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-amber-50 rounded-lg">
                      <h4 className="font-semibold text-amber-900 mb-2">Sun Protection</h4>
                      <p className="text-sm text-amber-800">
                        UV index is {weatherData.uvIndex} - bring SPF 30+ sunscreen and reapply every 2 hours
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-red-600" />
                    Health & Comfort
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">Hydration Reminder</h4>
                      <p className="text-sm text-green-800">
                        With temperatures at {Math.round(weatherData.temperature)}°F, drink water regularly. 
                        Aim for 8-10 glasses throughout your club visit.
                      </p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Comfort Tips</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Seek shade during peak hours (11 AM - 3 PM)</li>
                        <li>• Use covered walkways when possible</li>
                        <li>• Consider indoor activities during hottest part of day</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Car className="w-5 h-5 text-gray-600" />
                    Travel Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <div>
                        <p className="font-semibold text-green-900">Excellent Driving Conditions</p>
                        <p className="text-sm text-slate-600">Clear visibility, no precipitation expected</p>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <p className="text-sm text-slate-600">
                        Visibility: {weatherData.visibility} miles<br />
                        No weather-related travel delays expected<br />
                        Perfect convertible weather!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                    Planning Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">Today's Highlights</h4>
                      <ul className="space-y-1 text-sm text-green-800">
                        <li>• Early morning golf (7-11 AM)</li>
                        <li>• Poolside lunch (12-2 PM)</li>
                        <li>• Terrace dinner (6-9 PM)</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Weekend Outlook</h4>
                      <p className="text-sm text-blue-800">
                        Similar conditions expected through the weekend - perfect for outdoor events and activities
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
