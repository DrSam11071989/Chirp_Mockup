import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Activity,
  Server,
  Database,
  Cloud,
  Shield,
  Zap,
  Globe,
  Wifi,
  HardDrive,
  Cpu,
  MemoryStick,
  Network,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Settings,
  Bell,
  Eye,
  Download,
  Upload,
  BarChart3,
  PieChart,
  LineChart,
  Monitor,
  Smartphone,
  Radio,
  Lock,
  Unlock,
  Key,
  UserCheck,
  MessageSquare,
  Mail,
  Calendar,
  FileText,
  Image,
  Video,
  Music,
  Package,
  Truck,
  MapPin,
  Search,
  Filter,
  ExternalLink,
  Info,
  AlertCircle,
  Timer,
  Gauge,
} from "lucide-react";

interface ServiceStatus {
  id: string;
  name: string;
  status: "operational" | "degraded" | "major_outage" | "maintenance";
  uptime: number;
  responseTime: number;
  lastIncident: string;
  description: string;
  icon: any;
  category: "core" | "api" | "infrastructure" | "external";
  metrics: {
    cpu: number;
    memory: number;
    disk: number;
    network: number;
  };
}

interface Incident {
  id: string;
  title: string;
  status: "investigating" | "identified" | "monitoring" | "resolved";
  severity: "low" | "medium" | "high" | "critical";
  startTime: string;
  endTime?: string;
  description: string;
  updates: {
    time: string;
    message: string;
    status: string;
  }[];
}

const mockServices: ServiceStatus[] = [
  {
    id: "web-app",
    name: "Web Application",
    status: "operational",
    uptime: 99.98,
    responseTime: 145,
    lastIncident: "2024-01-10",
    description: "Main web application frontend",
    icon: Monitor,
    category: "core",
    metrics: { cpu: 23, memory: 67, disk: 45, network: 78 }
  },
  {
    id: "api-gateway",
    name: "API Gateway",
    status: "operational", 
    uptime: 99.95,
    responseTime: 89,
    lastIncident: "2024-01-08",
    description: "API request routing and load balancing",
    icon: Network,
    category: "api",
    metrics: { cpu: 45, memory: 82, disk: 34, network: 92 }
  },
  {
    id: "auth-service",
    name: "Authentication Service",
    status: "operational",
    uptime: 99.99,
    responseTime: 67,
    lastIncident: "2024-01-05",
    description: "User authentication and authorization",
    icon: Shield,
    category: "core",
    metrics: { cpu: 12, memory: 34, disk: 23, network: 56 }
  },
  {
    id: "database-primary",
    name: "Primary Database",
    status: "operational",
    uptime: 99.97,
    responseTime: 23,
    lastIncident: "2024-01-12",
    description: "PostgreSQL primary database cluster",
    icon: Database,
    category: "infrastructure",
    metrics: { cpu: 34, memory: 78, disk: 67, network: 45 }
  },
  {
    id: "database-replica",
    name: "Database Replica",
    status: "operational",
    uptime: 99.94,
    responseTime: 34,
    lastIncident: "2024-01-15",
    description: "Read replica for database load balancing",
    icon: Database,
    category: "infrastructure",
    metrics: { cpu: 29, memory: 72, disk: 61, network: 43 }
  },
  {
    id: "redis-cache",
    name: "Redis Cache",
    status: "operational",
    uptime: 99.96,
    responseTime: 12,
    lastIncident: "2024-01-07",
    description: "In-memory caching layer",
    icon: Zap,
    category: "infrastructure",
    metrics: { cpu: 18, memory: 88, disk: 12, network: 67 }
  },
  {
    id: "file-storage",
    name: "File Storage",
    status: "degraded",
    uptime: 99.85,
    responseTime: 234,
    lastIncident: "2024-01-22",
    description: "S3-compatible object storage",
    icon: HardDrive,
    category: "infrastructure",
    metrics: { cpu: 56, memory: 91, disk: 89, network: 34 }
  },
  {
    id: "email-service",
    name: "Email Service",
    status: "operational",
    uptime: 99.89,
    responseTime: 456,
    lastIncident: "2024-01-18",
    description: "SMTP email delivery service",
    icon: Mail,
    category: "external",
    metrics: { cpu: 21, memory: 45, disk: 23, network: 78 }
  },
  {
    id: "sms-service",
    name: "SMS Service",
    status: "operational",
    uptime: 99.92,
    responseTime: 678,
    lastIncident: "2024-01-16",
    description: "SMS messaging via Twilio",
    icon: Smartphone,
    category: "external",
    metrics: { cpu: 15, memory: 32, disk: 18, network: 89 }
  },
  {
    id: "payment-gateway",
    name: "Payment Gateway",
    status: "operational",
    uptime: 99.97,
    responseTime: 123,
    lastIncident: "2024-01-09",
    description: "Stripe payment processing",
    icon: Lock,
    category: "external",
    metrics: { cpu: 8, memory: 23, disk: 15, network: 67 }
  },
  {
    id: "cdn",
    name: "Content Delivery Network",
    status: "operational",
    uptime: 99.99,
    responseTime: 45,
    lastIncident: "2024-01-03",
    description: "CloudFlare CDN for static assets",
    icon: Globe,
    category: "infrastructure",
    metrics: { cpu: 12, memory: 34, disk: 45, network: 98 }
  },
  {
    id: "monitoring",
    name: "Monitoring & Alerting",
    status: "operational",
    uptime: 99.94,
    responseTime: 89,
    lastIncident: "2024-01-14",
    description: "Application performance monitoring",
    icon: Activity,
    category: "infrastructure",
    metrics: { cpu: 25, memory: 56, disk: 34, network: 78 }
  }
];

