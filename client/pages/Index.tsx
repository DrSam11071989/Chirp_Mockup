import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Users,
  Heart,
  Star,
  Award,
  Zap,
  Shield,
  Crown,
  CheckCircle,
  Trophy,
  Eye,
  Activity,
  LogIn,
  UserPlus,
  Mail,
  Lock,
  User,
  Building2,
  Settings,
  Globe,
  ArrowDown,
  Facebook,
  Instagram,
  Sparkles,
  Diamond,
  Plane,
  Wine,
  Calendar,
  Phone,
  MapPin,
  X,
  TrendingUp,
  UserCheck,
  Target,
  MessageSquare,
  BarChart3,
  Bot,
  Lightbulb,
  Clock,
  Users2,
  Brain,
  ChevronRight,
  PlayCircle,
  Globe2,
  Smartphone,
  Search,
  Filter,
  FileText,
  Workflow,
  PieChart,
  Network,
  Handshake,
  BookOpen,
  Camera,
  Video,
  Mic,
  Calendar as CalendarIcon,
  MapPin as LocationIcon,
  DollarSign,
  BarChart,
  LineChart,
  Timer,
  Bell,
  Palette,
  Layers,
  Coffee,
  Music,
  Mountain,
  Car,
  Quote,
  ChevronLeft,
  ChevronUp
} from "lucide-react";
import ChirpLogo, { CHIRP_LOGO_URL } from "@/components/ChirpLogo";

type AuthMode = "login" | "register" | "admin";
type UserRole = "chirp-admin" | "club-admin" | "club-member" | "applicant";

interface LoginCredentials {
  email: string;
  password: string;
  role?: UserRole;
}

interface RegistrationData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  clubName?: string;
  adminCode?: string;
}

const premiumFeatures = [
  {
    icon: Brain,
    title: "AI-Powered Intelligence Suite",
    description: "Revolutionary AI algorithms that predict guest behavior, optimize operations, and provide actionable insights for unprecedented hospitality growth",
    stats: "95% Accuracy",
    color: "from-purple-600 to-indigo-600",
    bgColor: "from-purple-50 to-indigo-50"
  },
  {
    icon: UserCheck,
    title: "Smart Guest & Member Management",
    description: "Intelligent guest screening, member onboarding, and personalized service delivery with automated workflows and real-time insights",
    stats: "72% Conversion Rate",
    color: "from-emerald-600 to-teal-600",
    bgColor: "from-emerald-50 to-teal-50"
  },
  {
    icon: Crown,
    title: "Premium Hospitality Experience",
    description: "Luxury digital experiences that elevate your brand with personalized services, exclusive offerings, and seamless guest journeys",
    stats: "4.9★ Satisfaction",
    color: "from-amber-500 to-yellow-500",
    bgColor: "from-amber-50 to-yellow-50"
  },
  {
    icon: TrendingUp,
    title: "Revenue & Operations Optimization",
    description: "Data-driven insights that maximize revenue through intelligent pricing, demand forecasting, and operational efficiency optimization",
    stats: "+47% Revenue Growth",
    color: "from-blue-600 to-cyan-600",
    bgColor: "from-blue-50 to-cyan-50"
  },
  {
    icon: Building2,
    title: "Multi-Property Management",
    description: "Centralized management across multiple locations with unified reporting, cross-property insights, and scalable operations",
    stats: "500+ Properties",
    color: "from-rose-600 to-pink-600",
    bgColor: "from-rose-50 to-pink-50"
  },
  {
    icon: Coffee,
    title: "F&B Excellence Platform",
    description: "Complete food & beverage management with inventory tracking, menu optimization, staff scheduling, and guest preference analysis",
    stats: "35% Cost Reduction",
    color: "from-orange-600 to-red-600",
    bgColor: "from-orange-50 to-red-50"
  }
];

