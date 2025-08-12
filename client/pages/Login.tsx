import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Crown,
  Users,
  Settings,
  Eye,
  EyeOff,
  LogIn,
  Sparkles,
  Shield,
  User,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle,
  Star,
  Trophy,
  Globe2,
  Zap,
  Brain,
  Target,
  Award,
  Clock,
  UserCheck,
  BarChart3,
  TrendingUp,
  Bot,
  Diamond,
  Network,
  Handshake,
  BookOpen
} from "lucide-react";
import ChirpLogo from "@/components/ChirpLogo";
import { demoUsers, getCurrentUser, type UserPersona } from "@/data/personas";

const loginPersonas = [
  {
    role: "club-manager",
    title: "Club Administrator",
    name: "Victoria Ashworth",
    email: "manager",
    password: "manager",
    description: "Complete club management with advanced analytics, member insights, and operational controls",
    features: [
      "Advanced Member Analytics",
      "AI-Powered Revenue Insights",
      "Staff & Resource Management",
      "Event Planning & Execution",
      "Applicant-to-Member Pipeline",
      "Real-time Performance Dashboards"
    ],
    icon: Users,
    color: "from-blue-600 to-purple-600",
    bgColor: "from-blue-50 to-purple-50",
    stats: ["500+ Members", "95% Satisfaction", "40% Revenue Growth"]
  },
  {
    role: "club-member",
    title: "Elite Member",
    name: "Alexander Pemberton III",
    email: "member",
    password: "member",
    description: "Premium member experience with personalized services, exclusive access, and concierge support",
    features: [
      "Personalized Event Recommendations",
      "Priority Dining Reservations",
      "Concierge Services",
      "Member Directory Access",
      "Exclusive Event Invitations",
      "Digital Member Card"
    ],
    icon: Crown,
    color: "from-amber-500 to-orange-500",
    bgColor: "from-amber-50 to-orange-50",
    stats: ["Platinum Elite", "15 Years Member", "4.9★ Experience"]
  },
  {
    role: "applicant",
    title: "Prospective Member",
    name: "Michael Johnson",
    email: "applicant",
    password: "applicant",
    description: "World-class applicant journey with AI-powered application assistance and club discovery",
    features: [
      "AI-Powered Application Builder",
      "Smart Club Recommendations",
      "Application Status Tracking",
      "Interview Preparation Support",
      "Membership Tier Guidance",
      "Premium Application Experience"
    ],
    icon: User,
    color: "from-emerald-500 to-teal-500",
    bgColor: "from-emerald-50 to-teal-50",
    stats: ["3 Applications", "Under Review", "75% Match Score"]
  },
  {
    role: "chirp-admin",
    title: "Platform Administrator",
    name: "Marcus Chen",
    email: "admin",
    password: "admin",
    description: "System-wide administration with platform monitoring, club onboarding, and enterprise support",
    features: [
      "Multi-Club Management",
      "Platform Health Monitoring",
      "API & Integration Management",
      "Enterprise Security Controls",
      "Usage Analytics & Billing",
      "Club Onboarding Support"
    ],
    icon: Settings,
    color: "from-slate-600 to-slate-800",
    bgColor: "from-slate-50 to-slate-100",
    stats: ["500+ Clubs", "99.9% Uptime", "Global Platform"]
  },
];

