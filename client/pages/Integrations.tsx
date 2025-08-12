import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Network,
  Plug,
  Settings,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Key,
  Database,
  BarChart3,
  CreditCard,
  Calendar,
  Users,
  Mail,
  Smartphone,
  MessageCircle,
  Globe,
  Cloud,
  Server,
  Activity,
  Zap,
  Shield,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Copy,
  RefreshCw,
  Download,
  Upload,
  Edit,
  Trash2,
  Plus,
  Save,
  ExternalLink,
  Info,
  AlertCircle,
  TrendingUp,
  DollarSign,
  MapPin,
  FileText,
  Image,
  Video,
  Music,
  Package,
  Truck,
  Building,
  Target,
  Gauge,
  LineChart,
  PieChart,
  MonitorSpeaker,
} from "lucide-react";

interface Integration {
  id: string;
  name: string;
  description: string;
  category: "pos" | "reservation" | "payment" | "communication" | "analytics" | "member_management" | "maintenance";
  status: "connected" | "disconnected" | "error" | "pending";
  isActive: boolean;
  provider: string;
  icon: any;
  color: string;
  lastSync: string;
  syncFrequency: string;
  dataPoints: string[];
  configuration: {
    [key: string]: any;
  };
  metrics: {
    totalRecords: number;
    lastWeekSync: number;
    errorRate: number;
    averageResponseTime: number;
  };
  features: string[];
  setupSteps: string[];
}

