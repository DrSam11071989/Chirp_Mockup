import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Brain,
  Settings,
  Thermometer,
  Wind,
  CloudRain,
  Sun,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Utensils,
  Car,
  Building,
  Lightbulb,
  Zap,
  Shield,
  Activity,
  Target,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Calendar,
  MapPin,
  Gauge,
  Wrench,
  Truck,
  UserCheck,
  Phone,
  Mail,
  MessageSquare,
  StarIcon,
  Trophy,
  Waves,
  Tent,
  Umbrella,
  Home,
  WifiIcon,
  PowerIcon,
  ThermometerIcon,
  DropletIcon
} from "lucide-react";

interface OperationalRecommendation {
  id: string;
  category: "staffing" | "facility" | "events" | "dining" | "maintenance" | "energy" | "security" | "transportation";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  trigger: "weather" | "capacity" | "schedule" | "member_feedback" | "system_alert" | "ai_prediction";
  recommendations: string[];
  estimatedImpact: {
    cost: string;
    efficiency: number;
    memberSatisfaction: number;
  };
  timeframe: "immediate" | "today" | "this_week" | "this_month";
  confidence: number;
  actionItems: {
    title: string;
    assignee: string;
    deadline: string;
    status: "pending" | "in_progress" | "completed";
  }[];
}

interface WeatherBasedAlert {
  id: string;
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  affectedAreas: string[];
  recommendations: string[];
  autoActions: string[];
  manualActions: string[];
  confidence: number;
}