const eliteClubs = [
  { name: "Riverside Country Club", location: "Manhattan, NY", members: "2,500+", tier: "Platinum Elite", type: "Private Club" },
  { name: "Grand Palace Hotel", location: "Paris, France", members: "5,800+", tier: "Diamond Exclusive", type: "Luxury Hotel" },
  { name: "Metropolitan Tennis Club", location: "San Francisco, CA", members: "1,800+", tier: "Gold Premium", type: "Sports Club" },
  { name: "Oceanview Golf Resort", location: "Miami, FL", members: "3,200+", tier: "Diamond Exclusive", type: "Resort & Spa" },
  { name: "Royal Yacht Marina", location: "Monaco", members: "1,200+", tier: "Platinum Elite", type: "Yacht Club" },
  { name: "Alpine Wellness Retreat", location: "Aspen, CO", members: "900+", tier: "Diamond Exclusive", type: "Wellness Resort" },
  { name: "Pacific Heights Club", location: "Los Angeles, CA", members: "2,100+", tier: "Gold Premium", type: "Business Club" },
  { name: "Four Seasons Executive", location: "London, UK", members: "4,500+", tier: "Diamond Exclusive", type: "Hotel Chain" },
  { name: "Sunset Beach Resort", location: "Maldives", members: "800+", tier: "Platinum Elite", type: "Island Resort" }
];

const testimonials = [
  {
    quote: "Chirp has revolutionized our entire club ecosystem. From applicant screening to member engagement, every aspect has improved dramatically. Our revenue is up 65% and member satisfaction is at an all-time high.",
    author: "Victoria Sterling",
    role: "General Manager & President",
    club: "Riverside Country Club",
    location: "Manhattan, NY",
    rating: 5,
    avatar: "VS",
    metrics: ["65% Revenue Growth", "98% Member Satisfaction", "40% Operational Efficiency"]
  },
  {
    quote: "The AI-powered insights are game-changing. We now predict member needs before they're expressed and deliver truly personalized experiences. It's like having a crystal ball for our club operations.",
    author: "Marcus Wellington",
    role: "Executive Director",
    club: "Metropolitan Tennis Club",
    location: "San Francisco, CA",
    rating: 5,
    avatar: "MW",
    metrics: ["95% Retention Rate", "3x Engagement", "50% Cost Reduction"]
  },
  {
    quote: "From the moment prospects apply to their years of membership, Chirp creates seamless, premium experiences that perfectly match our club's luxury standards. It's simply extraordinary.",
    author: "Isabella Chen",
    role: "Club President & Board Chair",
    club: "Oceanview Golf Resort",
    location: "Miami, FL",
    rating: 5,
    avatar: "IC",
    metrics: ["99% Application Quality", "4.9★ Experience", "35% Member Engagement"]
  },
];

const worldClassStats = [
  { value: "500+", label: "Clubs & Hotels Worldwide", icon: Crown, color: "text-purple-600" },
  { value: "2.5M+", label: "Members & Guests", icon: Users, color: "text-blue-600" },
  { value: "99.9%", label: "System Reliability", icon: Shield, color: "text-emerald-600" },
  { value: "$2.8B", label: "Hospitality Value Managed", icon: DollarSign, color: "text-amber-600" },
  { value: "47%", label: "Avg Revenue Growth", icon: TrendingUp, color: "text-indigo-600" },
  { value: "95%", label: "AI Intelligence Accuracy", icon: Brain, color: "text-pink-600" }
];