const mockIntegrations: Integration[] = [
  {
    id: "jonas-pos",
    name: "Jonas POS",
    description: "Point of sale system integration for F&B operations",
    category: "pos",
    status: "connected",
    isActive: true,
    provider: "Jonas Software",
    icon: CreditCard,
    color: "blue",
    lastSync: "2024-01-22T15:30:00Z",
    syncFrequency: "Real-time",
    dataPoints: ["Sales Data", "Menu Items", "Customer Orders", "Payment Methods", "Staff Performance"],
    configuration: {
      apiKey: "••••••••••••3a7b",
      webhookUrl: "https://api.example.com/webhooks/jonas",
      storeId: "STORE_001",
      environment: "production"
    },
    metrics: {
      totalRecords: 15420,
      lastWeekSync: 2340,
      errorRate: 0.2,
      averageResponseTime: 145
    },
    features: ["Real-time Sales Sync", "Menu Management", "Staff Analytics", "Customer Insights"],
    setupSteps: [
      "Obtain API credentials from Jonas admin panel",
      "Configure webhook endpoints",
      "Set up data mapping preferences",
      "Test connection and validate data flow"
    ]
  },
  {
    id: "foretees",
    name: "ForeTees",
    description: "Golf tee time and reservation management system",
    category: "reservation",
    status: "connected",
    isActive: true,
    provider: "ForeTees",
    icon: Calendar,
    color: "green",
    lastSync: "2024-01-22T15:25:00Z",
    syncFrequency: "Every 15 minutes",
    dataPoints: ["Tee Times", "Member Reservations", "Course Availability", "Tournament Data", "Member Preferences"],
    configuration: {
      clubId: "CLUB_12345",
      apiToken: "••••••••••••9f2e",
      syncInterval: "15",
      courseIds: ["COURSE_1", "COURSE_2"]
    },
    metrics: {
      totalRecords: 8930,
      lastWeekSync: 1876,
      errorRate: 0.1,
      averageResponseTime: 230
    },
    features: ["Tee Time Sync", "Member Reservations", "Course Analytics", "Tournament Management"],
    setupSteps: [
      "Connect to ForeTees API with club credentials",
      "Configure course and tee time preferences",
      "Set up member data synchronization",
      "Enable real-time reservation updates"
    ]
  },
  {
    id: "powerbi",
    name: "Power BI",
    description: "Business intelligence and analytics platform",
    category: "analytics",
    status: "connected",
    isActive: true,
    provider: "Microsoft",
    icon: BarChart3,
    color: "yellow",
    lastSync: "2024-01-22T14:00:00Z",
    syncFrequency: "Daily",
    dataPoints: ["Member Analytics", "Revenue Reports", "Operational Metrics", "Custom Dashboards", "KPI Tracking"],
    configuration: {
      tenantId: "••••••••-••••-••••-••••-••••••••4c8d",
      workspaceId: "WS_789012",
      datasetIds: ["DS_001", "DS_002", "DS_003"],
      refreshSchedule: "daily"
    },
    metrics: {
      totalRecords: 125000,
      lastWeekSync: 7,
      errorRate: 0.05,
      averageResponseTime: 2340
    },
    features: ["Custom Dashboards", "Automated Reports", "Data Visualization", "Scheduled Exports"],
    setupSteps: [
      "Set up Power BI workspace and datasets",
      "Configure data source connections",
      "Create custom dashboard templates",
      "Schedule automated data refreshes"
    ]
  },
  {
    id: "pacesetter",
    name: "Pace Setter",
    description: "Golf course maintenance and operations management",
    category: "maintenance",
    status: "connected",
    isActive: true,
    provider: "Pace Setter",
    icon: Target,
    color: "emerald",
    lastSync: "2024-01-22T13:45:00Z",
    syncFrequency: "Hourly",
    dataPoints: ["Maintenance Schedules", "Equipment Status", "Course Conditions", "Weather Data", "Staff Assignments"],
    configuration: {
      facilityId: "FAC_456789",
      apiKey: "••••••••••••1m9n",
      departmentIds: ["GREENS", "EQUIPMENT", "IRRIGATION"],
      weatherSync: true
    },
    metrics: {
      totalRecords: 3450,
      lastWeekSync: 168,
      errorRate: 0.3,
      averageResponseTime: 456
    },
    features: ["Maintenance Tracking", "Equipment Management", "Weather Integration", "Staff Scheduling"],
    setupSteps: [
      "Register facility with Pace Setter system",
      "Configure maintenance categories and equipment",
      "Set up staff access and permissions",
      "Enable weather data integration"
    ]
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    description: "Email marketing and member communication platform",
    category: "communication",
    status: "connected",
    isActive: false,
    provider: "Mailchimp",
    icon: Mail,
    color: "orange",
    lastSync: "2024-01-20T10:30:00Z",
    syncFrequency: "Manual",
    dataPoints: ["Member Lists", "Email Campaigns", "Engagement Metrics", "Automation Workflows", "A/B Test Results"],
    configuration: {
      apiKey: "••••••••••••5k7j",
      listId: "LIST_ABC123",
      serverPrefix: "us19",
      automationEnabled: false
    },
    metrics: {
      totalRecords: 2850,
      lastWeekSync: 0,
      errorRate: 0,
      averageResponseTime: 678
    },
    features: ["Email Campaigns", "Member Segmentation", "Automation", "Analytics"],
    setupSteps: [
      "Connect Mailchimp account with API key",
      "Create member audience and segments",
      "Set up email templates and campaigns",
      "Configure automation workflows"
    ]
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "Payment processing and billing management",
    category: "payment",
    status: "error",
    isActive: true,
    provider: "Stripe",
    icon: CreditCard,
    color: "purple",
    lastSync: "2024-01-22T11:15:00Z",
    syncFrequency: "Real-time",
    dataPoints: ["Payment Transactions", "Member Billing", "Subscription Management", "Refund Processing", "Revenue Analytics"],
    configuration: {
      publishableKey: "pk_live_••••••••••••••••••••••••••••3x9z",
      secretKey: "sk_live_••••••••••••••••••••••••••••7h2k",
      webhookSecret: "whsec_••••••••••••••••••••••••1a4b",
      currency: "USD"
    },
    metrics: {
      totalRecords: 9876,
      lastWeekSync: 543,
      errorRate: 2.1,
      averageResponseTime: 189
    },
    features: ["Payment Processing", "Subscription Billing", "Refund Management", "Revenue Tracking"],
    setupSteps: [
      "Set up Stripe account and obtain API keys",
      "Configure webhook endpoints for real-time updates",
      "Set up payment methods and billing preferences",
      "Test payment flows and error handling"
    ]
  },
  {
    id: "twilio",
    name: "Twilio",
    description: "SMS and voice communication platform",
    category: "communication",
    status: "disconnected",
    isActive: false,
    provider: "Twilio",
    icon: Smartphone,
    color: "red",
    lastSync: "2024-01-18T16:20:00Z",
    syncFrequency: "Real-time",
    dataPoints: ["SMS Messages", "Voice Calls", "Delivery Status", "Member Preferences", "Communication Logs"],
    configuration: {
      accountSid: "AC••••••••••••••••••••••••••••••8f",
      authToken: "••••••••••••••••••••••••••••2d9c",
      phoneNumber: "+1555******",
      messagingServiceSid: null
    },
    metrics: {
      totalRecords: 1234,
      lastWeekSync: 0,
      errorRate: 0,
      averageResponseTime: 0
    },
    features: ["SMS Messaging", "Voice Calls", "Delivery Tracking", "Two-way Communication"],
    setupSteps: [
      "Create Twilio account and verify phone number",
      "Configure messaging services and phone numbers",
      "Set up webhook endpoints for message delivery",
      "Test SMS and voice communication flows"
    ]
  }
];

