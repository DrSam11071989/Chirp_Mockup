import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  Thermometer,
  Eye,
  Gauge,
  Calendar,
  MapPin,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Info,
  Activity,
  Zap,
  Brain,
  Target,
  Users,
  Utensils,
  Waves,
  Trophy,
  Clock,
  RefreshCw,
  ArrowRight,
  Sparkles,
  Crown,
  Shield,
  ChevronRight,
  CloudSnow,
  Cloudy
} from "lucide-react";
import weatherService, { WeatherData, WeatherPrediction, ClubWeatherImpact } from "@/services/weatherService";

interface WeatherInsightsProps {
  compact?: boolean;
  showHeader?: boolean;
  context?: "dashboard" | "events" | "operations";
}

const weatherIcons = {
  1000: Sun, // Sunny
  1003: Cloud, // Partly cloudy
  1006: Cloudy, // Cloudy
  1009: Cloud, // Overcast
  1030: Cloud, // Mist
  1063: CloudRain, // Patchy rain possible
  1066: CloudSnow, // Patchy snow possible
  1069: CloudRain, // Patchy sleet possible
  1072: CloudRain, // Patchy freezing drizzle possible
  1087: CloudRain, // Thundery outbreaks possible
  1114: CloudSnow, // Blowing snow
  1117: CloudSnow, // Blizzard
  1135: Cloud, // Fog
  1147: Cloud, // Freezing fog
  1150: CloudRain, // Patchy light drizzle
  1153: CloudRain, // Light drizzle
  1168: CloudRain, // Freezing drizzle
  1171: CloudRain, // Heavy freezing drizzle
  1180: CloudRain, // Patchy light rain
  1183: CloudRain, // Light rain
  1186: CloudRain, // Moderate rain at times
  1189: CloudRain, // Moderate rain
  1192: CloudRain, // Heavy rain at times
  1195: CloudRain, // Heavy rain
  1198: CloudRain, // Light freezing rain
  1201: CloudRain, // Moderate or heavy freezing rain
  1204: CloudRain, // Light sleet
  1207: CloudRain, // Moderate or heavy sleet
  1210: CloudSnow, // Patchy light snow
  1213: CloudSnow, // Light snow
  1216: CloudSnow, // Patchy moderate snow
  1219: CloudSnow, // Moderate snow
  1222: CloudSnow, // Patchy heavy snow
  1225: CloudSnow, // Heavy snow
  1237: CloudSnow, // Ice pellets
  1240: CloudRain, // Light rain shower
  1243: CloudRain, // Moderate or heavy rain shower
  1246: CloudRain, // Torrential rain shower
  1249: CloudRain, // Light sleet showers
  1252: CloudRain, // Moderate or heavy sleet showers
  1255: CloudSnow, // Light snow showers
  1258: CloudSnow, // Moderate or heavy snow showers
  1261: CloudSnow, // Light showers of ice pellets
  1264: CloudSnow, // Moderate or heavy showers of ice pellets
  1273: CloudRain, // Patchy light rain with thunder
  1276: CloudRain, // Moderate or heavy rain with thunder
  1279: CloudSnow, // Patchy light snow with thunder
  1282: CloudSnow, // Moderate or heavy snow with thunder
};

const activityIcons = {
  golf: Trophy,
  tennis: Activity,
  outdoor_dining: Utensils,
  swimming: Waves,
  events: Users
};

const impactColors = {
  positive: "text-green-600 bg-green-50 border-green-200",
  negative: "text-red-600 bg-red-50 border-red-200",
  neutral: "text-blue-600 bg-blue-50 border-blue-200"
};

const severityColors = {
  low: "text-emerald-600",
  medium: "text-yellow-600",
  high: "text-red-600"
};

