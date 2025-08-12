import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  TrendingUp,
  Calendar,
  DollarSign,
  Activity,
  Heart,
  Star,
  Bell,
  ArrowUpRight,
  Eye,
  Download,
  RefreshCw,
  BarChart3,
  UserPlus,
  CreditCard,
  Clock,
  Crown,
  Wine,
  MapPin,
  Plus,
  Cloud,
  Brain,
  Target,
  Zap,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingDown,
  UserMinus,
  Calendar as CalendarIcon,
  PhoneCall,
  MessageSquare,
  Settings,
  Repeat,
  Award,
  PieChart,
  LineChart,
  BarChart2,
  Sparkles,
  ThumbsUp,
  Percent,
  Timer,
  Building,
  Coffee,
  Utensils,
  Dumbbell,
  Car,
  Waves,
  Camera,
  Shield,
  Briefcase,
  Monitor,
  ChevronUp,
  ChevronDown,
  Minus,
  Filter,
} from "lucide-react";
import { type UserPersona } from "@/data/personas";
import AIInsights, { MemberEngagementInsight, RevenueInsight, ApplicantInsight } from "@/components/AIInsights";
import { WeatherWidget } from "@/components/WeatherInsights";

interface MembershipMetrics {
  repeatCustomerRate: number;
  newMemberAcquisitionRate: { absolute: number; percentage: number };
  memberChurn: { total: number; percentage: number };
  membersAtRisk: { count: number; riskScore: number };
}

interface EngagementMetrics {
  memberEngagementIndex: number;
  teeTimeUtilization: { rate: number; peakHours: string[]; usage: Array<{ day: string; hours: number }> };
  drivingRangeUtilization: number;
  footTraffic: { realTime: number; locations: Array<{ name: string; count: number; capacity: number }> };
}

interface FinancialMetrics {
  avgSpendPerMember: number;
  avgTransactionSize: number;
  revPATT: number; // Revenue per Available Tee Time
  budgetVsActual: { 
    revenue: { budget: number; actual: number; variance: number };
    expenses: { budget: number; actual: number; variance: number };
    departments: Array<{ name: string; budget: number; actual: number; variance: number }>;
  };
}

interface OperationalMetrics {
  bookingPatterns: {
    dining: Array<{ venue: string; bookings: number; capacity: number; peak: string }>;
    golf: Array<{ time: string; bookings: number; capacity: number }>;
    facilities: Array<{ name: string; utilization: number; reservations: number }>;
  };
  staffTurnoverRate: number;
  marketingROI: { campaigns: Array<{ name: string; cost: number; revenue: number; roi: number }> };
}

interface GuestSatisfactionMetrics {
  npsScore: number;
  guestSatisfaction: number;
  sentimentTrends: {
    current: { positive: number; neutral: number; negative: number };
    trend: "up" | "down" | "stable";
    sources: Array<{ source: string; sentiment: number; volume: number }>;
  };
}

interface PredictiveInsights {
  attritionRiskAlerts: Array<{ memberId: string; name: string; riskScore: number; factors: string[] }>;
  upsellOpportunities: Array<{ memberId: string; name: string; probability: number; recommendations: string[] }>;
  demandForecasting: {
    teeTimes: Array<{ date: string; demand: number; factors: string[] }>;
    fnb: Array<{ date: string; covers: number; weather: string }>;
    staffing: Array<{ department: string; recommended: number; current: number }>;
  };
  resourceAllocation: Array<{ area: string; current: number; recommended: number; reasoning: string }>;
}