const mockRecommendations: OperationalRecommendation[] = [
  {
    id: "ops-1",
    category: "staffing",
    priority: "high",
    title: "Increase Outdoor Staff for Perfect Weather Weekend",
    description: "Weather forecast shows ideal conditions (75°F, sunny, 0% rain) for Saturday-Sunday. Historical data suggests 40% increase in outdoor activity demand.",
    trigger: "weather",
    recommendations: [
      "Add 3 additional golf cart attendants for Saturday-Sunday",
      "Extend pool deck service hours until 8 PM",
      "Schedule extra groundskeeping staff for post-event cleanup",
      "Activate valet parking overflow protocol"
    ],
    estimatedImpact: {
      cost: "$1,200",
      efficiency: 85,
      memberSatisfaction: 92
    },
    timeframe: "today",
    confidence: 89,
    actionItems: [
      {
        title: "Contact part-time golf staff",
        assignee: "Golf Operations Manager",
        deadline: "Today 2:00 PM",
        status: "pending"
      },
      {
        title: "Adjust pool service schedule",
        assignee: "Pool Manager",
        deadline: "Today 3:00 PM",
        status: "pending"
      }
    ]
  },
  {
    id: "ops-2",
    category: "facility",
    priority: "high",
    title: "Pre-Storm Facility Preparation Required",
    description: "Severe weather alert for Tuesday: 60+ mph winds and heavy rain. Immediate action needed to secure outdoor furniture and equipment.",
    trigger: "weather",
    recommendations: [
      "Secure all outdoor furniture and umbrellas",
      "Check and clear drainage systems",
      "Prepare emergency generators and test backup systems",
      "Review emergency evacuation procedures with staff",
      "Stock emergency supplies in main buildings"
    ],
    estimatedImpact: {
      cost: "$800",
      efficiency: 95,
      memberSatisfaction: 88
    },
    timeframe: "immediate",
    confidence: 95,
    actionItems: [
      {
        title: "Deploy furniture securing protocol",
        assignee: "Facilities Team",
        deadline: "Today 6:00 PM",
        status: "in_progress"
      },
      {
        title: "Test backup generators",
        assignee: "Maintenance Chief",
        deadline: "Today 4:00 PM",
        status: "pending"
      }
    ]
  },
  {
    id: "ops-3",
    category: "energy",
    priority: "medium",
    title: "HVAC Optimization for Temperature Shift",
    description: "7-day forecast shows 15°F temperature drop starting Thursday. AI models predict 25% energy savings with pre-emptive HVAC adjustments.",
    trigger: "ai_prediction",
    recommendations: [
      "Adjust HVAC schedules to pre-heat buildings Tuesday night",
      "Switch to winter operational mode for pool heating systems",
      "Reduce cooling in non-essential areas Wednesday-Thursday",
      "Activate energy-saving protocols in guest rooms"
    ],
    estimatedImpact: {
      cost: "-$2,400",
      efficiency: 78,
      memberSatisfaction: 85
    },
    timeframe: "this_week",
    confidence: 82,
    actionItems: [
      {
        title: "Program HVAC schedule adjustments",
        assignee: "Building Automation Specialist",
        deadline: "Wednesday 9:00 AM",
        status: "pending"
      }
    ]
  },
  {
    id: "ops-4",
    category: "events",
    priority: "high",
    title: "Event Contingency Activation Recommended",
    description: "Saturday's Garden Party (150 guests) faces 70% rain probability. Multiple backup options available with member communication strategy.",
    trigger: "weather",
    recommendations: [
      "Activate Ballroom backup venue (already available)",
      "Deploy elegant tent solution for partial outdoor experience",
      "Adjust catering setup for indoor service",
      "Send weather update to all RSVP guests by Friday 2 PM",
      "Prepare enhanced indoor entertainment options"
    ],
    estimatedImpact: {
      cost: "$3,200",
      efficiency: 90,
      memberSatisfaction: 87
    },
    timeframe: "today",
    confidence: 91,
    actionItems: [
      {
        title: "Confirm Ballroom availability",
        assignee: "Events Coordinator",
        deadline: "Today 1:00 PM",
        status: "completed"
      },
      {
        title: "Order tent rental equipment",
        assignee: "Events Coordinator",
        deadline: "Today 4:00 PM",
        status: "pending"
      }
    ]
  },
  {
    id: "ops-5",
    category: "dining",
    priority: "medium",
    title: "Optimize Dining for Weather Patterns",
    description: "Cold front arrival coincides with weekend. Historical data shows 60% increase in wine room bookings and fireside dining requests during cold weather.",
    trigger: "weather",
    recommendations: [
      "Pre-stock wine room with premium selections",
      "Activate fireplace dining areas Friday evening",
      "Add comfort food specials to weekend menu",
      "Increase hot beverage station capacity",
      "Prepare weather-appropriate welcome amenities"
    ],
    estimatedImpact: {
      cost: "$900",
      efficiency: 88,
      memberSatisfaction: 94
    },
    timeframe: "this_week",
    confidence: 86,
    actionItems: [
      {
        title: "Review wine inventory levels",
        assignee: "Sommelier",
        deadline: "Friday 10:00 AM",
        status: "pending"
      }
    ]
  }
];

const weatherAlerts: WeatherBasedAlert[] = [
  {
    id: "alert-1",
    severity: "critical",
    title: "Severe Storm Warning - Immediate Action Required",
    description: "National Weather Service has issued a severe thunderstorm warning. 70+ mph winds, large hail, and flash flooding possible from 3-7 PM today.",
    affectedAreas: ["Golf Course", "Pool Deck", "Outdoor Dining", "Tennis Courts", "Parking Areas"],
    recommendations: [
      "Move all outdoor activities indoors immediately",
      "Close pool and water features",
      "Secure loose outdoor equipment",
      "Activate emergency communication system"
    ],
    autoActions: [
      "Pool pumps automatically shut down",
      "Smart building systems activated severe weather mode",
      "Emergency lighting systems armed",
      "HVAC systems switched to storm protection mode"
    ],
    manualActions: [
      "Staff should evacuate outdoor areas",
      "Members should be directed to interior spaces",
      "Review emergency shelter procedures",
      "Prepare for potential power outages"
    ],
    confidence: 98
  },
  {
    id: "alert-2",
    severity: "warning",
    title: "Heat Advisory - Member Safety Protocols",
    description: "Temperature expected to reach 95°F with heat index of 105°F. Enhanced hydration and cooling measures recommended.",
    affectedAreas: ["Golf Course", "Tennis Courts", "Pool Area", "Outdoor Dining"],
    recommendations: [
      "Increase hydration station availability",
      "Adjust outdoor activity schedules",
      "Enhanced shade deployment",
      "Proactive member wellness checks"
    ],
    autoActions: [
      "Misting systems activated at all outdoor stations",
      "Pool temperature lowered by 2 degrees",
      "HVAC systems increased capacity in common areas"
    ],
    manualActions: [
      "Staff should monitor members for heat exhaustion",
      "Offer complimentary cooling towels",
      "Recommend indoor activities during peak hours"
    ],
    confidence: 87
  }
];