export default function WeatherInsights({ compact = false, showHeader = true, context = "dashboard" }: WeatherInsightsProps) {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [predictions, setPredictions] = useState<WeatherPrediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    loadWeatherData();
    // Refresh every 15 minutes
    const interval = setInterval(loadWeatherData, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const loadWeatherData = async () => {
    setLoading(true);
    try {
      const [weather, weatherPredictions] = await Promise.all([
        weatherService.getCurrentWeather(),
        weatherService.getWeatherPredictions()
      ]);
      
      setCurrentWeather(weather);
      setPredictions(weatherPredictions);
      setLastUpdated(new Date());
    } catch (error) {
      console.error("Error loading weather data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentWeatherIcon = () => {
    if (!currentWeather) return Cloud;
    return weatherIcons[currentWeather.current.condition.code as keyof typeof weatherIcons] || Cloud;
  };

  const getActivitySuitabilityColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getSuitabilityLabel = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 80) return "Very Good";
    if (score >= 70) return "Good";
    if (score >= 60) return "Fair";
    if (score >= 40) return "Poor";
    return "Not Suitable";
  };

  const getUpcomingCriticalImpacts = () => {
    const criticalImpacts = predictions
      .slice(0, 3)
      .flatMap(pred => pred.clubImpacts.filter(impact => impact.severity === "high" || impact.severity === "medium"))
      .slice(0, 4);
    
    return criticalImpacts;
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-4"></div>
            <p className="text-slate-600">Loading weather insights...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!currentWeather) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Cloud className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Weather data unavailable</h3>
          <p className="text-slate-600 mb-6">Unable to load weather information at the moment.</p>
          <Button onClick={loadWeatherData} variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  const WeatherIcon = getCurrentWeatherIcon();
  const todaysPrediction = predictions[0];
  const criticalImpacts = getUpcomingCriticalImpacts();

  return (
    <div className="space-y-6">
      {showHeader && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <WeatherIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Weather Intelligence</h2>
              <p className="text-slate-600">Real-time conditions and AI-powered club insights</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2">
              <Brain className="w-4 h-4 mr-2" />
              AI-Powered
            </Badge>
            <Button variant="outline" size="sm" onClick={loadWeatherData}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      )}

      {/* Current Conditions */}
      <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-cyan-50">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-blue-600" />
              Current Conditions - {currentWeather.location.name}, {currentWeather.location.region}
            </div>
            <div className="text-sm text-slate-500">
              Updated {lastUpdated.toLocaleTimeString()}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Primary Weather Display */}
            <div className="lg:col-span-1">
              <div className="text-center">
                <WeatherIcon className="w-20 h-20 text-blue-600 mx-auto mb-4" />
                <div className="text-4xl font-bold text-slate-900 mb-2">
                  {Math.round(currentWeather.current.temp_f)}°F
                </div>
                <div className="text-lg text-slate-600 mb-2">
                  {currentWeather.current.condition.text}
                </div>
                <div className="text-sm text-slate-500">
                  Feels like {Math.round(currentWeather.current.feelslike_f)}°F
                </div>
              </div>
            </div>

            {/* Weather Details */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-white rounded-lg border">
                  <Wind className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <div className="text-sm font-medium text-slate-900">
                    {Math.round(currentWeather.current.wind_mph)} mph
                  </div>
                  <div className="text-xs text-slate-500">
                    {currentWeather.current.wind_dir}
                  </div>
                </div>
                
                <div className="text-center p-3 bg-white rounded-lg border">
                  <Droplets className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <div className="text-sm font-medium text-slate-900">
                    {currentWeather.current.humidity}%
                  </div>
                  <div className="text-xs text-slate-500">Humidity</div>
                </div>
                
                <div className="text-center p-3 bg-white rounded-lg border">
                  <Eye className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <div className="text-sm font-medium text-slate-900">
                    {currentWeather.current.vis_miles} mi
                  </div>
                  <div className="text-xs text-slate-500">Visibility</div>
                </div>
                
                <div className="text-center p-3 bg-white rounded-lg border">
                  <Gauge className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <div className="text-sm font-medium text-slate-900">
                    {currentWeather.current.pressure_in}"
                  </div>
                  <div className="text-xs text-slate-500">Pressure</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Activity Suitability */}
      {todaysPrediction && (
        <Card className="border-l-4 border-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" />
              Today's Activity Suitability
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {Object.entries(todaysPrediction.suitability).map(([activity, score]) => {
                const ActivityIcon = activityIcons[activity as keyof typeof activityIcons];
                return (
                  <div key={activity} className="text-center p-4 bg-slate-50 rounded-lg">
                    <ActivityIcon className={`w-8 h-8 mx-auto mb-2 ${getActivitySuitabilityColor(score)}`} />
                    <div className="text-sm font-medium text-slate-900 capitalize mb-1">
                      {activity.replace('_', ' ')}
                    </div>
                    <div className={`text-lg font-bold ${getActivitySuitabilityColor(score)}`}>
                      {score}%
                    </div>
                    <div className="text-xs text-slate-500">
                      {getSuitabilityLabel(score)}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Critical Weather Impacts */}
      {criticalImpacts.length > 0 && (
        <Card className="border-l-4 border-amber-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              Upcoming Club Impact Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {criticalImpacts.map((impact, index) => (
                <div key={index} className={`p-4 rounded-lg border ${impactColors[impact.impact]}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Shield className={`w-5 h-5 ${severityColors[impact.severity]}`} />
                      <span className="font-semibold">{impact.activity}</span>
                      <Badge variant="outline" className={severityColors[impact.severity]}>
                        {impact.severity} impact
                      </Badge>
                    </div>
                    <div className="text-sm text-slate-600">
                      {impact.confidence}% confidence
                    </div>
                  </div>
                  <p className="text-sm mb-3">{impact.recommendation}</p>
                  <div className="flex items-center justify-between">
                    <div className={`text-xs ${severityColors[impact.severity]}`}>
                      {impact.impact === "positive" ? "Opportunity" : "Risk Alert"}
                    </div>
                    <Button size="sm" variant="outline">
                      Take Action
                      <ArrowRight className="w-3 h-3 ml-2" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* 7-Day Forecast */}
      {!compact && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              7-Day Weather Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {predictions.map((prediction, index) => {
                const date = new Date(prediction.date);
                const dayName = index === 0 ? "Today" : index === 1 ? "Tomorrow" : date.toLocaleDateString('en-US', { weekday: 'short' });
                const WeatherIcon = weatherIcons[1003]; // Default icon for demo
                
                return (
                  <div key={prediction.date} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-[80px]">
                        <div className="font-medium text-slate-900">{dayName}</div>
                        <div className="text-sm text-slate-500">
                          {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      </div>
                      
                      <WeatherIcon className="w-8 h-8 text-blue-600" />
                      
                      <div className="flex-1">
                        <div className="font-medium text-slate-900">{prediction.summary}</div>
                        <div className="text-sm text-slate-600">
                          {prediction.precipitation.chance > 30 && (
                            <span>{prediction.precipitation.chance}% chance of rain</span>
                          )}
                          {prediction.wind.speed > 15 && (
                            <span className="ml-2">Wind: {Math.round(prediction.wind.speed)} mph</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold text-slate-900">
                        {prediction.temperature.high}° / {prediction.temperature.low}°
                      </div>
                      <div className="text-sm text-slate-600">
                        Events: <span className={getActivitySuitabilityColor(prediction.suitability.events)}>
                          {prediction.suitability.events}%
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

    </div>
  );
}

// Compact weather widget for dashboards
export function WeatherWidget() {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    weatherService.getCurrentWeather().then(weather => {
      setCurrentWeather(weather);
      setLoading(false);
    });
  }, []);

  if (loading || !currentWeather) {
    return (
      <Card className="w-80">
        <CardContent className="p-4">
          <div className="flex items-center justify-center h-20">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const WeatherIcon = getCurrentWeatherIcon();

  return (
    <Card className="w-80 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-slate-900">
              {Math.round(currentWeather.current.temp_f)}°F
            </div>
            <div className="text-sm text-slate-600">
              {currentWeather.current.condition.text}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {currentWeather.location.name}, {currentWeather.location.region}
            </div>
          </div>
          <div className="text-center">
            <WeatherIcon className="w-12 h-12 text-blue-600 mx-auto" />
            <div className="text-xs text-slate-500 mt-1">
              {Math.round(currentWeather.current.wind_mph)} mph wind
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  function getCurrentWeatherIcon() {
    if (!currentWeather) return Cloud;
    return weatherIcons[currentWeather.current.condition.code as keyof typeof weatherIcons] || Cloud;
  }
}