const mockIncidents: Incident[] = [
  {
    id: "inc-001",
    title: "File Storage Performance Degradation",
    status: "monitoring",
    severity: "medium",
    startTime: "2024-01-22T14:30:00Z",
    description: "Users experiencing slower file upload/download speeds",
    updates: [
      {
        time: "2024-01-22T14:30:00Z",
        message: "We are investigating reports of slow file upload/download speeds",
        status: "investigating"
      },
      {
        time: "2024-01-22T15:15:00Z", 
        message: "Issue identified - scaling storage infrastructure to handle increased load",
        status: "identified"
      },
      {
        time: "2024-01-22T16:00:00Z",
        message: "Additional storage nodes deployed, monitoring performance improvement",
        status: "monitoring"
      }
    ]
  },
  {
    id: "inc-002",
    title: "Scheduled Database Maintenance",
    status: "resolved",
    severity: "low",
    startTime: "2024-01-20T02:00:00Z",
    endTime: "2024-01-20T03:30:00Z",
    description: "Planned database maintenance window for security updates",
    updates: [
      {
        time: "2024-01-20T02:00:00Z",
        message: "Maintenance window started - database updates in progress",
        status: "monitoring"
      },
      {
        time: "2024-01-20T03:30:00Z",
        message: "Maintenance completed successfully - all services restored",
        status: "resolved"
      }
    ]
  }
];

const overallMetrics = {
  totalServices: mockServices.length,
  operationalServices: mockServices.filter(s => s.status === "operational").length,
  avgUptime: mockServices.reduce((sum, s) => sum + s.uptime, 0) / mockServices.length,
  avgResponseTime: mockServices.reduce((sum, s) => sum + s.responseTime, 0) / mockServices.length,
  activeIncidents: mockIncidents.filter(i => i.status !== "resolved").length,
  lastUpdated: new Date().toISOString()
};