const categoryIcons = {
  staffing: Users,
  facility: Building,
  events: Calendar,
  dining: Utensils,
  maintenance: Wrench,
  energy: Zap,
  security: Shield,
  transportation: Car
};

const priorityColors = {
  high: "bg-red-500 text-red-700 border-red-200",
  medium: "bg-yellow-500 text-yellow-700 border-yellow-200",
  low: "bg-green-500 text-green-700 border-green-200"
};

const severityColors = {
  critical: "bg-red-100 border-red-300 text-red-800",
  warning: "bg-yellow-100 border-yellow-300 text-yellow-800",
  info: "bg-blue-100 border-blue-300 text-blue-800"
};

export default function OperationsAI() {
  const [recommendations, setRecommendations] = useState<OperationalRecommendation[]>(mockRecommendations);
  const [alerts, setAlerts] = useState<WeatherBasedAlert[]>(weatherAlerts);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState(false);

  const filteredRecommendations = selectedCategory === "all" 
    ? recommendations 
    : recommendations.filter(rec => rec.category === selectedCategory);

  const getImpactColor = (value: number) => {
    if (value >= 90) return "text-green-600";
    if (value >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getTimeframeColor = (timeframe: string) => {
    switch (timeframe) {
      case "immediate": return "bg-red-100 text-red-800";
      case "today": return "bg-orange-100 text-orange-800";
      case "this_week": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleApproveRecommendation = (id: string) => {
    setRecommendations(prev => 
      prev.map(rec => 
        rec.id === id 
          ? { ...rec, actionItems: rec.actionItems.map(item => ({ ...item, status: "in_progress" as const })) }
          : rec
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">AI Operations Command Center</h2>
            <p className="text-slate-600">Weather-driven operational intelligence and automated recommendations</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2">
            <Activity className="w-4 h-4 mr-2" />
            {recommendations.length} Active Recommendations
          </Badge>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Configure AI
          </Button>
        </div>
      </div>

      {/* Critical Weather Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Weather-Based Alerts
          </h3>
          {alerts.map(alert => (
            <Card key={alert.id} className={`border-l-4 ${severityColors[alert.severity]}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className={`w-6 h-6 ${
                      alert.severity === 'critical' ? 'text-red-500' : 
                      alert.severity === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                    }`} />
                    <div>
                      <CardTitle className="text-lg">{alert.title}</CardTitle>
                      <p className="text-sm text-slate-600 mt-1">{alert.description}</p>
                    </div>
                  </div>
                  <Badge className={`${alert.severity === 'critical' ? 'bg-red-500' : alert.severity === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'} text-white`}>
                    {alert.confidence}% Confidence
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-blue-600" />
                      Automated Actions
                    </h4>
                    <ul className="space-y-1 text-sm text-slate-600">
                      {alert.autoActions.map((action, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                      <Users className="w-4 h-4 text-orange-600" />
                      Required Staff Actions
                    </h4>
                    <ul className="space-y-1 text-sm text-slate-600">
                      {alert.manualActions.map((action, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <Clock className="w-3 h-3 text-orange-500" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    <Shield className="w-4 h-4 mr-2" />
                    Acknowledge Alert
                  </Button>
                  <Button variant="outline">
                    <Phone className="w-4 h-4 mr-2" />
                    Notify Staff
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        <Button 
          variant={selectedCategory === "all" ? "default" : "outline"} 
          size="sm"
          onClick={() => setSelectedCategory("all")}
        >
          All Categories
        </Button>
        {Object.entries(categoryIcons).map(([category, Icon]) => (
          <Button 
            key={category}
            variant={selectedCategory === category ? "default" : "outline"} 
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="capitalize"
          >
            <Icon className="w-4 h-4 mr-2" />
            {category}
          </Button>
        ))}
      </div>

      {/* Recommendations Grid */}
      <div className="space-y-6">
        {filteredRecommendations.map(recommendation => {
          const CategoryIcon = categoryIcons[recommendation.category];
          return (
            <Card key={recommendation.id} className="border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                      <CategoryIcon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-lg">{recommendation.title}</CardTitle>
                        <Badge className={`${priorityColors[recommendation.priority]} text-white`}>
                          {recommendation.priority} priority
                        </Badge>
                        <Badge className={getTimeframeColor(recommendation.timeframe)}>
                          {recommendation.timeframe}
                        </Badge>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{recommendation.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-slate-900">{recommendation.confidence}%</div>
                    <div className="text-sm text-slate-500">confidence</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Recommendations */}
                  <div className="lg:col-span-2">
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-yellow-500" />
                      AI Recommendations
                    </h4>
                    <ul className="space-y-2">
                      {recommendation.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-slate-700">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center mt-0.5">
                            <span className="text-xs font-medium text-blue-600">{index + 1}</span>
                          </div>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Impact Metrics */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <Target className="w-4 h-4 text-green-500" />
                      Estimated Impact
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Cost Impact</span>
                        <span className={`font-medium ${recommendation.estimatedImpact.cost.startsWith('-') ? 'text-green-600' : 'text-slate-900'}`}>
                          {recommendation.estimatedImpact.cost}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-slate-600">Efficiency</span>
                          <span className={`text-sm font-medium ${getImpactColor(recommendation.estimatedImpact.efficiency)}`}>
                            {recommendation.estimatedImpact.efficiency}%
                          </span>
                        </div>
                        <Progress value={recommendation.estimatedImpact.efficiency} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-slate-600">Member Satisfaction</span>
                          <span className={`text-sm font-medium ${getImpactColor(recommendation.estimatedImpact.memberSatisfaction)}`}>
                            {recommendation.estimatedImpact.memberSatisfaction}%
                          </span>
                        </div>
                        <Progress value={recommendation.estimatedImpact.memberSatisfaction} className="h-2" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Items */}
                {recommendation.actionItems.length > 0 && (
                  <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-500" />
                      Action Items
                    </h4>
                    <div className="space-y-2">
                      {recommendation.actionItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${
                              item.status === 'completed' ? 'bg-green-500' :
                              item.status === 'in_progress' ? 'bg-yellow-500' : 'bg-gray-300'
                            }`} />
                            <div>
                              <div className="text-sm font-medium text-slate-900">{item.title}</div>
                              <div className="text-xs text-slate-500">{item.assignee} • Due: {item.deadline}</div>
                            </div>
                          </div>
                          <Badge variant="outline" className={
                            item.status === 'completed' ? 'text-green-600' :
                            item.status === 'in_progress' ? 'text-yellow-600' : 'text-gray-600'
                          }>
                            {item.status.replace('_', ' ')}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-6 flex gap-3">
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={() => handleApproveRecommendation(recommendation.id)}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve & Execute
                  </Button>
                  <Button variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Discuss with Team
                  </Button>
                  <Button variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Later
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* AI Configuration Panel */}
      <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">AI Operations Active</h3>
                <p className="text-slate-600">Your AI system is monitoring operations, predicting maintenance needs, and optimizing performance.</p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
              <CheckCircle className="w-4 h-4 mr-2" />
              AI System Active
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
