import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Brain,
  TrendingUp,
  TrendingDown,
  Target,
  Users,
  DollarSign,
  Calendar,
  Heart,
  Star,
  AlertTriangle,
  CheckCircle,
  Activity,
  BarChart3,
  PieChart,
  LineChart,
  Zap,
  Eye,
  MessageSquare,
  Award,
  Clock,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  Lightbulb,
  Sparkles,
  Crown,
  Shield,
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Thermometer,
  Umbrella,
  Tent,
  MapPin,
  Utensils,
  Trophy,
  Waves,
  Building,
  Car,
  ShieldCheck,
  Gauge,
  Settings
} from "lucide-react";

interface InsightMetric {
  label: string;
  value: string | number;
  change?: number;
  trend?: "up" | "down" | "stable";
  format?: "percentage" | "currency" | "number" | "score";
}

interface AIInsight {
  id: string;
  type: "prediction" | "recommendation" | "alert" | "analysis";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  confidence: number;
  impact: "high" | "medium" | "low";
  category: "member_engagement" | "revenue" | "operations" | "retention" | "applicants" | "weather" | "events_weather" | "facility_management";
  metrics?: InsightMetric[];
  actionable: boolean;
  action?: {
    label: string;
    type: "primary" | "secondary";
  };
  timestamp: string;
}

interface AIInsightsProps {
  context: "dashboard" | "members" | "applicants" | "events" | "analytics";
  compact?: boolean;
  showHeader?: boolean;
  maxInsights?: number;
}