export default function EnhancedDashboard() {
  const [currentUser, setCurrentUser] = useState<UserPersona | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedTab, setSelectedTab] = useState("overview");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("chirp-user");
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  // Mock data for comprehensive analytics
  const membershipMetrics: MembershipMetrics = {
    repeatCustomerRate: 84.5,
    newMemberAcquisitionRate: { absolute: 89, percentage: 12.3 },
    memberChurn: { total: 23, percentage: 2.8 },
    membersAtRisk: { count: 34, riskScore: 3.2 }
  };

  const engagementMetrics: EngagementMetrics = {
    memberEngagementIndex: 87.3,
    teeTimeUtilization: { 
      rate: 78.4, 
      peakHours: ["8:00-10:00 AM", "2:00-4:00 PM"],
      usage: [
        { day: "Mon", hours: 45 },
        { day: "Tue", hours: 52 },
        { day: "Wed", hours: 48 },
        { day: "Thu", hours: 58 },
        { day: "Fri", hours: 67 },
        { day: "Sat", hours: 89 },
        { day: "Sun", hours: 82 }
      ]
    },
    drivingRangeUtilization: 65.8,
    footTraffic: { 
      realTime: 234,
      locations: [
        { name: "Pro Shop", count: 42, capacity: 60 },
        { name: "Clubhouse", count: 89, capacity: 120 },
        { name: "Restaurant", count: 67, capacity: 80 },
        { name: "Spa", count: 28, capacity: 40 }
      ]
    }
  };

  const financialMetrics: FinancialMetrics = {
    avgSpendPerMember: 2845,
    avgTransactionSize: 187,
    revPATT: 245,
    budgetVsActual: {
      revenue: { budget: 485000, actual: 512000, variance: 5.6 },
      expenses: { budget: 320000, actual: 298000, variance: -6.9 },
      departments: [
        { name: "F&B", budget: 180000, actual: 195000, variance: 8.3 },
        { name: "Golf Operations", budget: 85000, actual: 79000, variance: -7.1 },
        { name: "Facilities", budget: 55000, actual: 58000, variance: 5.5 }
      ]
    }
  };

  const operationalMetrics: OperationalMetrics = {
    bookingPatterns: {
      dining: [
        { venue: "Main Restaurant", bookings: 145, capacity: 180, peak: "7:30 PM" },
        { venue: "Poolside Café", bookings: 78, capacity: 100, peak: "1:00 PM" },
        { venue: "Wine Bar", bookings: 89, capacity: 120, peak: "6:00 PM" }
      ],
      golf: [
        { time: "7:00 AM", bookings: 12, capacity: 16 },
        { time: "8:00 AM", bookings: 16, capacity: 16 },
        { time: "9:00 AM", bookings: 14, capacity: 16 }
      ],
      facilities: [
        { name: "Tennis Courts", utilization: 78, reservations: 45 },
        { name: "Spa", utilization: 65, reservations: 28 },
        { name: "Event Rooms", utilization: 92, reservations: 12 }
      ]
    },
    staffTurnoverRate: 8.5,
    marketingROI: {
      campaigns: [
        { name: "Spring Golf Package", cost: 15000, revenue: 68000, roi: 353 },
        { name: "Wine Tasting Series", cost: 8000, revenue: 24000, roi: 200 },
        { name: "Member Referral", cost: 5000, revenue: 45000, roi: 800 }
      ]
    }
  };

  const guestSatisfactionMetrics: GuestSatisfactionMetrics = {
    npsScore: 78,
    guestSatisfaction: 4.8,
    sentimentTrends: {
      current: { positive: 78, neutral: 18, negative: 4 },
      trend: "up",
      sources: [
        { source: "Direct Feedback", sentiment: 85, volume: 145 },
        { source: "Social Media", sentiment: 72, volume: 89 },
        { source: "Review Sites", sentiment: 81, volume: 67 }
      ]
    }
  };

  const predictiveInsights: PredictiveInsights = {
    attritionRiskAlerts: [
      { memberId: "M001", name: "John Peterson", riskScore: 4.2, factors: ["Low usage", "Payment delays"] },
      { memberId: "M002", name: "Sarah Williams", riskScore: 3.8, factors: ["Reduced engagement", "Complaints"] }
    ],
    upsellOpportunities: [
      { memberId: "M003", name: "Michael Chen", probability: 85, recommendations: ["Premium dining", "Golf lessons"] },
      { memberId: "M004", name: "Lisa Johnson", probability: 72, recommendations: ["Spa packages", "Event hosting"] }
    ],
    demandForecasting: {
      teeTimes: [
        { date: "2024-01-25", demand: 92, factors: ["Perfect weather", "Weekend"] },
        { date: "2024-01-26", demand: 78, factors: ["Good weather", "Sunday"] }
      ],
      fnb: [
        { date: "2024-01-25", covers: 185, weather: "Sunny 72°F" },
        { date: "2024-01-26", covers: 162, weather: "Partly cloudy 68°F" }
      ],
      staffing: [
        { department: "Golf Operations", recommended: 18, current: 16 },
        { department: "F&B", recommended: 22, current: 20 }
      ]
    },
    resourceAllocation: [
      { area: "Golf Course Maintenance", current: 6, recommended: 8, reasoning: "Peak season approaching" },
      { area: "Member Services", current: 4, recommended: 5, reasoning: "Increased member activity" }
    ]
  };

  const dashboardMetrics = [
    {
      title: "Total Members",
      value: "2,847",
      change: "+89 this month",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      percentage: "+3.2%",
      trend: "up" as const,
    },
    {
      title: "Monthly Revenue",
      value: "$512,000",
      change: "+$27K vs budget",
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      percentage: "+5.6%",
      trend: "up" as const,
    },
    {
      title: "Member Satisfaction",
      value: "4.8/5",
      change: "+0.3 this quarter",
      icon: Heart,
      color: "text-rose-600",
      bgColor: "bg-rose-100",
      percentage: "+6.7%",
      trend: "up" as const,
    },
    {
      title: "Engagement Index",
      value: "87.3",
      change: "+2.1 vs last month",
      icon: Activity,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      percentage: "+2.5%",
      trend: "up" as const,
    },
    {
      title: "Repeat Customer Rate",
      value: `${membershipMetrics.repeatCustomerRate}%`,
      change: "+4.2% vs last quarter",
      icon: Repeat,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      percentage: "+5.2%",
      trend: "up" as const,
    },
    {
      title: "NPS Score",
      value: guestSatisfactionMetrics.npsScore.toString(),
      change: "+8 points this quarter",
      icon: ThumbsUp,
      color: "text-green-600",
      bgColor: "bg-green-100",
      percentage: "+11.4%",
      trend: "up" as const,
    },
  ];

  const recentActivity = [
    {
      title: "High-Value Member Alert",
      description: "Alexander Pemberton III upgraded to Platinum Elite",
      time: "2 minutes ago",
      icon: Crown,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      title: "Attrition Risk Alert",
      description: "2 members flagged for retention outreach",
      time: "5 minutes ago",
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
    {
      title: "Revenue Milestone",
      description: "Monthly target exceeded by $27,000",
      time: "15 minutes ago",
      icon: Target,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      title: "Capacity Optimization",
      description: "Tee time utilization reached 95% efficiency",
      time: "1 hour ago",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
  ];

  const upcomingEvents = [
    {
      title: "Wine Collection Tasting",
      date: "Tonight, 7:00 PM",
      attendees: 45,
      capacity: 50,
      status: "Almost Full",
      location: "Wine Cellar",
      revenue: "$15,750",
    },
    {
      title: "Golf Tournament Finals",
      date: "Tomorrow, 9:00 AM",
      attendees: 32,
      capacity: 32,
      status: "Full",
      location: "Championship Course",
      revenue: "$28,800",
    },
    {
      title: "Business Networking Lunch",
      date: "Jan 22, 12:00 PM",
      attendees: 28,
      capacity: 40,
      status: "Available",
      location: "Executive Dining Room",
      revenue: "$4,200",
    },
  ];

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setRefreshing(false);
  };

  const getTrendIcon = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up": return ChevronUp;
      case "down": return ChevronDown;
      case "stable": return Minus;
    }
  };

  const getTrendColor = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up": return "text-green-600";
      case "down": return "text-red-600";
      case "stable": return "text-slate-600";
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <BarChart3 className="h-8 w-8 text-blue-400" />
                  <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Executive Dashboard
                  </h1>
                  <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 ml-4">
                    <Sparkles className="w-4 h-4 mr-1" />
                    Enhanced AI Analytics
                  </Badge>
                </div>
                <p className="text-xl text-blue-100 max-w-2xl">
                  Comprehensive real-time insights and predictive analytics for{" "}
                  {currentUser?.club || "Riverside Country Club"}
                </p>
                <div className="flex items-center gap-6 text-blue-400">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    <span className="text-sm font-medium">Live Data</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {formatTime(currentTime)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {formatDate(currentTime)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
                <Button 
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg"
                >
                  {refreshing ? (
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4 mr-2" />
                  )}
                  Refresh Data
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-12 py-12 max-w-7xl mx-auto space-y-8">
        {/* Enhanced Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {dashboardMetrics.map((metric, index) => {
            const Icon = metric.icon;
            const TrendIcon = getTrendIcon(metric.trend);
            return (
              <Card
                key={index}
                className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${metric.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                    <div className={`flex items-center gap-1 ${getTrendColor(metric.trend)}`}>
                      <TrendIcon className="w-4 h-4" />
                      <span className="text-xs font-medium">
                        {metric.percentage}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900 mb-1">
                      {metric.value}
                    </p>
                    <p className="text-sm text-slate-600">{metric.title}</p>
                    <p className="text-xs text-emerald-600 mt-1">
                      {metric.change}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Comprehensive Analytics Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="membership">Membership</TabsTrigger>
            <TabsTrigger value="engagement">Engagement</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="operational">Operations</TabsTrigger>
            <TabsTrigger value="satisfaction">Satisfaction</TabsTrigger>
            <TabsTrigger value="predictive">AI Insights</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* AI Insights Section */}
            <div className="space-y-6">
              <AIInsights context="dashboard" showHeader={true} maxInsights={3} />

              {/* Quick AI Insight Widgets */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <MemberEngagementInsight />
                <RevenueInsight />
                <ApplicantInsight />
                <div className="space-y-4">
                  <WeatherWidget />
                  <Card className="border-l-4 border-blue-500">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Cloud className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-semibold text-slate-900">Weather Impact</span>
                      </div>
                      <p className="text-xs text-slate-600">Perfect conditions for outdoor events this week!</p>
                      <Button className="w-full mt-3 text-xs" variant="outline" size="sm">
                        View Full Forecast
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Activity */}
              <Card className="border-0 shadow-xl">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-blue-600" />
                      Recent Activity
                    </CardTitle>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivity.map((activity, index) => {
                    const Icon = activity.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-start gap-4 p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                      >
                        <div
                          className={`w-10 h-10 rounded-lg ${activity.bgColor} flex items-center justify-center flex-shrink-0`}
                        >
                          <Icon className={`w-5 h-5 ${activity.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900">
                            {activity.title}
                          </p>
                          <p className="text-sm text-slate-600 truncate">
                            {activity.description}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Upcoming Events */}
              <Card className="border-0 shadow-xl">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-purple-600" />
                      Upcoming Events
                    </CardTitle>
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-1" />
                      Add Event
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingEvents.map((event, index) => {
                    const occupancyPercentage =
                      (event.attendees / event.capacity) * 100;

                    return (
                      <div
                        key={index}
                        className="p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="text-sm font-medium text-slate-900">
                              {event.title}
                            </p>
                            <p className="text-xs text-slate-600">{event.date}</p>
                          </div>
                          <Badge
                            className={`text-xs ${
                              event.status === "Full"
                                ? "bg-red-100 text-red-700"
                                : event.status === "Almost Full"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {event.status}
                          </Badge>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs text-slate-600">
                            <span>
                              {event.attendees}/{event.capacity} attendees
                            </span>
                            <span className="font-medium text-emerald-600">{event.revenue}</span>
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all duration-300 ${
                                occupancyPercentage >= 90
                                  ? "bg-red-500"
                                  : occupancyPercentage >= 75
                                    ? "bg-amber-500"
                                    : "bg-emerald-500"
                              }`}
                              style={{ width: `${occupancyPercentage}%` }}
                            ></div>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <MapPin className="w-3 h-3" />
                            {event.location}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>

            {/* Membership Overview */}
            <Card className="border-0 shadow-xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Crown className="w-5 h-5 text-amber-600" />
                  Membership Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
                        <Crown className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">156</p>
                        <p className="text-sm text-slate-600">members</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-semibold text-slate-900">
                        Platinum Elite
                      </h3>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div
                          className="h-3 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 transition-all duration-500"
                          style={{ width: "67%" }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">67% of members</span>
                        <span className="font-medium text-slate-900">$324,000</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center">
                        <Crown className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">89</p>
                        <p className="text-sm text-slate-600">members</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-semibold text-slate-900">
                        Gold Preferred
                      </h3>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div
                          className="h-3 rounded-full bg-gradient-to-r from-yellow-500 to-amber-500 transition-all duration-500"
                          style={{ width: "23%" }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">23% of members</span>
                        <span className="font-medium text-slate-900">$142,000</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center">
                        <Crown className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">34</p>
                        <p className="text-sm text-slate-600">members</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-semibold text-slate-900">Silver Club</h3>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div
                          className="h-3 rounded-full bg-gradient-to-r from-slate-400 to-slate-500 transition-all duration-500"
                          style={{ width: "10%" }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">10% of members</span>
                        <span className="font-medium text-slate-900">$19,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Membership Dynamics Tab */}
          <TabsContent value="membership" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Repeat className="w-5 h-5 text-blue-600" />
                    Repeat Customer Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-600">
                        {membershipMetrics.repeatCustomerRate}%
                      </div>
                      <p className="text-sm text-slate-600">Member loyalty & satisfaction indicator</p>
                    </div>
                    <Progress value={membershipMetrics.repeatCustomerRate} className="h-3" />
                    <div className="flex items-center gap-2 text-sm">
                      <Brain className="w-4 h-4 text-purple-600" />
                      <span className="text-slate-600">AI Confidence: 94%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-green-600" />
                    New Member Acquisition
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-600">
                        {membershipMetrics.newMemberAcquisitionRate.absolute}
                      </div>
                      <p className="text-sm text-slate-600">New members this month</p>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <ChevronUp className="w-4 h-4 text-green-600" />
                      <span className="text-lg font-semibold text-green-600">
                        +{membershipMetrics.newMemberAcquisitionRate.percentage}%
                      </span>
                    </div>
                    <p className="text-xs text-center text-slate-600">vs. last month</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserMinus className="w-5 h-5 text-red-600" />
                    Member Churn
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-red-600">
                          {membershipMetrics.memberChurn.total}
                        </div>
                        <p className="text-xs text-slate-600">Total cancellations</p>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-red-600">
                          {membershipMetrics.memberChurn.percentage}%
                        </div>
                        <p className="text-xs text-slate-600">Churn rate</p>
                      </div>
                    </div>
                    <Progress value={membershipMetrics.memberChurn.percentage} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-600" />
                    Members at Risk
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-orange-600">
                        {membershipMetrics.membersAtRisk.count}
                      </div>
                      <p className="text-sm text-slate-600">Members flagged for retention</p>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center">
                        <span className="text-xs font-bold text-orange-600">
                          {membershipMetrics.membersAtRisk.riskScore}
                        </span>
                      </div>
                      <span className="text-sm text-slate-600">Average risk score (1-5)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Retention Insights */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  AI-Powered Retention Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">High Retention Factors</h4>
                    <ul className="space-y-1 text-sm text-blue-800">
                      <li>• Active golf participation (+25% retention)</li>
                      <li>• Social event attendance (+18% retention)</li>
                      <li>• Dining frequency 2+ per month (+22% retention)</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <h4 className="font-semibold text-orange-900 mb-2">Risk Indicators</h4>
                    <ul className="space-y-1 text-sm text-orange-800">
                      <li>• Reduced facility usage (-40% activity)</li>
                      <li>• No event participation for 3+ months</li>
                      <li>• Payment delays or fee complaints</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">Retention Actions</h4>
                    <ul className="space-y-1 text-sm text-green-800">
                      <li>• Personal outreach by member services</li>
                      <li>• Exclusive invitations to new events</li>
                      <li>• Complimentary services or upgrades</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Engagement & Utilization Tab */}
          <TabsContent value="engagement" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-600" />
                    Member Engagement Index
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-purple-600">
                        {engagementMetrics.memberEngagementIndex}
                      </div>
                      <p className="text-sm text-slate-600">Composite engagement score</p>
                    </div>
                    <Progress value={engagementMetrics.memberEngagementIndex} className="h-3" />
                    <div className="text-xs text-slate-600 space-y-1">
                      <div>• Event participation: 89%</div>
                      <div>• Feedback scores: 4.8/5</div>
                      <div>• Visit frequency: 3.2/week</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-green-600" />
                    Tee Time Utilization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-600">
                        {engagementMetrics.teeTimeUtilization.rate}%
                      </div>
                      <p className="text-sm text-slate-600">Overall utilization rate</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-700">Peak Hours:</p>
                      {engagementMetrics.teeTimeUtilization.peakHours.map((hour, index) => (
                        <Badge key={index} variant="outline" className="text-xs mr-1">
                          {hour}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Driving Range Utilization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-600">
                        {engagementMetrics.drivingRangeUtilization}%
                      </div>
                      <p className="text-sm text-slate-600">Capacity utilization</p>
                    </div>
                    <Progress value={engagementMetrics.drivingRangeUtilization} className="h-3" />
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-slate-600">+8% vs last month</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-orange-600" />
                    Real-Time Foot Traffic
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-orange-600">
                        {engagementMetrics.footTraffic.realTime}
                      </div>
                      <p className="text-sm text-slate-600">People on premises</p>
                    </div>
                    <div className="space-y-2">
                      {engagementMetrics.footTraffic.locations.map((location, index) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span className="text-slate-700">{location.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-600">{location.count}/{location.capacity}</span>
                            <div className="w-12 bg-slate-200 rounded-full h-2">
                              <div
                                className="h-2 rounded-full bg-orange-500"
                                style={{ width: `${(location.count / location.capacity) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Weekly Usage Pattern */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-blue-600" />
                  Weekly Tee Time Usage Pattern
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-4">
                  {engagementMetrics.teeTimeUtilization.usage.map((day, index) => (
                    <div key={index} className="text-center">
                      <div className="mb-2">
                        <div className="text-lg font-bold text-slate-900">{day.hours}</div>
                        <div className="text-xs text-slate-600">hours</div>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-20 flex items-end">
                        <div
                          className="w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                          style={{ height: `${(day.hours / 90) * 100}%` }}
                        ></div>
                      </div>
                      <div className="mt-2 text-sm font-medium text-slate-700">{day.day}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Financial Optimization Tab */}
          <TabsContent value="financial" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    Avg Spend per Member
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">
                        ${financialMetrics.avgSpendPerMember.toLocaleString()}
                      </div>
                      <p className="text-sm text-slate-600">Annual average</p>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <ChevronUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-green-600">+12% YoY</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                    Avg Transaction Size
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">
                        ${financialMetrics.avgTransactionSize}
                      </div>
                      <p className="text-sm text-slate-600">Per transaction</p>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <ChevronUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-green-600">+8% vs last month</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-purple-600" />
                    RevPATT
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">
                        ${financialMetrics.revPATT}
                      </div>
                      <p className="text-sm text-slate-600">Revenue per Available Tee Time</p>
                    </div>
                    <div className="text-xs text-slate-600 text-center">
                      Optimal pricing & demand balance
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-orange-600" />
                    Budget Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div>
                        <div className="text-lg font-bold text-green-600">
                          +{financialMetrics.budgetVsActual.revenue.variance}%
                        </div>
                        <p className="text-xs text-slate-600">Revenue vs Budget</p>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-green-600">
                          {financialMetrics.budgetVsActual.expenses.variance}%
                        </div>
                        <p className="text-xs text-slate-600">Expenses vs Budget</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Budget vs Actual Detailed */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-indigo-600" />
                  Budget vs Actual - Department Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-4">Revenue Performance</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700">Budget</span>
                          <span className="font-semibold">${financialMetrics.budgetVsActual.revenue.budget.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700">Actual</span>
                          <span className="font-semibold text-green-600">${financialMetrics.budgetVsActual.revenue.actual.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700">Variance</span>
                          <Badge className="bg-green-100 text-green-800">
                            +{financialMetrics.budgetVsActual.revenue.variance}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-4">Expense Management</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700">Budget</span>
                          <span className="font-semibold">${financialMetrics.budgetVsActual.expenses.budget.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700">Actual</span>
                          <span className="font-semibold text-green-600">${financialMetrics.budgetVsActual.expenses.actual.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700">Variance</span>
                          <Badge className="bg-green-100 text-green-800">
                            {financialMetrics.budgetVsActual.expenses.variance}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-4">Department Performance</h4>
                    <div className="space-y-3">
                      {financialMetrics.budgetVsActual.departments.map((dept, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <div className="flex-1">
                            <span className="font-medium text-slate-900">{dept.name}</span>
                            <div className="text-sm text-slate-600">
                              Budget: ${dept.budget.toLocaleString()} | Actual: ${dept.actual.toLocaleString()}
                            </div>
                          </div>
                          <Badge className={dept.variance > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                            {dept.variance > 0 ? "+" : ""}{dept.variance}%
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Operational Insights Tab */}
          <TabsContent value="operational" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Booking Patterns */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-blue-600" />
                    Dining Venue Bookings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {operationalMetrics.bookingPatterns.dining.map((venue, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-slate-900">{venue.venue}</span>
                          <span className="text-sm text-slate-600">{venue.bookings}/{venue.capacity}</span>
                        </div>
                        <Progress value={(venue.bookings / venue.capacity) * 100} className="h-2" />
                        <div className="text-xs text-slate-600">Peak: {venue.peak}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-green-600" />
                    Facility Utilization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {operationalMetrics.bookingPatterns.facilities.map((facility, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-slate-900">{facility.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-slate-600">{facility.utilization}%</span>
                            <Badge variant="outline" className="text-xs">
                              {facility.reservations} bookings
                            </Badge>
                          </div>
                        </div>
                        <Progress value={facility.utilization} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Staff Turnover */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-orange-600" />
                    Staff Turnover Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-orange-600">
                        {operationalMetrics.staffTurnoverRate}%
                      </div>
                      <p className="text-sm text-slate-600">Annual turnover rate</p>
                    </div>
                    <Progress value={operationalMetrics.staffTurnoverRate} className="h-3" />
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-slate-600">Below industry average (12%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Marketing ROI */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                    Marketing ROI
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {operationalMetrics.marketingROI.campaigns.map((campaign, index) => (
                      <div key={index} className="p-3 bg-slate-50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-slate-900">{campaign.name}</span>
                          <Badge className="bg-purple-100 text-purple-800">
                            {campaign.roi}% ROI
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                          <div>Cost: ${campaign.cost.toLocaleString()}</div>
                          <div>Revenue: ${campaign.revenue.toLocaleString()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Guest Satisfaction Tab */}
          <TabsContent value="satisfaction" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ThumbsUp className="w-5 h-5 text-green-600" />
                    Net Promoter Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-green-600">
                        {guestSatisfactionMetrics.npsScore}
                      </div>
                      <p className="text-sm text-slate-600">Excellent rating</p>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-4">
                      <div
                        className="h-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                        style={{ width: `${(guestSatisfactionMetrics.npsScore + 100) / 2}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-center text-slate-600">
                      Score range: -100 to +100
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-600" />
                    Guest Satisfaction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-yellow-600">
                        {guestSatisfactionMetrics.guestSatisfaction}
                      </div>
                      <p className="text-sm text-slate-600">out of 5.0</p>
                    </div>
                    <div className="flex justify-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-6 h-6 ${
                            star <= guestSatisfactionMetrics.guestSatisfaction
                              ? "text-yellow-500 fill-current"
                              : "text-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-purple-600" />
                    AI Sentiment Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-2xl font-bold text-green-600">
                          {guestSatisfactionMetrics.sentimentTrends.current.positive}%
                        </div>
                        <p className="text-xs text-slate-600">Positive</p>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-yellow-600">
                          {guestSatisfactionMetrics.sentimentTrends.current.neutral}%
                        </div>
                        <p className="text-xs text-slate-600">Neutral</p>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-red-600">
                          {guestSatisfactionMetrics.sentimentTrends.current.negative}%
                        </div>
                        <p className="text-xs text-slate-600">Negative</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <ChevronUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-600 font-medium">Trending {guestSatisfactionMetrics.sentimentTrends.trend}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sentiment Sources */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  Sentiment by Source
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {guestSatisfactionMetrics.sentimentTrends.sources.map((source, index) => (
                    <div key={index} className="p-4 bg-slate-50 rounded-lg">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-medium text-slate-900">{source.source}</span>
                        <Badge className="bg-blue-100 text-blue-800">
                          {source.sentiment}% positive
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <Progress value={source.sentiment} className="h-2" />
                        <div className="text-sm text-slate-600">
                          {source.volume} total responses
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Predictive Insights Tab */}
          <TabsContent value="predictive" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Attrition Risk Alerts */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    Attrition Risk Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {predictiveInsights.attritionRiskAlerts.map((alert, index) => (
                      <div key={index} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-red-900">{alert.name}</span>
                          <Badge className="bg-red-100 text-red-800">
                            Risk: {alert.riskScore}/5
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          {alert.factors.map((factor, factorIndex) => (
                            <div key={factorIndex} className="text-sm text-red-800">
                              • {factor}
                            </div>
                          ))}
                        </div>
                        <Button size="sm" className="mt-3 bg-red-600 hover:bg-red-700 text-white">
                          Contact Member
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Upsell Opportunities */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-green-600" />
                    Upsell Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {predictiveInsights.upsellOpportunities.map((opportunity, index) => (
                      <div key={index} className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-green-900">{opportunity.name}</span>
                          <Badge className="bg-green-100 text-green-800">
                            {opportunity.probability}% likely
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          {opportunity.recommendations.map((rec, recIndex) => (
                            <div key={recIndex} className="text-sm text-green-800">
                              • {rec}
                            </div>
                          ))}
                        </div>
                        <Button size="sm" className="mt-3 bg-green-600 hover:bg-green-700 text-white">
                          Create Offer
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Demand Forecasting */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-blue-600" />
                    Demand Forecasting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3">Tee Time Demand</h4>
                      <div className="space-y-2">
                        {predictiveInsights.demandForecasting.teeTimes.map((forecast, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                            <div>
                              <span className="font-medium text-blue-900">{forecast.date}</span>
                              <div className="text-sm text-blue-800">
                                {forecast.factors.join(", ")}
                              </div>
                            </div>
                            <Badge className="bg-blue-100 text-blue-800">
                              {forecast.demand}% demand
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-3">F&B Forecast</h4>
                      <div className="space-y-2">
                        {predictiveInsights.demandForecasting.fnb.map((forecast, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-amber-50 rounded-lg">
                            <div>
                              <span className="font-medium text-amber-900">{forecast.date}</span>
                              <div className="text-sm text-amber-800">{forecast.weather}</div>
                            </div>
                            <Badge className="bg-amber-100 text-amber-800">
                              {forecast.covers} covers
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Resource Allocation */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-purple-600" />
                    Resource Allocation Optimizer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {predictiveInsights.resourceAllocation.map((allocation, index) => (
                      <div key={index} className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-purple-900">{allocation.area}</span>
                          <div className="text-right">
                            <div className="text-sm text-purple-800">
                              Current: {allocation.current} | Recommended: {allocation.recommended}
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-purple-800 mb-3">
                          {allocation.reasoning}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-purple-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full bg-purple-600"
                              style={{ width: `${(allocation.current / allocation.recommended) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-purple-700">
                            {Math.round(((allocation.recommended - allocation.current) / allocation.current) * 100)}% increase needed
                          </span>
                        </div>
                      </div>
                    ))}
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