const platformBenefits = [
  {
    icon: Brain,
    title: "AI-Powered Intelligence",
    description: "Smart insights that predict member behavior and optimize experiences"
  },
  {
    icon: Target,
    title: "Precision Targeting",
    description: "Convert the right applicants into lifelong, engaged members"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level security protecting your club's most sensitive data"
  },
  {
    icon: Trophy,
    title: "Award-Winning Platform",
    description: "Recognized globally for innovation in hospitality technology"
  }
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [hoveredPersona, setHoveredPersona] = useState<number | null>(null);

  const handlePersonaSelect = async (index: number) => {
    const persona = loginPersonas[index];
    setSelectedPersona(index);
    setEmail(persona.email);
    setPassword(persona.password);
    setLoginError("");

    // Auto-login for seamless demo experience
    await handleDirectLogin(persona.email, persona.password);
  };

  const handleDirectLogin = async (email: string, password: string) => {
    setIsLoading(true);
    setLoginError("");

    // Simulate login delay for smooth UX
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const user = getCurrentUser(email, password);
    if (user) {
      // Store user in localStorage for demo purposes
      localStorage.setItem("chirp-user", JSON.stringify(user));

      // Redirect based on user role
      switch (user.role) {
        case "platform-admin":
          window.location.href = "/dashboard";
          break;
        case "club-admin":
          window.location.href = "/dashboard";
          break;
        case "club-member":
          window.location.href = "/preferences";
          break;
        case "chirp-admin":
          window.location.href = "/dashboard";
          break;
        case "applicant":
          window.location.href = "/applications";
          break;
        default:
          window.location.href = "/dashboard";
      }
    } else {
      setLoginError(
        "Invalid credentials. Please try one of the demo accounts."
      );
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError("");

    // Simulate login delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const user = getCurrentUser(email, password);
    if (user) {
      // Store user in localStorage for demo purposes
      localStorage.setItem("chirp-user", JSON.stringify(user));

      // Redirect based on user role
      switch (user.role) {
        case "platform-admin":
          window.location.href = "/dashboard";
          break;
        case "club-admin":
          window.location.href = "/dashboard";
          break;
        case "club-member":
          window.location.href = "/preferences";
          break;
        case "chirp-admin":
          window.location.href = "/dashboard";
          break;
        case "applicant":
          window.location.href = "/applications";
          break;
        default:
          window.location.href = "/dashboard";
      }
    } else {
      setLoginError(
        "Invalid credentials. Please try one of the demo accounts."
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/20 to-transparent rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-7xl">
          {/* Header */}
          <div className="text-center mb-16 animate-slide-up">
            <div className="flex items-center justify-center gap-4 mb-8">
              <ChirpLogo variant="full" className="h-16 w-auto filter brightness-0 invert drop-shadow-lg" />
              <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 text-lg shadow-lg animate-pulse-glow">
                <Crown className="w-5 h-5 mr-2" />
                Elite Club Management Platform
              </Badge>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Welcome to the Future of
              <span className="block text-transparent bg-gradient-to-r from-blue-400 via-emerald-400 to-purple-400 bg-clip-text animate-gradient">
                Club Management
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Experience our award-winning platform through interactive demos. Choose your role below to explore 
              the complete club management ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Persona Selection */}
            <div className="xl:col-span-3">
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                    <User className="w-8 h-8 text-emerald-400" />
                    Choose Your Experience
                  </h2>
                  <Badge className="bg-white/10 text-white px-4 py-2 border border-white/20">
                    Interactive Demo
                  </Badge>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {loginPersonas.map((persona, index) => {
                    const Icon = persona.icon;
                    const isSelected = selectedPersona === index;
                    const isHovered = hoveredPersona === index;

                    return (
                      <Card
                        key={index}
                        className={`cursor-pointer transition-all duration-500 border-2 glass relative overflow-hidden group ${
                          isSelected
                            ? "border-emerald-400 bg-emerald-500/10 shadow-2xl shadow-emerald-500/20 scale-105"
                            : "border-white/20 hover:border-emerald-300/50 hover:bg-white/5"
                        } ${isHovered ? "scale-102" : ""}`}
                        onClick={() => handlePersonaSelect(index)}
                        onMouseEnter={() => setHoveredPersona(index)}
                        onMouseLeave={() => setHoveredPersona(null)}
                      >
                        {/* Background gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${persona.bgColor} opacity-10 transition-opacity duration-300 ${isSelected || isHovered ? 'opacity-20' : ''}`}></div>
                        
                        {/* Shimmer effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                        <CardContent className="relative z-10 p-8">
                          <div className="text-center space-y-6">
                            {/* Icon */}
                            <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${persona.color} flex items-center justify-center mx-auto shadow-2xl transition-transform duration-300 ${isSelected || isHovered ? 'scale-110 rotate-3' : ''}`}>
                              <Icon className="w-10 h-10 text-white" />
                            </div>

                            {/* Title & Name */}
                            <div>
                              <h3 className="text-2xl font-bold text-white mb-2">
                                {persona.title}
                              </h3>
                              <p className="text-emerald-300 font-semibold text-lg">
                                {persona.name}
                              </p>
                              <p className="text-blue-200 text-sm mt-2 leading-relaxed">
                                {persona.description}
                              </p>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-1 gap-2">
                              {persona.stats.map((stat, idx) => (
                                <Badge key={idx} variant="outline" className="border-white/30 text-white bg-white/5 text-xs">
                                  {stat}
                                </Badge>
                              ))}
                            </div>

                            {/* Features */}
                            <div className="space-y-2 text-left">
                              {persona.features.slice(0, 4).map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-sm text-blue-100">
                                  <CheckCircle className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                                  {feature}
                                </div>
                              ))}
                              {persona.features.length > 4 && (
                                <p className="text-xs text-blue-300 italic">
                                  +{persona.features.length - 4} more features...
                                </p>
                              )}
                            </div>

                            {/* Login Button */}
                            {isSelected && (
                              <div className="space-y-3 animate-scale-in">
                                <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2">
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Selected - Click to Access Dashboard
                                </Badge>
                                <Button
                                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-2xl border-0 py-3 text-base font-semibold tracking-wide"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDirectLogin(persona.email, persona.password);
                                  }}
                                  disabled={isLoading}
                                >
                                  {isLoading ? (
                                    <>
                                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                                      Accessing Dashboard...
                                    </>
                                  ) : (
                                    <>
                                      <LogIn className="w-5 h-5 mr-3" />
                                      INSTANT ACCESS AS {persona.title.toUpperCase()}
                                      <ArrowRight className="w-5 h-5 ml-3" />
                                    </>
                                  )}
                                </Button>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                {/* Demo Information */}
                <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-6 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <Sparkles className="w-8 h-8 text-amber-400 flex-shrink-0 mt-1 animate-pulse" />
                    <div>
                      <h3 className="font-bold text-amber-300 text-lg mb-3">
                        🚀 Interactive Platform Demo
                      </h3>
                      <p className="text-amber-200 mb-4 leading-relaxed">
                        This is a fully functional demo with real-time features, live data flows, and working integrations. 
                        Each persona provides access to different areas of the platform with role-specific capabilities.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <p className="font-semibold text-amber-300 text-sm">Club Administrator</p>
                          <p className="text-amber-200 text-xs">Full management dashboard</p>
                          <p className="text-amber-400 text-xs font-mono">manager/manager</p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-semibold text-amber-300 text-sm">Elite Member</p>
                          <p className="text-amber-200 text-xs">Premium member portal</p>
                          <p className="text-amber-400 text-xs font-mono">member/member</p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-semibold text-amber-300 text-sm">Prospective Member</p>
                          <p className="text-amber-200 text-xs">World-class applicant experience</p>
                          <p className="text-amber-400 text-xs font-mono">applicant/applicant</p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-semibold text-amber-300 text-sm">Platform Admin</p>
                          <p className="text-amber-200 text-xs">System administration</p>
                          <p className="text-amber-400 text-xs font-mono">admin/admin</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Manual Login Form */}
            <div className="xl:col-span-1">
              <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md glass-dark">
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl font-bold text-white flex items-center justify-center gap-3">
                    <LogIn className="w-7 h-7 text-emerald-400" />
                    Manual Login
                  </CardTitle>
                  <p className="text-blue-200">Custom credentials access</p>
                </CardHeader>

                <CardContent className="space-y-6">
                  <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-blue-100 font-medium flex items-center gap-2">
                        <Mail className="w-4 h-4 text-emerald-400" />
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="h-12 border-2 border-white/20 rounded-xl bg-white/10 text-white placeholder:text-blue-200 focus:border-emerald-400 focus:ring-emerald-400"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="password" className="text-blue-100 font-medium flex items-center gap-2">
                        <Lock className="w-4 h-4 text-emerald-400" />
                        Password
                      </Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="h-12 border-2 border-white/20 rounded-xl bg-white/10 text-white placeholder:text-blue-200 focus:border-emerald-400 focus:ring-emerald-400 pr-12"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 text-blue-200 hover:text-white"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>

                    {loginError && (
                      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 backdrop-blur-sm">
                        <p className="text-sm text-red-300">{loginError}</p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl shadow-2xl border-0 transition-all duration-300 transform hover:scale-105"
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                          Signing In...
                        </>
                      ) : (
                        <>
                          <LogIn className="w-5 h-5 mr-3" />
                          ACCESS PLATFORM
                          <ArrowRight className="w-5 h-5 ml-3" />
                        </>
                      )}
                    </Button>
                  </form>

                  {/* Platform Benefits */}
                  <div className="pt-6 border-t border-white/20">
                    <h4 className="text-white font-semibold mb-4 text-center">Platform Benefits</h4>
                    <div className="space-y-3">
                      {platformBenefits.map((benefit, index) => {
                        const Icon = benefit.icon;
                        return (
                          <div key={index} className="flex items-start gap-3">
                            <Icon className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-white text-sm font-medium">{benefit.title}</p>
                              <p className="text-blue-200 text-xs">{benefit.description}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="text-center pt-4 border-t border-white/20">
                    <div className="flex items-center justify-center gap-2 text-sm text-blue-200">
                      <Shield className="w-4 h-4" />
                      Enterprise Security & SSO Ready
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-16 animate-fade-in-delayed">
            <p className="text-blue-200 text-lg mb-4">
              Transforming elite clubs worldwide with AI-powered management solutions
            </p>
            <div className="flex items-center justify-center gap-8 text-blue-300 text-sm">
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4" />
                500+ Elite Clubs
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4" />
                Award-Winning Platform
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Enterprise Security
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