const mockInsights: AIInsight[] = [
  {
    id: "weather-1",
    type: "alert",
    priority: "high",
    title: "Weather Impact Alert: Weekend Events",
    description: "Heavy rain forecasted for Saturday (85% chance) will impact 3 outdoor events including the Golf Tournament and Garden Party. Immediate action required.",
    confidence: 92,
    impact: "high",
    category: "events_weather",
    metrics: [
      { label: "Events at Risk", value: 3, format: "number" },
      { label: "Expected Attendance", value: 180, format: "number" },
      { label: "Rain Probability", value: 85, format: "percentage" }
    ],
    actionable: true,
    action: {
      label: "Activate Contingency Plans",
      type: "primary"
    },
    timestamp: "2024-01-15T10:30:00Z"
  },
  {
    id: "weather-2",
    type: "recommendation",
    priority: "medium",
    title: "Perfect Golf Conditions This Week",
    description: "Optimal weather conditions (72-78°F, low wind, 0% rain) Tuesday through Thursday. Recommend promoting premium golf packages and extending tee times.",
    confidence: 94,
    impact: "medium",
    category: "weather",
    metrics: [
      { label: "Optimal Days", value: 3, format: "number" },
      { label: "Revenue Opportunity", value: "$8,500", format: "currency" },
      { label: "Course Conditions", value: 95, format: "percentage" }
    ],
    actionable: true,
    action: {
      label: "Launch Golf Promotion",
      type: "primary"
    },
    timestamp: "2024-01-15T09:45:00Z"
  },
  {
    id: "facility-1",
    type: "prediction",
    priority: "high",
    title: "HVAC System Optimization Needed",
    description: "Based on weather patterns and facility usage, HVAC energy consumption will increase 35% next week. Pre-emptive adjustments could save $2,400 in energy costs.",
    confidence: 88,
    impact: "medium",
    category: "facility_management",
    metrics: [
      { label: "Energy Increase", value: 35, format: "percentage" },
      { label: "Potential Savings", value: "$2,400", format: "currency" },
      { label: "Optimization Score", value: 78, format: "percentage" }
    ],
    actionable: true,
    action: {
      label: "Optimize HVAC Settings",
      type: "primary"
    },
    timestamp: "2024-01-15T08:20:00Z"
  },
  {
    id: "1",
    type: "prediction",
    priority: "high",
    title: "Member Churn Risk Detected",
    description: "3 platinum members show 85% probability of churning within 60 days based on engagement patterns and activity decline.",
    confidence: 87,
    impact: "high",
    category: "retention",
    metrics: [
      { label: "At-Risk Members", value: 3, format: "number" },
      { label: "Potential Revenue Loss", value: "$185,000", format: "currency" },
      { label: "Confidence", value: 87, format: "percentage" }
    ],
    actionable: true,
    action: {
      label: "View At-Risk Members",
      type: "primary"
    },
    timestamp: "2024-01-15T10:30:00Z"
  },
  {
    id: "2",
    type: "recommendation",
    priority: "medium",
    title: "Optimize Event Scheduling",
    description: "Tennis court bookings show 40% higher demand on weekday evenings. Consider extending hours or adding courts.",
    confidence: 92,
    impact: "medium",
    category: "operations",
    metrics: [
      { label: "Demand Increase", value: 40, format: "percentage" },
      { label: "Revenue Opportunity", value: "$12,500", format: "currency" },
      { label: "Member Satisfaction", value: "+15%", change: 15, trend: "up" }
    ],
    actionable: true,
    action: {
      label: "Adjust Schedule",
      type: "secondary"
    },
    timestamp: "2024-01-15T09:15:00Z"
  },
  {
    id: "3",
    type: "analysis",
    priority: "medium",
    title: "Member Engagement Trending Up",
    description: "Overall member engagement has increased 23% this quarter, driven by new dining experiences and exclusive events.",
    confidence: 94,
    impact: "medium",
    category: "member_engagement",
    metrics: [
      { label: "Engagement Score", value: 8.7, format: "score", change: 23, trend: "up" },
      { label: "Event Participation", value: "+35%", change: 35, trend: "up" },
      { label: "Dining Reservations", value: "+28%", change: 28, trend: "up" }
    ],
    actionable: false,
    timestamp: "2024-01-15T08:45:00Z"
  },
  {
    id: "4",
    type: "prediction",
    priority: "high",
    title: "Premium Applicant Wave Expected",
    description: "AI predicts 40% increase in high-quality applications next month based on seasonal trends and recent marketing campaigns.",
    confidence: 89,
    impact: "high",
    category: "applicants",
    metrics: [
      { label: "Expected Applications", value: "+40%", change: 40, trend: "up" },
      { label: "Quality Score Avg", value: 8.5, format: "score" },
      { label: "Processing Capacity", value: 85, format: "percentage" }
    ],
    actionable: true,
    action: {
      label: "Prepare Resources",
      type: "primary"
    },
    timestamp: "2024-01-15T07:20:00Z"
  },
  {
    id: "5",
    type: "alert",
    priority: "high",
    title: "Revenue Target Achievement Alert",
    description: "Q1 revenue is tracking 15% above target, primarily driven by increased dining revenue and premium memberships.",
    confidence: 96,
    impact: "high",
    category: "revenue",
    metrics: [
      { label: "Revenue vs Target", value: "+15%", change: 15, trend: "up" },
      { label: "Dining Revenue", value: "+28%", change: 28, trend: "up" },
      { label: "Premium Memberships", value: "+12%", change: 12, trend: "up" }
    ],
    actionable: true,
    action: {
      label: "View Revenue Report",
      type: "secondary"
    },
    timestamp: "2024-01-15T06:00:00Z"
  }
];

const priorityConfig = {
  high: { color: "bg-red-500", textColor: "text-red-700", bgColor: "bg-red-50", borderColor: "border-red-200" },
  medium: { color: "bg-yellow-500", textColor: "text-yellow-700", bgColor: "bg-yellow-50", borderColor: "border-yellow-200" },
  low: { color: "bg-green-500", textColor: "text-green-700", bgColor: "bg-green-50", borderColor: "border-green-200" }
};

const typeIcons = {
  prediction: Brain,
  recommendation: Lightbulb,
  alert: AlertTriangle,
  analysis: BarChart3
};