const luxuryExperiences = [
  {
    icon: Wine,
    title: "Michelin-Star Dining",
    description: "World-renowned culinary experiences with exclusive wine collections and private chef services",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&crop=center"
  },
  {
    icon: Trophy,
    title: "Championship Golf",
    description: "Pristine golf courses designed by legendary architects with professional-grade facilities",
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=600&fit=crop&crop=center"
  },
  {
    icon: Calendar,
    title: "Exclusive Events",
    description: "Curated social gatherings, cultural galas, and networking opportunities with distinguished members",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop&crop=center"
  },
  {
    icon: Plane,
    title: "Concierge Services",
    description: "24/7 luxury lifestyle services including travel planning, entertainment, and personal assistance",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop&crop=center"
  }
];

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&h=400&fit=crop&crop=center",
    title: "Championship Golf Course",
    location: "Pebble Beach, California"
  },
  {
    url: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop&crop=center",
    title: "Elegant Clubhouse",
    location: "Augusta, Georgia"
  },
  {
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop&crop=center",
    title: "Fine Dining Experience",
    location: "Napa Valley, California"
  },
  {
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=400&fit=crop&crop=center",
    title: "Exclusive Events",
    location: "The Hamptons, New York"
  },
  {
    url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&crop=center",
    title: "Tennis Facilities",
    location: "Newport, Rhode Island"
  },
  {
    url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&crop=center",
    title: "Luxury Spa",
    location: "Scottsdale, Arizona"
  }
];