export default function SystemStatus() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [refreshTime, setRefreshTime] = useState(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setRefreshTime(new Date());
      }, 30000); // Refresh every 30 seconds

      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational": return "text-green-600 bg-green-50 border-green-200";
      case "degraded": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "major_outage": return "text-red-600 bg-red-50 border-red-200";
      case "maintenance": return "text-blue-600 bg-blue-50 border-blue-200";
      default: return "text-slate-600 bg-slate-50 border-slate-200";
    }
  };

  const getIncidentSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "text-blue-600 bg-blue-50 border-blue-200";
      case "medium": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "high": return "text-orange-600 bg-orange-50 border-orange-200";
      case "critical": return "text-red-600 bg-red-50 border-red-200";
      default: return "text-slate-600 bg-slate-50 border-slate-200";
    }
  };

  const getIncidentStatusIcon = (status: string) => {
    switch (status) {
      case "investigating": return Search;
      case "identified": return AlertTriangle;
      case "monitoring": return Eye;
      case "resolved": return CheckCircle;
      default: return AlertCircle;
    }
  };

  const filteredServices = selectedCategory === "all" 
    ? mockServices 
    : mockServices.filter(service => service.category === selectedCategory);

  const categories = [
    { id: "all", name: "All Services", count: mockServices.length },
    { id: "core", name: "Core Services", count: mockServices.filter(s => s.category === "core").length },
    { id: "api", name: "API Services", count: mockServices.filter(s => s.category === "api").length },
    { id: "infrastructure", name: "Infrastructure", count: mockServices.filter(s => s.category === "infrastructure").length },
    { id: "external", name: "External Services", count: mockServices.filter(s => s.category === "external").length },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 text-white">
        <div className="px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center">
                  <Activity className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">System Status</h1>
                  <p className="text-blue-200">Real-time platform health monitoring</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Badge 
                  className={`px-4 py-2 ${
                    overallMetrics.operationalServices === overallMetrics.totalServices
                      ? "bg-green-500 text-white"
                      : "bg-yellow-500 text-black"
                  }`}
                >
                  {overallMetrics.operationalServices === overallMetrics.totalServices
                    ? "All Systems Operational"
                    : `${overallMetrics.operationalServices}/${overallMetrics.totalServices} Operational`
                  }
                </Badge>
                <Button 
                  variant="outline" 
                  className="border-white/30 text-white hover:bg-white/20"
                  onClick={() => setRefreshTime(new Date())}
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/20">
                  <Bell className="w-4 h-4 mr-2" />
                  Subscribe
                </Button>
              </div>
            </div>

            {/* Overall Metrics */}
            <div className="grid grid-cols-4 gap-6 mt-8">
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{overallMetrics.avgUptime.toFixed(2)}%</div>
                  <div className="text-blue-200 text-sm">Average Uptime</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{Math.round(overallMetrics.avgResponseTime)}ms</div>
                  <div className="text-blue-200 text-sm">Avg Response Time</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{overallMetrics.activeIncidents}</div>
                  <div className="text-blue-200 text-sm">Active Incidents</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">99.97%</div>
                  <div className="text-blue-200 text-sm">SLA Compliance</div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6 text-center">
              <p className="text-blue-200 text-sm">
                Last updated: {refreshTime.toLocaleString()} • Auto-refresh: {autoRefresh ? "ON" : "OFF"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="services" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="incidents">Incidents</TabsTrigger>
              <TabsTrigger value="metrics">Metrics</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            {/* Services Tab */}
            <TabsContent value="services" className="space-y-6">
              {/* Category Filters */}
              <Card className="border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-slate-700">Filter by category:</span>
                      <div className="flex gap-2">
                        {categories.map(category => (
                          <Button
                            key={category.id}
                            variant={selectedCategory === category.id ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedCategory(category.id)}
                          >
                            {category.name} ({category.count})
                          </Button>
                        ))}
                      </div>
                    </div>
                    <div className="text-sm text-slate-600">
                      {filteredServices.length} services
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Services Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredServices.map((service) => {
                  const ServiceIcon = service.icon;
                  return (
                    <Card key={service.id} className="border-0 shadow-xl hover:shadow-2xl transition-shadow">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                              <ServiceIcon className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{service.name}</CardTitle>
                              <p className="text-sm text-slate-600">{service.description}</p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(service.status)} variant="outline">
                            {service.status.replace('_', ' ')}
                          </Badge>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        {/* Key Metrics */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-3 bg-green-50 rounded-lg">
                            <div className="text-lg font-bold text-green-600">{service.uptime}%</div>
                            <div className="text-xs text-slate-600">Uptime</div>
                          </div>
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">{service.responseTime}ms</div>
                            <div className="text-xs text-slate-600">Response</div>
                          </div>
                        </div>

                        {/* Resource Usage */}
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-sm">
                            <span className="flex items-center gap-1">
                              <Cpu className="w-3 h-3" />
                              CPU
                            </span>
                            <span>{service.metrics.cpu}%</span>
                          </div>
                          <Progress value={service.metrics.cpu} className="h-1" />
                          
                          <div className="flex justify-between items-center text-sm">
                            <span className="flex items-center gap-1">
                              <MemoryStick className="w-3 h-3" />
                              Memory
                            </span>
                            <span>{service.metrics.memory}%</span>
                          </div>
                          <Progress value={service.metrics.memory} className="h-1" />
                          
                          <div className="flex justify-between items-center text-sm">
                            <span className="flex items-center gap-1">
                              <HardDrive className="w-3 h-3" />
                              Disk
                            </span>
                            <span>{service.metrics.disk}%</span>
                          </div>
                          <Progress value={service.metrics.disk} className="h-1" />
                          
                          <div className="flex justify-between items-center text-sm">
                            <span className="flex items-center gap-1">
                              <Wifi className="w-3 h-3" />
                              Network
                            </span>
                            <span>{service.metrics.network}%</span>
                          </div>
                          <Progress value={service.metrics.network} className="h-1" />
                        </div>

                        <div className="pt-2 border-t text-sm text-slate-500">
                          Last incident: {new Date(service.lastIncident).toLocaleDateString()}
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Eye className="w-4 h-4 mr-2" />
                            Details
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            Metrics
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            {/* Incidents Tab */}
            <TabsContent value="incidents" className="space-y-6">
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Current & Recent Incidents</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-800">
                        {mockIncidents.filter(i => i.status === "resolved").length} Resolved
                      </Badge>
                      <Badge className="bg-yellow-100 text-yellow-800">
                        {mockIncidents.filter(i => i.status !== "resolved").length} Active
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {mockIncidents.map((incident) => {
                      const StatusIcon = getIncidentStatusIcon(incident.status);
                      return (
                        <div key={incident.id} className="border rounded-lg p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
                                <StatusIcon className="w-6 h-6 text-red-600" />
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold text-slate-900">{incident.title}</h3>
                                <p className="text-sm text-slate-600 mt-1">{incident.description}</p>
                                <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                                  <span>Started: {new Date(incident.startTime).toLocaleString()}</span>
                                  {incident.endTime && (
                                    <span>• Resolved: {new Date(incident.endTime).toLocaleString()}</span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col gap-2">
                              <Badge className={getIncidentSeverityColor(incident.severity)} variant="outline">
                                {incident.severity} severity
                              </Badge>
                              <Badge variant="outline">
                                {incident.status}
                              </Badge>
                            </div>
                          </div>

                          {/* Incident Timeline */}
                          <div className="border-t pt-4">
                            <h4 className="font-medium text-slate-900 mb-3">Updates</h4>
                            <div className="space-y-3">
                              {incident.updates.map((update, index) => (
                                <div key={index} className="flex items-start gap-3 text-sm">
                                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className="font-medium">{new Date(update.time).toLocaleTimeString()}</span>
                                      <Badge variant="outline" className="text-xs">{update.status}</Badge>
                                    </div>
                                    <p className="text-slate-600 mt-1">{update.message}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {mockIncidents.length === 0 && (
                      <div className="text-center py-12">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-600 mb-2">No Current Incidents</h3>
                        <p className="text-slate-500">All systems are running smoothly!</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Metrics Tab */}
            <TabsContent value="metrics">
              <div className="text-center py-12">
                <BarChart3 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-600 mb-2">Detailed Metrics</h3>
                <p className="text-slate-500">Advanced monitoring dashboards coming soon...</p>
              </div>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="history">
              <div className="text-center py-12">
                <Clock className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-600 mb-2">Historical Data</h3>
                <p className="text-slate-500">Historical uptime and incident reports coming soon...</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