const integrationCategories = [
  { id: "all", name: "All Integrations", icon: Network, color: "slate" },
  { id: "pos", name: "Point of Sale", icon: CreditCard, color: "blue" },
  { id: "reservation", name: "Reservations", icon: Calendar, color: "green" },
  { id: "payment", name: "Payments", icon: DollarSign, color: "purple" },
  { id: "communication", name: "Communication", icon: MessageCircle, color: "orange" },
  { id: "analytics", name: "Analytics", icon: BarChart3, color: "yellow" },
  { id: "member_management", name: "Member Management", icon: Users, color: "pink" },
  { id: "maintenance", name: "Maintenance", icon: Settings, color: "emerald" },
];

export default function Integrations() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [isConfigDialogOpen, setIsConfigDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showInactiveOnly, setShowInactiveOnly] = useState(false);

  const filteredIntegrations = mockIntegrations.filter(integration => {
    const matchesCategory = selectedCategory === "all" || integration.category === selectedCategory;
    const matchesSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesActiveFilter = !showInactiveOnly || !integration.isActive;
    return matchesCategory && matchesSearch && matchesActiveFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected": return "text-green-600 bg-green-50 border-green-200";
      case "disconnected": return "text-slate-600 bg-slate-50 border-slate-200";
      case "error": return "text-red-600 bg-red-50 border-red-200";
      case "pending": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      default: return "text-slate-600 bg-slate-50 border-slate-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected": return CheckCircle;
      case "disconnected": return XCircle;
      case "error": return AlertTriangle;
      case "pending": return Clock;
      default: return XCircle;
    }
  };

  const getCategoryColor = (category: string) => {
    const categoryData = integrationCategories.find(c => c.id === category);
    return categoryData?.color || "slate";
  };

  const handleToggleIntegration = (integrationId: string) => {
    // Toggle integration active state
    console.log(`Toggling integration: ${integrationId}`);
  };

  const handleConfigureIntegration = (integration: Integration) => {
    setSelectedIntegration(integration);
    setIsConfigDialogOpen(true);
  };

  const connectedIntegrations = mockIntegrations.filter(i => i.status === "connected" && i.isActive);
  const totalSyncedRecords = mockIntegrations.reduce((sum, i) => sum + i.metrics.totalRecords, 0);
  const avgResponseTime = mockIntegrations.reduce((sum, i) => sum + i.metrics.averageResponseTime, 0) / mockIntegrations.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 text-white">
        <div className="px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                  <Network className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Integrations</h1>
                  <p className="text-blue-200">3rd party data connections & sync management</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Badge className="bg-white/20 text-white px-4 py-2 border border-white/30">
                  <Plug className="w-4 h-4 mr-2" />
                  {connectedIntegrations.length} Connected
                </Badge>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/20">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </div>

            {/* Platform Overview */}
            <div className="grid grid-cols-4 gap-6 mt-8">
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{connectedIntegrations.length}</div>
                  <div className="text-blue-200 text-sm">Active Integrations</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{totalSyncedRecords.toLocaleString()}</div>
                  <div className="text-blue-200 text-sm">Total Records Synced</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{Math.round(avgResponseTime)}ms</div>
                  <div className="text-blue-200 text-sm">Avg Response Time</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">99.8%</div>
                  <div className="text-blue-200 text-sm">Uptime</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Filters and Search */}
          <Card className="border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Input
                    placeholder="Search integrations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64"
                  />
                  
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={showInactiveOnly}
                      onCheckedChange={setShowInactiveOnly}
                    />
                    <Label className="text-sm">Show inactive only</Label>
                  </div>
                </div>

                <div className="text-sm text-slate-600">
                  Showing {filteredIntegrations.length} integrations
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Categories */}
          <div className="grid grid-cols-8 gap-4">
            {integrationCategories.map(category => {
              const CategoryIcon = category.icon;
              const categoryCount = selectedCategory === category.id && category.id === "all" 
                ? mockIntegrations.length 
                : mockIntegrations.filter(i => i.category === category.id).length;
              
              return (
                <Card 
                  key={category.id} 
                  className={`border-0 shadow-lg cursor-pointer transition-all hover:shadow-xl ${
                    selectedCategory === category.id ? 'ring-2 ring-purple-500' : ''
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 rounded-lg bg-${category.color}-100 flex items-center justify-center mx-auto mb-3`}>
                      <CategoryIcon className={`w-6 h-6 text-${category.color}-600`} />
                    </div>
                    <h3 className="font-medium text-slate-900 text-sm mb-1">{category.name}</h3>
                    <div className="text-xs text-slate-600">
                      {category.id === "all" ? mockIntegrations.length : categoryCount} integrations
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Integrations Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredIntegrations.map((integration) => {
              const IntegrationIcon = integration.icon;
              const StatusIcon = getStatusIcon(integration.status);
              
              return (
                <Card key={integration.id} className="border-0 shadow-xl hover:shadow-2xl transition-shadow">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-lg bg-${integration.color}-100 flex items-center justify-center`}>
                          <IntegrationIcon className={`w-6 h-6 text-${integration.color}-600`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{integration.name}</CardTitle>
                          <p className="text-sm text-slate-600">{integration.provider}</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge className={getStatusColor(integration.status)} variant="outline">
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {integration.status}
                        </Badge>
                        <Switch
                          checked={integration.isActive}
                          onCheckedChange={() => handleToggleIntegration(integration.id)}
                          size="sm"
                        />
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-sm text-slate-600">{integration.description}</p>

                    {/* Sync Info */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-500">Last Sync:</span>
                        <div className="font-medium">
                          {integration.status === "connected" 
                            ? new Date(integration.lastSync).toLocaleDateString()
                            : "Never"
                          }
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-500">Frequency:</span>
                        <div className="font-medium">{integration.syncFrequency}</div>
                      </div>
                    </div>

                    {/* Metrics */}
                    {integration.status === "connected" && (
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center p-2 bg-blue-50 rounded">
                          <div className="font-bold text-blue-600">{integration.metrics.totalRecords.toLocaleString()}</div>
                          <div className="text-slate-600">Records</div>
                        </div>
                        <div className="text-center p-2 bg-green-50 rounded">
                          <div className="font-bold text-green-600">{integration.metrics.errorRate}%</div>
                          <div className="text-slate-600">Error Rate</div>
                        </div>
                      </div>
                    )}

                    {/* Data Points */}
                    <div>
                      <span className="text-sm font-medium text-slate-700">Data Points:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {integration.dataPoints.slice(0, 3).map((point, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {point}
                          </Badge>
                        ))}
                        {integration.dataPoints.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{integration.dataPoints.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleConfigureIntegration(integration)}
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Metrics
                      </Button>
                      {integration.status === "error" && (
                        <Button variant="outline" size="sm" className="text-red-600">
                          <RefreshCw className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredIntegrations.length === 0 && (
            <div className="text-center py-12">
              <Network className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No integrations found</h3>
              <p className="text-slate-500 mb-6">Try adjusting your search or category filters</p>
              <Button onClick={() => setSelectedCategory("all")}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Show All Integrations
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Configuration Dialog */}
      <Dialog open={isConfigDialogOpen} onOpenChange={setIsConfigDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedIntegration && (
                <>
                  <selectedIntegration.icon className="w-5 h-5" />
                  Configure {selectedIntegration.name}
                </>
              )}
            </DialogTitle>
          </DialogHeader>
          
          {selectedIntegration && (
            <Tabs defaultValue="config" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="config">Configuration</TabsTrigger>
                <TabsTrigger value="data">Data Mapping</TabsTrigger>
                <TabsTrigger value="metrics">Metrics</TabsTrigger>
                <TabsTrigger value="logs">Sync Logs</TabsTrigger>
              </TabsList>

              <TabsContent value="config" className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Connection Settings</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(selectedIntegration.configuration).map(([key, value]) => (
                        <div key={key}>
                          <Label className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</Label>
                          <div className="flex items-center gap-2">
                            <Input
                              value={typeof value === 'string' ? value : JSON.stringify(value)}
                              type={key.toLowerCase().includes('key') || key.toLowerCase().includes('secret') ? 'password' : 'text'}
                              readOnly
                            />
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Setup Instructions</h3>
                    <div className="space-y-3">
                      {selectedIntegration.setupSteps.map((step, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                            {index + 1}
                          </div>
                          <p className="text-sm text-slate-700">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4 border-t">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Save className="w-4 h-4 mr-2" />
                      Save Configuration
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Test Connection
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="data">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Data Points & Mapping</h3>
                  <div className="space-y-3">
                    {selectedIntegration.dataPoints.map((dataPoint, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <span className="font-medium">{dataPoint}</span>
                          <p className="text-sm text-slate-600">Syncs every {selectedIntegration.syncFrequency.toLowerCase()}</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="metrics">
                <div className="space-y-6">
                  <div className="grid grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {selectedIntegration.metrics.totalRecords.toLocaleString()}
                        </div>
                        <div className="text-sm text-slate-600">Total Records</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {selectedIntegration.metrics.lastWeekSync.toLocaleString()}
                        </div>
                        <div className="text-sm text-slate-600">Last Week</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-red-600">
                          {selectedIntegration.metrics.errorRate}%
                        </div>
                        <div className="text-sm text-slate-600">Error Rate</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {selectedIntegration.metrics.averageResponseTime}ms
                        </div>
                        <div className="text-sm text-slate-600">Avg Response</div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="logs">
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600">Sync logs coming soon...</p>
                </div>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