export default function Index(): JSX.Element {
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loginData, setLoginData] = useState<LoginCredentials>({ email: "", password: "" });
  const [registrationData, setRegistrationData] = useState<RegistrationData>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    clubName: "",
    adminCode: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [scrollY, setScrollY] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);

  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleScroll, handleMouseMove]);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Auto-rotate gallery
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGalleryIndex((prev) => (prev + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 8;
  };

  const handleLogin = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setErrors({});

    try {
      const defaultCredentials = [
        { email: "admin", password: "admin", role: "chirp-admin" as UserRole },
        { email: "manager", password: "manager", role: "club-admin" as UserRole },
        { email: "member", password: "member", role: "club-member" as UserRole },
        { email: "applicant", password: "applicant", role: "applicant" as UserRole },
        { email: "clubadmin", password: "clubadmin", role: "club-admin" as UserRole },
        { email: "admin@chirp.com", password: "admin", role: "chirp-admin" as UserRole },
        { email: "manager@riverside.club", password: "manager", role: "club-admin" as UserRole },
        { email: "member@riverside.club", password: "member", role: "club-member" as UserRole },
        { email: "applicant@example.com", password: "applicant", role: "applicant" as UserRole },
      ];

      const defaultCred = defaultCredentials.find(
        cred => cred.email === credentials.email && cred.password === credentials.password
      );

      if (defaultCred) {
        const userData = {
          id: `${defaultCred.role}-${Date.now()}`,
          role: defaultCred.role,
          name: defaultCred.role === "chirp-admin" ? "Platform Administrator"
                : defaultCred.role === "club-admin" ? "Club Administrator"
                : defaultCred.role === "applicant" ? "Michael Johnson"
                : "Club Member",
          email: defaultCred.role === "chirp-admin" ? "admin@chirp.com"
                : defaultCred.role === "club-admin" ? "admin@riverside.club"
                : defaultCred.role === "applicant" ? "applicant@example.com"
                : "member@riverside.club",
          avatar: defaultCred.role === "chirp-admin" ? "PA"
                 : defaultCred.role === "club-admin" ? "CA"
                 : defaultCred.role === "applicant" ? "MJ"
                 : "CM",
          title: defaultCred.role === "chirp-admin" ? "Platform Administrator"
                : defaultCred.role === "club-admin" ? "Club Administrator"
                : defaultCred.role === "applicant" ? "Prospective Member"
                : "Club Member",
          club: defaultCred.role === "chirp-admin" ? undefined
                : defaultCred.role === "applicant" ? "Pending Application"
                : "Riverside Country Club",
          tier: defaultCred.role === "club-member" ? "Platinum Elite" : undefined,
          applicationStatus: defaultCred.role === "applicant" ? "pending" : undefined,
          applicationDate: defaultCred.role === "applicant" ? "2024-01-15" : undefined,
          permissions: [],
          preferences: { theme: "light", notifications: true, language: "en" },
          profile: {
            phone: defaultCred.role === "applicant" ? "+1-555-0004" : "",
            address: defaultCred.role === "applicant" ? "456 Prospect Street, Beverly Hills, CA" : "",
            interests: defaultCred.role === "applicant" ? ["Golf", "Business Networking", "Fine Dining"] : []
          },
          dashboardData: { metrics: {}, recentActivity: [] },
        };

        localStorage.setItem("chirp-user", JSON.stringify(userData));

        const redirectPath = defaultCred.role === "chirp-admin" ? "/clubs"
                           : defaultCred.role === "club-admin" ? "/dashboard"
                           : defaultCred.role === "applicant" ? "/applications"
                           : "/preferences";
        
        window.location.href = redirectPath;
        return;
      }

      setErrors({ general: "Invalid credentials. Please try demo accounts: admin/admin, manager/manager, member/member" });
    } catch (error) {
      setErrors({ general: "Login failed. Please check your credentials." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (data: RegistrationData) => {
    setIsLoading(true);
    setErrors({});

    try {
      if (!data.fullName.trim()) {
        setErrors({ fullName: "Full name is required" });
        return;
      }

      if (!validateEmail(data.email)) {
        setErrors({ email: "Please enter a valid email address" });
        return;
      }

      if (!validatePassword(data.password)) {
        setErrors({ password: "Password must be at least 8 characters" });
        return;
      }

      if (data.password !== data.confirmPassword) {
        setErrors({ confirmPassword: "Passwords do not match" });
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create new applicant user
      const userData = {
        id: `applicant-${Date.now()}`,
        role: "applicant" as UserRole,
        name: data.fullName,
        email: data.email,
        avatar: data.fullName.split(" ").map(n => n[0]).join("").toUpperCase(),
        title: "Membership Applicant",
        club: data.clubName || "Pending Club Assignment",
        tier: "Applicant",
        applicationStatus: "pending",
        applicationDate: new Date().toISOString(),
        permissions: [],
        preferences: { theme: "light", notifications: true, language: "en" },
        profile: { phone: data.phone, address: "", interests: [] },
        dashboardData: { metrics: {}, recentActivity: [] },
      };

      localStorage.setItem("chirp-user", JSON.stringify(userData));

      // Redirect to member induction (chatbot)
      window.location.href = "/onboarding";

    } catch (error) {
      setErrors({ general: "Registration failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const AuthModal = () => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/95 backdrop-blur-md border-0 shadow-2xl">
        <CardHeader className="text-center pb-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <CardTitle className="text-2xl font-bold text-slate-900">
                {authMode === "login" ? "Welcome Back" : authMode === "register" ? "Apply for Membership" : "Administrator Access"}
              </CardTitle>
              <p className="text-slate-600 mt-2">
                {authMode === "login" ? "Access your exclusive dashboard" : authMode === "register" ? "Begin your premium journey" : "Platform administration portal"}
              </p>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowAuthModal(false)}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {authMode === "login" ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email or Username</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="Enter credentials (try: admin/admin)"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className={errors.password ? "border-red-500" : ""}
                />
                {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
              </div>

              {errors.general && <p className="text-sm text-red-600">{errors.general}</p>}

              <Button 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" 
                onClick={() => handleLogin(loginData)}
                disabled={isLoading}
              >
                {isLoading ? "Authenticating..." : "Access Dashboard"}
              </Button>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800 font-medium mb-3">Quick Access Demo Personas:</p>
                <div className="grid grid-cols-1 gap-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-white hover:bg-blue-50 border-blue-200"
                    onClick={() => handleLogin({ email: "admin", password: "admin" })}
                  >
                    <Crown className="w-4 h-4 mr-2 text-purple-600" />
                    Platform Administrator
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-white hover:bg-blue-50 border-blue-200"
                    onClick={() => handleLogin({ email: "manager", password: "manager" })}
                  >
                    <Users className="w-4 h-4 mr-2 text-blue-600" />
                    Club Manager
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-white hover:bg-blue-50 border-blue-200"
                    onClick={() => handleLogin({ email: "member", password: "member" })}
                  >
                    <Star className="w-4 h-4 mr-2 text-green-600" />
                    Club Member
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-white hover:bg-blue-50 border-blue-200"
                    onClick={() => handleLogin({ email: "applicant", password: "applicant" })}
                  >
                    <UserPlus className="w-4 h-4 mr-2 text-orange-600" />
                    Membership Applicant
                  </Button>
                </div>
              </div>

              <p className="text-center text-sm text-slate-600">
                Don't have an account?{" "}
                <button 
                  className="text-blue-600 hover:underline font-medium"
                  onClick={() => {setAuthMode("register"); setErrors({});}}
                >
                  Apply for membership
                </button>
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="Enter your complete name"
                  value={registrationData.fullName}
                  onChange={(e) => setRegistrationData({ ...registrationData, fullName: e.target.value })}
                  className={errors.fullName ? "border-red-500" : ""}
                />
                {errors.fullName && <p className="text-sm text-red-600">{errors.fullName}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="regEmail">Email Address</Label>
                <Input
                  id="regEmail"
                  type="email"
                  placeholder="your.email@example.com"
                  value={registrationData.email}
                  onChange={(e) => setRegistrationData({ ...registrationData, email: e.target.value })}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={registrationData.phone}
                  onChange={(e) => setRegistrationData({ ...registrationData, phone: e.target.value })}
                  className={errors.phone ? "border-red-500" : ""}
                />
                {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="regPassword">Password</Label>
                <Input
                  id="regPassword"
                  type="password"
                  placeholder="Create a secure password (min 8 characters)"
                  value={registrationData.password}
                  onChange={(e) => setRegistrationData({ ...registrationData, password: e.target.value })}
                  className={errors.password ? "border-red-500" : ""}
                />
                {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={registrationData.confirmPassword}
                  onChange={(e) => setRegistrationData({ ...registrationData, confirmPassword: e.target.value })}
                  className={errors.confirmPassword ? "border-red-500" : ""}
                />
                {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword}</p>}
              </div>

              {errors.general && <p className="text-sm text-red-600">{errors.general}</p>}

              <Button 
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700" 
                onClick={() => handleRegister(registrationData)}
                disabled={isLoading}
              >
                {isLoading ? "Processing Application..." : "Begin Membership Application"}
              </Button>

              <p className="text-center text-sm text-slate-600">
                Already a member?{" "}
                <button 
                  className="text-blue-600 hover:underline font-medium"
                  onClick={() => {setAuthMode("login"); setErrors({});}}
                >
                  Sign in here
                </button>
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section with Ultra Rich Design */}
      <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden">
        {/* Dynamic Background with Logo Pattern */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("${CHIRP_LOGO_URL}")`,
              backgroundSize: "400px 400px",
              backgroundRepeat: "repeat",
              transform: `translate(${Math.sin(scrollY * 0.001) * 20}px, ${Math.cos(scrollY * 0.001) * 20}px)`
            }}
          />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl animate-float animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" />
          
          {/* Floating Logo Elements */}
          <div className="absolute top-20 left-20 w-24 h-24 opacity-10 animate-float">
            <img src={CHIRP_LOGO_URL} alt="Chirp Logo" className="w-full h-full object-contain" />
          </div>
          <div className="absolute bottom-32 right-32 w-32 h-32 opacity-10 animate-float animation-delay-3000">
            <img src={CHIRP_LOGO_URL} alt="Chirp Logo" className="w-full h-full object-contain" />
          </div>
          <div className="absolute top-1/3 right-20 w-20 h-20 opacity-10 animate-float animation-delay-1000">
            <img src={CHIRP_LOGO_URL} alt="Chirp Logo" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="relative z-20 px-8 md:px-12 py-8">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-6">
              <div className="relative">
                <img
                  src={CHIRP_LOGO_URL}
                  alt="Chirp Logo"
                  className="h-24 w-auto drop-shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl -z-10" />
              </div>
              <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 text-lg shadow-2xl animate-pulse-glow">
                <Crown className="w-5 h-5 mr-2" />
                World's #1 Club & Hospitality Platform
              </Badge>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm px-6 py-3"
                onClick={() => {setAuthMode("login"); setShowAuthModal(true);}}
              >
                <LogIn className="w-4 h-4 mr-2" />
                Club Access
              </Button>
              <Button
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-2xl hover-lift px-8 py-3"
                onClick={() => {setAuthMode("register"); setShowAuthModal(true);}}
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Join Now
              </Button>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 px-8 md:px-12 py-16">
          <div className="max-w-7xl mx-auto text-center">
            <div className="space-y-12">
              <div className="space-y-8">
                <div className="inline-block mb-6">
                  <img
                    src={CHIRP_LOGO_URL}
                    alt="Chirp - Club & Hospitality Management"
                    className="h-48 w-auto mx-auto drop-shadow-2xl animate-float"
                  />
                </div>

                <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight leading-tight">
                  Chirp Club &
                  <span className="block bg-gradient-to-r from-blue-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent">
                    Hospitality Management
                  </span>
                </h1>

                <p className="text-2xl md:text-3xl text-blue-100 max-w-6xl mx-auto leading-relaxed font-light">
                  The world's most sophisticated platform for premium club operations,
                  hospitality excellence, member experiences, and AI-powered business intelligence.
                </p>

                <div className="flex flex-wrap justify-center gap-6 text-xl text-blue-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                    <span>500+ Elite Clubs & Hotels</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                    <span>2.5M+ Members & Guests</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                    <span>AI-Powered Intelligence</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                    <span>24/7 Global Support</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-16">
                <Button
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-20 py-8 text-2xl rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 group animate-pulse-glow"
                  onClick={() => {setAuthMode("register"); setShowAuthModal(true);}}
                >
                  <Sparkles className="w-8 h-8 mr-4 group-hover:animate-pulse" />
                  START YOUR TRANSFORMATION
                  <ArrowRight className="w-8 h-8 ml-4 group-hover:translate-x-2 transition-transform" />
                </Button>

                <Button
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-md px-16 py-8 text-2xl rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300"
                  onClick={() => {setAuthMode("login"); setShowAuthModal(true);}}
                >
                  <PlayCircle className="w-7 h-7 mr-3" />
                  Watch Platform Demo
                </Button>
              </div>

              {/* Ultra Rich Statistics */}
              <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mt-24 pt-16 border-t border-white/20">
                {worldClassStats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={index}
                      className="text-center group hover:scale-110 transition-transform duration-300"
                    >
                      <div className="flex items-center justify-center mb-6">
                        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-2xl">
                          <Icon className={`w-10 h-10 ${stat.color}`} />
                        </div>
                      </div>
                      <h3 className="text-4xl font-bold text-white mb-3">{stat.value}</h3>
                      <p className="text-blue-200 text-sm leading-relaxed">{stat.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
          <ArrowDown className="w-10 h-10" />
        </div>
      </div>

      {/* Premium Gallery Section */}
      <section className="py-32 px-8 md:px-12 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-slate-900 to-black" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-8 mb-20">
            <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-8 py-4 text-xl shadow-lg">
              <Camera className="w-6 h-6 mr-3" />
              Elite American Clubs
            </Badge>
            <h2 className="text-7xl font-bold text-white leading-tight">
              Where Excellence
              <span className="block text-transparent bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text">
                Lives & Breathes
              </span>
            </h2>
            <p className="text-3xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              Discover the finest club facilities across America
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-2xl hover-lift cursor-pointer"
                style={{
                  animationDelay: `${index * 200}ms`
                }}
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img 
                    src={image.url} 
                    alt={image.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold text-white mb-2">{image.title}</h3>
                    <div className="flex items-center gap-2 text-amber-400">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{image.location}</span>
                    </div>
                  </div>
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features Section */}
      <section className="py-32 px-8 md:px-12 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-8 mb-20">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 text-xl shadow-lg">
              <Bot className="w-6 h-6 mr-3" />
              Revolutionary AI Technology
            </Badge>
            <h2 className="text-7xl font-bold text-slate-900 leading-tight">
              Unprecedented
              <span className="block text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text">
                Club Innovation
              </span>
            </h2>
            <p className="text-3xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Features that redefine luxury hospitality and member experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {premiumFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 group overflow-hidden hover-lift relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgColor} opacity-60`} />
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-white/30 to-transparent rounded-full blur-2xl" />
                  
                  <CardContent className="p-12 relative z-10">
                    <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 shadow-2xl`}>
                      <Icon className="w-12 h-12 text-white" />
                    </div>
                    
                    <div className="mb-6">
                      <Badge className="bg-emerald-100 text-emerald-800 px-4 py-2 text-sm font-semibold">
                        {feature.stats}
                      </Badge>
                    </div>
                    
                    <h3 className="text-3xl font-bold text-slate-900 mb-6">{feature.title}</h3>
                    <p className="text-slate-600 mb-8 leading-relaxed text-lg">{feature.description}</p>
                    
                    <Button className="bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-900 hover:to-black text-white px-6 py-3">
                      Explore Feature
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Luxury Experiences Section */}
      <section className="py-32 px-8 md:px-12 bg-gradient-to-br from-slate-900 to-blue-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-8 mb-20">
            <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-8 py-4 text-xl shadow-lg">
              <Diamond className="w-6 h-6 mr-3" />
              Luxury Experiences
            </Badge>
            <h2 className="text-6xl font-bold text-white">
              Unparalleled Club Amenities
            </h2>
            <p className="text-2xl text-blue-100 max-w-4xl mx-auto">
              Experience the finest in luxury hospitality and exclusive services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {luxuryExperiences.map((experience, index) => {
              const Icon = experience.icon;
              return (
                <Card key={index} className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm hover:shadow-3xl transition-all duration-500 group overflow-hidden hover-lift">
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <img 
                      src={experience.image} 
                      alt={experience.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center backdrop-blur-sm">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{experience.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-lg">{experience.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Elite Clubs Showcase */}
      <section className="py-32 px-8 md:px-12 bg-gradient-to-br from-emerald-50 to-teal-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-8 mb-20">
            <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-4 text-xl shadow-lg">
              <Crown className="w-6 h-6 mr-3" />
              Trusted by Elite Clubs Worldwide
            </Badge>
            <h2 className="text-6xl font-bold text-slate-900">
              The World's Most Prestigious Clubs
            </h2>
            <p className="text-2xl text-slate-600 max-w-4xl mx-auto">
              Join an exclusive network of the world's finest clubs and hospitality venues
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eliteClubs.map((club, index) => (
              <Card key={index} className="border-0 shadow-2xl bg-white hover:shadow-3xl transition-all duration-500 group hover-lift">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <Badge className={`px-3 py-1 ${
                      club.tier === "Diamond Exclusive" ? "bg-purple-100 text-purple-800" :
                      club.tier === "Platinum Elite" ? "bg-slate-100 text-slate-800" :
                      "bg-amber-100 text-amber-800"
                    }`}>
                      {club.tier}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{club.name}</h3>
                  <div className="flex items-center gap-2 text-slate-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{club.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-600 mb-4">
                    <Building2 className="w-4 h-4" />
                    <span className="text-sm font-medium">{club.type}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-slate-700">{club.members} {club.type.includes('Hotel') ? 'Guests' : 'Members'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-8 md:px-12 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-8 mb-20">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 text-xl shadow-lg">
              <Heart className="w-6 h-6 mr-3" />
              Client Success Stories
            </Badge>
            <h2 className="text-6xl font-bold text-slate-900">
              Extraordinary Results, Proven Excellence
            </h2>
            <p className="text-2xl text-slate-600 max-w-4xl mx-auto">
              Discover how elite clubs worldwide are transforming their operations with Chirp
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className={`border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 group hover-lift ${
                  index === activeTestimonial ? 'ring-4 ring-blue-500/50 scale-105' : ''
                }`}
              >
                <CardContent className="p-10">
                  <div className="flex items-center gap-2 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-amber-500 fill-amber-500" />
                    ))}
                  </div>

                  <Quote className="w-8 h-8 text-blue-200 mb-4" />
                  <blockquote className="text-slate-700 mb-8 leading-relaxed italic text-lg">
                    {testimonial.quote}
                  </blockquote>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-xl text-slate-900">{testimonial.author}</p>
                        <p className="text-slate-600">{testimonial.role}</p>
                        <p className="text-blue-600 font-semibold">{testimonial.club}</p>
                        <p className="text-slate-500 text-sm">{testimonial.location}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {testimonial.metrics.map((metric, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                          <TrendingUp className="w-5 h-5 text-blue-600" />
                          <span className="text-slate-700 font-medium">{metric}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-8 md:px-12 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("${CHIRP_LOGO_URL}")`,
          backgroundSize: "400px 400px",
          backgroundRepeat: "repeat"
        }} />
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-gradient-to-tl from-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse animation-delay-2000" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="space-y-16">
            <div className="space-y-12">
              <div className="inline-block mb-8">
                <img 
                  src={CHIRP_LOGO_URL} 
                  alt="Chirp Logo" 
                  className="h-24 w-auto mx-auto drop-shadow-2xl animate-bounce-subtle"
                />
              </div>
              
              <h2 className="text-7xl font-bold text-white leading-tight">
                Ready to Transform
                <span className="block text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text">
                  Your Elite Club?
                </span>
              </h2>
              
              <p className="text-3xl text-blue-100 leading-relaxed max-w-4xl mx-auto">
                Join the revolution in elite club management. Experience AI-powered insights, 
                seamless member experiences, and unparalleled operational excellence.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
              <Button
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-20 py-8 text-3xl rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 group animate-pulse-glow"
                onClick={() => {setAuthMode("register"); setShowAuthModal(true);}}
              >
                <Diamond className="w-8 h-8 mr-4 group-hover:animate-pulse" />
                BEGIN ELITE JOURNEY
                <ArrowRight className="w-8 h-8 ml-4 group-hover:translate-x-2 transition-transform" />
              </Button>

              <Button
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-md px-16 py-8 text-2xl rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300"
                onClick={() => {setAuthMode("login"); setShowAuthModal(true);}}
              >
                <Eye className="w-7 h-7 mr-3" />
                Explore Platform
              </Button>
            </div>

            <div className="flex items-center justify-center gap-16 text-white/60 pt-16 border-t border-white/20">
              <div className="flex items-center gap-3 text-lg">
                <Shield className="w-8 h-8 text-emerald-400" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center gap-3 text-lg">
                <Award className="w-8 h-8 text-blue-400" />
                <span>Award Winning</span>
              </div>
              <div className="flex items-center gap-3 text-lg">
                <Globe2 className="w-8 h-8 text-purple-400" />
                <span>Global Platform</span>
              </div>
              <div className="flex items-center gap-3 text-lg">
                <Crown className="w-8 h-8 text-amber-400" />
                <span>Elite Standard</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-40 ${
          scrollY > 1000 ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
        }`}
      >
        <ChevronUp className="w-6 h-6" />
      </button>

      {/* Auth Modal */}
      {showAuthModal && <AuthModal />}
    </div>
  );
}