const categoryIcons = {
  member_engagement: Heart,
  revenue: DollarSign,
  operations: Activity,
  retention: Users,
  applicants: Target,
  weather: Cloud,
  events_weather: CloudRain,
  facility_management: Building
};

export default function AIInsights({ 
  context = "dashboard", 
  compact = false, 
  showHeader = true, 
  maxInsights = 5 
}: AIInsightsProps) {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInsight, setSelectedInsight] = useState<AIInsight | null>(null);

  useEffect(() => {
    // Simulate API call to fetch insights based on context
    const fetchInsights = async () => {
      setLoading(true);
      
      // Filter insights based on context
      let filteredInsights = mockInsights;
      
      if (context === "members") {
        filteredInsights = mockInsights.filter(insight =>
          insight.category === "member_engagement" || insight.category === "retention"
        );
      } else if (context === "applicants") {
        filteredInsights = mockInsights.filter(insight =>
          insight.category === "applicants"
        );
      } else if (context === "events") {
        filteredInsights = mockInsights.filter(insight =>
          insight.category === "operations" || insight.category === "member_engagement" || insight.category === "events_weather" || insight.category === "weather"
        );
      } else if (context === "analytics") {
        filteredInsights = mockInsights.filter(insight =>
          insight.category === "weather" || insight.category === "facility_management" || insight.category === "revenue"
        );
      }

      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setInsights(filteredInsights.slice(0, maxInsights));
      setLoading(false);
    };

    fetchInsights();
  }, [context, maxInsights]);

  const formatMetricValue = (metric: InsightMetric) => {
    switch (metric.format) {
      case "percentage":
        return `${metric.value}%`;
      case "currency":
        return typeof metric.value === "string" ? metric.value : `$${metric.value.toLocaleString()}`;
      case "score":
        return `${metric.value}/10`;
      default:
        return metric.value.toString();
    }
  };

  const getTrendIcon = (trend?: "up" | "down" | "stable") => {
    switch (trend) {
      case "up":
        return <ArrowUp className="w-3 h-3 text-green-600" />;
      case "down":
        return <ArrowDown className="w-3 h-3 text-red-600" />;
      default:
        return null;
    }
  };

  const InsightCard = ({ insight, compact: cardCompact = false }: { insight: AIInsight; compact?: boolean }) => {
    const TypeIcon = typeIcons[insight.type];
    const CategoryIcon = categoryIcons[insight.category];
    const priorityStyle = priorityConfig[insight.priority];

    return (
      <Card className={`hover:shadow-lg transition-all duration-300 cursor-pointer group ${priorityStyle.borderColor} border-l-4`}>
        <CardContent className={`${cardCompact ? "p-4" : "p-6"}`}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${priorityStyle.bgColor} flex items-center justify-center`}>
                <TypeIcon className={`w-5 h-5 ${priorityStyle.textColor}`} />
              </div>
              <div>
                <h3 className={`font-semibold text-slate-900 group-hover:text-blue-600 transition-colors ${cardCompact ? "text-sm" : "text-lg"}`}>
                  {insight.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className={`text-xs ${priorityStyle.textColor}`}>
                    {insight.priority} priority
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    <CategoryIcon className="w-3 h-3 mr-1" />
                    {insight.category.replace(/_/g, ' ')}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-slate-600">{insight.confidence}%</span>
              </div>
              <p className="text-xs text-slate-500">confidence</p>
            </div>
          </div>

          <p className={`text-slate-600 mb-4 leading-relaxed ${cardCompact ? "text-sm" : ""}`}>
            {insight.description}
          </p>

          {insight.metrics && !cardCompact && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              {insight.metrics.map((metric, index) => (
                <div key={index} className="text-center p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <span className="text-lg font-bold text-slate-900">
                      {formatMetricValue(metric)}
                    </span>
                    {getTrendIcon(metric.trend)}
                  </div>
                  <p className="text-xs text-slate-600">{metric.label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-3 h-3" />
              <span>{new Date(insight.timestamp).toLocaleString()}</span>
            </div>
            
            {insight.actionable && insight.action && (
              <Button 
                size="sm" 
                variant={insight.action.type === "primary" ? "default" : "outline"}
                className={insight.action.type === "primary" ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {insight.action.label}
                <ArrowRight className="w-3 h-3 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-4"></div>
            <p className="text-slate-600">Loading AI insights...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {showHeader && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">AI Insights</h2>
              <p className="text-slate-600">Smart analytics and actionable recommendations</p>
            </div>
          </div>
          <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            {insights.length} Active Insights
          </Badge>
        </div>
      )}

      {insights.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Brain className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No insights available</h3>
            <p className="text-slate-600 mb-6">
              AI insights will appear here as we analyze your club's data and member behavior patterns.
            </p>
            <Button variant="outline">
              <Activity className="w-4 h-4 mr-2" />
              Refresh Analytics
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className={`grid gap-6 ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"}`}>
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} compact={compact} />
          ))}
        </div>
      )}

    </div>
  );
}

// Specialized AI Insight Widgets
export function MemberEngagementInsight() {
  return (
    <Card className="border-l-4 border-emerald-500">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Heart className="w-5 h-5 text-emerald-600" />
          Member Engagement Pulse
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Overall Engagement</span>
            <div className="flex items-center gap-2">
              <Progress value={87} className="w-20" />
              <span className="text-sm font-semibold">87%</span>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-600">Active Members</p>
              <p className="text-lg font-semibold text-slate-900">1,247</p>
            </div>
            <div>
              <p className="text-slate-600">Weekly Growth</p>
              <p className="text-lg font-semibold text-green-600">+12%</p>
            </div>
          </div>

          <div className="bg-emerald-50 p-3 rounded-lg">
            <p className="text-sm text-emerald-800">
              <strong>AI Recommendation:</strong> Member engagement is at an all-time high. Consider launching exclusive events for premium members.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function RevenueInsight() {
  return (
    <Card className="border-l-4 border-blue-500">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <DollarSign className="w-5 h-5 text-blue-600" />
          Revenue Intelligence
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Q1 Performance</span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-slate-900">$2.4M</span>
              <Badge className="bg-green-100 text-green-800">+15%</Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="text-center">
              <p className="text-slate-600">Dining</p>
              <p className="font-semibold text-slate-900">$720K</p>
              <p className="text-green-600 text-xs">+28%</p>
            </div>
            <div className="text-center">
              <p className="text-slate-600">Events</p>
              <p className="font-semibold text-slate-900">$480K</p>
              <p className="text-blue-600 text-xs">+8%</p>
            </div>
            <div className="text-center">
              <p className="text-slate-600">Memberships</p>
              <p className="font-semibold text-slate-900">$1.2M</p>
              <p className="text-green-600 text-xs">+12%</p>
            </div>
          </div>

          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>AI Prediction:</strong> Based on current trends, Q2 revenue is projected to reach $2.7M (+12% growth).
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ApplicantInsight() {
  return (
    <Card className="border-l-4 border-purple-500">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Target className="w-5 h-5 text-purple-600" />
          Applicant Intelligence
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Quality Score Average</span>
            <div className="flex items-center gap-2">
              <Progress value={89} className="w-20" />
              <span className="text-sm font-semibold">8.9/10</span>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-600">This Month</p>
              <p className="text-lg font-semibold text-slate-900">47 Applications</p>
            </div>
            <div>
              <p className="text-slate-600">Approval Rate</p>
              <p className="text-lg font-semibold text-green-600">72%</p>
            </div>
          </div>

          <div className="bg-purple-50 p-3 rounded-lg">
            <p className="text-sm text-purple-800">
              <strong>AI Alert:</strong> Expect 40% increase in premium applications next month based on seasonal patterns.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
