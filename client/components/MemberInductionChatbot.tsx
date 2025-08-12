import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bot,
  User,
  Send,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Heart,
  Crown,
  Star,
  Diamond,
  Trophy,
  Users,
  MapPin,
  Briefcase,
  GraduationCap,
  Home,
  Car,
  Plane,
  Wine,
  Coffee,
  Music,
  Camera,
  Book,
  Dumbbell,
  Paintbrush,
  Computer,
  Building,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  Shield,
  Clock,
  Globe,
  Smartphone,
  UserCheck,
  Brain,
  Target,
  Zap,
  Mic,
  FileText,
  Image as ImageIcon,
  Upload,
  Download
} from "lucide-react";

interface ChatMessage {
  id: string;
  type: "bot" | "user" | "system";
  content: string;
  timestamp: Date;
  fieldType?: string;
  fieldValue?: any;
  options?: string[];
  isRequired?: boolean;
  validation?: (value: string) => boolean | string;
}

interface InductionField {
  id: string;
  label: string;
  type: "text" | "email" | "phone" | "select" | "multiselect" | "textarea" | "date" | "number" | "file" | "address";
  category: "personal" | "professional" | "preferences" | "financial" | "club" | "social" | "documents";
  isRequired: boolean;
  placeholder?: string;
  options?: string[];
  description?: string;
  icon: any;
  validation?: (value: string) => boolean | string;
  acceptedFormats?: string[];
  maxSize?: string;
}

const inductionFields: InductionField[] = [
  // Personal Information
  // Profile and Documents
  {
    id: "profilePicture",
    label: "Profile Picture",
    type: "file",
    category: "personal",
    isRequired: false,
    icon: ImageIcon,
    placeholder: "Upload your profile photo",
    acceptedFormats: [".jpg", ".jpeg", ".png", ".webp"],
    maxSize: "5MB",
    description: "Upload a professional profile photo (JPG, PNG, WEBP, max 5MB)"
  },
  {
    id: "resume",
    label: "Resume/CV",
    type: "file",
    category: "documents",
    isRequired: false,
    icon: FileText,
    placeholder: "Upload your resume or CV",
    acceptedFormats: [".pdf", ".doc", ".docx"],
    maxSize: "10MB",
    description: "Upload your resume or CV (PDF, DOC, DOCX, max 10MB). Our AI will extract relevant information automatically."
  },
  {
    id: "coverLetter",
    label: "Cover Letter",
    type: "file",
    category: "documents",
    isRequired: false,
    icon: FileText,
    placeholder: "Upload your cover letter",
    acceptedFormats: [".pdf", ".doc", ".docx"],
    maxSize: "5MB",
    description: "Optional cover letter explaining your interest in joining the club"
  },

  { id: "firstName", label: "First Name", type: "text", category: "personal", isRequired: true, icon: User, placeholder: "Enter your first name" },
  { id: "lastName", label: "Last Name", type: "text", category: "personal", isRequired: true, icon: User, placeholder: "Enter your last name" },
  { id: "email", label: "Email Address", type: "email", category: "personal", isRequired: true, icon: Mail, placeholder: "your.email@example.com" },
  { id: "phone", label: "Phone Number", type: "phone", category: "personal", isRequired: true, icon: Phone, placeholder: "+1 (555) 123-4567" },
  { id: "dateOfBirth", label: "Date of Birth", type: "date", category: "personal", isRequired: true, icon: Calendar },
  { id: "nationality", label: "Nationality", type: "text", category: "personal", isRequired: true, icon: Globe, placeholder: "Your nationality" },
  { id: "homeAddress", label: "Home Address", type: "address", category: "personal", isRequired: true, icon: Home, placeholder: "Your complete home address" },
  { id: "mailingAddress", label: "Mailing Address", type: "address", category: "personal", isRequired: false, icon: Mail, placeholder: "If different from home address" },
  
  // Professional Information
  { id: "occupation", label: "Occupation/Profession", type: "text", category: "professional", isRequired: true, icon: Briefcase, placeholder: "Your current job title" },
  { id: "employer", label: "Employer/Company", type: "text", category: "professional", isRequired: true, icon: Building, placeholder: "Your current employer" },
  { id: "workAddress", label: "Work Address", type: "address", category: "professional", isRequired: true, icon: Building, placeholder: "Your workplace address" },
  { id: "workPhone", label: "Work Phone", type: "phone", category: "professional", isRequired: false, icon: Phone, placeholder: "Your work phone number" },
  { id: "industry", label: "Industry", type: "select", category: "professional", isRequired: true, icon: Briefcase,
    options: ["Finance & Banking", "Technology", "Healthcare", "Legal", "Real Estate", "Consulting", "Manufacturing", "Entertainment", "Retail", "Energy", "Education", "Government", "Non-Profit", "Other"]
  },
  { id: "education", label: "Highest Education", type: "select", category: "professional", isRequired: true, icon: GraduationCap,
    options: ["High School", "Bachelor's Degree", "Master's Degree", "MBA", "PhD", "Professional Degree", "Other"]
  },
  { id: "linkedin", label: "LinkedIn Profile", type: "text", category: "professional", isRequired: false, icon: Computer, placeholder: "Your LinkedIn URL" },
  
  // Financial Information
  { id: "netWorth", label: "Estimated Net Worth", type: "select", category: "financial", isRequired: true, icon: DollarSign,
    options: ["$500K - $1M", "$1M - $5M", "$5M - $10M", "$10M - $25M", "$25M - $50M", "$50M+", "Prefer not to disclose"]
  },
  { id: "incomeRange", label: "Annual Income Range", type: "select", category: "financial", isRequired: true, icon: DollarSign,
    options: ["$100K - $250K", "$250K - $500K", "$500K - $1M", "$1M - $2M", "$2M - $5M", "$5M+", "Prefer not to disclose"]
  },
  { id: "financialInstitution", label: "Primary Financial Institution", type: "text", category: "financial", isRequired: false, icon: Building, placeholder: "Your primary bank" },
  
  // Club Preferences & Interests
  { id: "membershipTier", label: "Preferred Membership Tier", type: "select", category: "club", isRequired: true, icon: Crown,
    options: ["Platinum Elite", "Gold Preferred", "Silver Club", "Let me learn about the options"]
  },
  { id: "clubInterests", label: "Club Interests", type: "multiselect", category: "preferences", isRequired: true, icon: Star,
    options: ["Golf", "Tennis", "Dining", "Wine Tasting", "Fitness", "Swimming", "Spa Services", "Business Networking", "Social Events", "Cultural Events", "Family Activities", "Private Dining", "Concierge Services"]
  },
  { id: "diningPreferences", label: "Dining Preferences", type: "multiselect", category: "preferences", isRequired: false, icon: Wine,
    options: ["Fine Dining", "Casual Dining", "Private Dining", "Wine Pairing", "Vegetarian", "Vegan", "Gluten-Free", "Kosher", "Halal", "No Dietary Restrictions"]
  },
  { id: "personalInterests", label: "Personal Hobbies & Interests", type: "multiselect", category: "preferences", isRequired: false, icon: Heart,
    options: ["Art Collection", "Classical Music", "Jazz", "Theater", "Opera", "Literature", "Photography", "Travel", "Sailing", "Aviation", "Classic Cars", "Wine Collection", "Cigars", "Cooking", "Philanthropy", "Politics", "Technology", "Fashion", "Antiques"]
  },
  { id: "travelFrequency", label: "Travel Frequency", type: "select", category: "preferences", isRequired: false, icon: Plane,
    options: ["Weekly", "Monthly", "Quarterly", "Occasionally", "Rarely", "International Only", "Domestic Only"]
  },
  { id: "vehiclePreferences", label: "Vehicle Preferences", type: "multiselect", category: "preferences", isRequired: false, icon: Car,
    options: ["Luxury Sedan", "Sports Car", "SUV", "Electric Vehicle", "Classic Car", "Motorcycle", "Private Jet", "Yacht", "No Preference"]
  },
  
  // Social & Family Information
  { id: "maritalStatus", label: "Marital Status", type: "select", category: "social", isRequired: true, icon: Heart,
    options: ["Single", "Married", "Engaged", "Divorced", "Widowed", "Prefer not to disclose"]
  },
  { id: "spouseName", label: "Spouse/Partner Name", type: "text", category: "social", isRequired: false, icon: Heart, placeholder: "If applicable" },
  { id: "children", label: "Number of Children", type: "select", category: "social", isRequired: false, icon: Users,
    options: ["0", "1", "2", "3", "4", "5+", "Prefer not to disclose"]
  },
  { id: "emergencyContact", label: "Emergency Contact Name", type: "text", category: "social", isRequired: true, icon: Phone, placeholder: "Full name of emergency contact" },
  { id: "emergencyContactPhone", label: "Emergency Contact Phone", type: "phone", category: "social", isRequired: true, icon: Phone, placeholder: "Emergency contact phone number" },
  { id: "emergencyContactRelation", label: "Emergency Contact Relationship", type: "text", category: "social", isRequired: true, icon: Users, placeholder: "Relationship to you" },
  
  // Club-Specific Information
  { id: "referredBy", label: "Referred By (Member Name)", type: "text", category: "club", isRequired: false, icon: UserCheck, placeholder: "Name of referring member" },
  { id: "referrerMemberNumber", label: "Referrer Member Number", type: "text", category: "club", isRequired: false, icon: UserCheck, placeholder: "Member number of referrer" },
  { id: "previousClubMemberships", label: "Previous Club Memberships", type: "textarea", category: "club", isRequired: false, icon: Building, placeholder: "List any previous club memberships" },
  { id: "whyJoinClub", label: "Why do you want to join our club?", type: "textarea", category: "club", isRequired: true, icon: Target, placeholder: "Tell us about your motivations and what you hope to gain from membership" },
  { id: "clubExpectations", label: "What are your expectations from club membership?", type: "textarea", category: "club", isRequired: true, icon: Star, placeholder: "Describe what you expect from your club experience" },
  { id: "contributionToClub", label: "How would you contribute to the club community?", type: "textarea", category: "club", isRequired: true, icon: Heart, placeholder: "Share how you would add value to our community" },
  
  // Documents & Verification
  { id: "resume", label: "Resume/CV", type: "file", category: "documents", isRequired: true, icon: FileText, description: "Upload your resume - AI will extract relevant details to auto-fill remaining fields", acceptedFormats: [".pdf", ".doc", ".docx"], maxSize: "10MB" },
  { id: "profilePhoto", label: "Profile Photo", type: "file", category: "documents", isRequired: true, icon: Camera, description: "Professional headshot photo", acceptedFormats: [".jpg", ".jpeg", ".png"], maxSize: "5MB" },
  { id: "governmentId", label: "Government ID", type: "file", category: "documents", isRequired: true, icon: Shield, description: "Driver's license or passport", acceptedFormats: [".pdf", ".jpg", ".jpeg", ".png"], maxSize: "5MB" },
  { id: "proofOfAddress", label: "Proof of Address", type: "file", category: "documents", isRequired: true, icon: Home, description: "Utility bill or bank statement", acceptedFormats: [".pdf", ".jpg", ".jpeg", ".png"], maxSize: "5MB" },
  { id: "financialVerification", label: "Financial Verification", type: "file", category: "documents", isRequired: true, icon: DollarSign, description: "Bank statement or financial document", acceptedFormats: [".pdf", ".jpg", ".jpeg", ".png"], maxSize: "5MB" },
  { id: "recommendationLetters", label: "Recommendation Letters", type: "file", category: "documents", isRequired: false, icon: FileText, description: "Letters from current members or professionals", acceptedFormats: [".pdf", ".doc", ".docx"], maxSize: "10MB" },
  
  // Additional Information
  { id: "healthConditions", label: "Any health conditions we should be aware of?", type: "textarea", category: "personal", isRequired: false, icon: Heart, placeholder: "Optional: Any health considerations for club activities" },
  { id: "specialRequests", label: "Special Requests or Accommodations", type: "textarea", category: "club", isRequired: false, icon: Star, placeholder: "Any special needs or requests" },
  { id: "additionalComments", label: "Additional Comments", type: "textarea", category: "club", isRequired: false, icon: FileText, placeholder: "Anything else you'd like us to know" }
];

const categoryOrder = ["personal", "professional", "financial", "club", "preferences", "social", "documents"];
const categoryIcons = {
  personal: User,
  professional: Briefcase,
  financial: DollarSign,
  club: Crown,
  preferences: Heart,
  social: Users,
  documents: FileText
};

const categoryTitles = {
  personal: "Personal Information",
  professional: "Professional Background",
  financial: "Financial Information",
  club: "Club Membership",
  preferences: "Interests & Preferences",
  social: "Family & Social",
  documents: "Documentation"
};

export default function MemberInductionChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0);
  const [inductionData, setInductionData] = useState<Record<string, any>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<string>("personal");
  const [isComplete, setIsComplete] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File>>({});
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [extractedData, setExtractedData] = useState<Record<string, any>>({});
  const [skipToNextCategory, setSkipToNextCategory] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const progress = (Object.keys(inductionData).length / inductionFields.length) * 100;
  const currentField = inductionFields[currentFieldIndex];

  useEffect(() => {
    // Initial welcome message
    const welcomeMessage: ChatMessage = {
      id: "welcome",
      type: "bot",
      content: "Welcome to Chirp's Elite Member Induction Process! ���\n\nI'm your AI assistant, and I'll guide you through our comprehensive membership application. This process typically takes 15-20 minutes and covers everything from personal details to your club preferences.\n\nLet's begin with some basic information. What's your first name?",
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentFieldIndex]);

  const addMessage = (message: Omit<ChatMessage, "id" | "timestamp">) => {
    const newMessage: ChatMessage = {
      ...message,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const getNextQuestion = () => {
    if (currentFieldIndex >= inductionFields.length) {
      setIsComplete(true);
      addMessage({
        type: "bot",
        content: "🎊 Congratulations! You've completed the member induction process!\n\nYour application has been submitted and is now under review by our membership committee. Here's what happens next:\n\n✅ Application Review (2-3 business days)\n✅ Background Verification (3-5 business days)\n✅ Interview Scheduling (if approved)\n✅ Final Decision & Welcome Package\n\nYou'll receive email updates at each stage. Thank you for your interest in joining our exclusive club community!"
      });
      return;
    }

    const field = inductionFields[currentFieldIndex];

    // Check if we're entering a new category
    if (field.category !== currentCategory) {
      setCurrentCategory(field.category);
      const CategoryIcon = categoryIcons[field.category as keyof typeof categoryIcons];
      addMessage({
        type: "system",
        content: `📋 ${categoryTitles[field.category as keyof typeof categoryTitles]} Section`
      });
    }

    const FieldIcon = field.icon;
    let questionText = `${field.label}`;

    // Check if this field has auto-filled data from resume
    if (extractedData[field.id]) {
      questionText += `\n\n✨ I found this information in your resume: "${extractedData[field.id]}"\nPress Continue to use this value, or type a new one to override it.`;
      setCurrentInput(extractedData[field.id]);
    }

    if (field.description) {
      questionText += `\n\n💡 ${field.description}`;
    }

    if (field.acceptedFormats && field.type === "file") {
      questionText += `\n\n📁 Accepted formats: ${field.acceptedFormats.join(", ")}\n📏 Max size: ${field.maxSize}`;
    }

    if (field.isRequired) {
      questionText += "\n\n(Required field)";
    }

    addMessage({
      type: "bot",
      content: questionText,
      fieldType: field.type,
      options: field.options,
      isRequired: field.isRequired,
      validation: field.validation
    });
  };

  const handleFileUpload = async (file: File) => {
    if (!currentField) return;

    setIsProcessingFile(true);

    // Store the uploaded file
    setUploadedFiles(prev => ({ ...prev, [currentField.id]: file }));

    // Simulate AI resume parsing for resume uploads
    if (currentField.id === "resume") {
      addMessage({
        type: "bot",
        content: "🤖 Analyzing your resume with AI... I'll extract relevant information to auto-fill your application!"
      });

      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Mock extracted data from resume
      const mockExtractedData = {
        firstName: "John",
        lastName: "Smith",
        email: "john.smith@example.com",
        phone: "+1 (555) 123-4567",
        occupation: "Senior Investment Manager",
        employer: "Goldman Sachs",
        education: "MBA",
        industry: "Finance & Banking",
        workAddress: "200 West Street, New York, NY 10282",
        linkedin: "https://linkedin.com/in/johnsmith",
        incomeRange: "$500K - $1M",
        previousClubMemberships: "Metropolitan Club NYC (2018-2022)"
      };

      setExtractedData(mockExtractedData);
      setInductionData(prev => ({ ...prev, ...mockExtractedData }));

      addMessage({
        type: "bot",
        content: "✨ Amazing! I've extracted the following information from your resume:\n\n" +
                 `• Name: ${mockExtractedData.firstName} ${mockExtractedData.lastName}\n` +
                 `• Email: ${mockExtractedData.email}\n` +
                 `• Phone: ${mockExtractedData.phone}\n` +
                 `• Occupation: ${mockExtractedData.occupation}\n` +
                 `• Employer: ${mockExtractedData.employer}\n` +
                 `• Education: ${mockExtractedData.education}\n\n` +
                 "I'll auto-fill these fields for you. You can review and modify any information during the process. Let's continue!"
      });
    }

    setIsProcessingFile(false);

    // Add user message
    addMessage({
      type: "user",
      content: `📎 Uploaded: ${file.name} (${(file.size / 1024 / 1024).toFixed(1)}MB)`,
      fieldValue: file.name
    });

    // Store the file reference
    if (currentField) {
      setInductionData(prev => ({
        ...prev,
        [currentField.id]: file.name
      }));
    }

    // Move to next field
    setTimeout(() => {
      setCurrentFieldIndex(prev => prev + 1);
      getNextQuestion();
    }, 1000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInput.trim() && currentField?.type !== "file") return;

    setIsProcessing(true);

    // Check if this field was already auto-filled from resume
    let finalValue = currentInput;
    if (currentField && extractedData[currentField.id] && !currentInput.trim()) {
      finalValue = extractedData[currentField.id];
      addMessage({
        type: "user",
        content: `✅ ${finalValue} (auto-filled from resume)`,
        fieldValue: finalValue
      });
    } else {
      // Add user message
      addMessage({
        type: "user",
        content: currentInput || "File uploaded",
        fieldValue: currentInput
      });
    }

    // Store the data
    if (currentField) {
      setInductionData(prev => ({
        ...prev,
        [currentField.id]: finalValue
      }));
    }

    // Clear input
    setCurrentInput("");

    // Move to next field
    setTimeout(() => {
      setCurrentFieldIndex(prev => prev + 1);
      getNextQuestion();
      setIsProcessing(false);
    }, 1000);
  };

  const handleSkip = () => {
    if (currentField && !currentField.isRequired) {
      addMessage({
        type: "user",
        content: "⏭️ Skipped"
      });
      
      setTimeout(() => {
        setCurrentFieldIndex(prev => prev + 1);
        getNextQuestion();
      }, 500);
    }
  };

  const renderInputField = () => {
    if (isComplete || !currentField) return null;

    switch (currentField.type) {
      case "select":
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-2">
              {currentField.options?.map((option) => (
                <Button
                  key={option}
                  variant="outline"
                  className="justify-start text-left h-auto p-4 hover:bg-blue-50 hover:border-blue-300"
                  onClick={() => {
                    setCurrentInput(option);
                    setTimeout(() => {
                      handleSubmit({ preventDefault: () => {} } as React.FormEvent);
                    }, 100);
                  }}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
        );

      case "multiselect":
        const selectedOptions = currentInput.split(",").filter(Boolean);
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {currentField.options?.map((option) => {
                const isSelected = selectedOptions.includes(option);
                return (
                  <Button
                    key={option}
                    variant={isSelected ? "default" : "outline"}
                    className={`justify-start text-left h-auto p-3 ${
                      isSelected 
                        ? "bg-blue-600 text-white border-blue-600" 
                        : "hover:bg-blue-50 hover:border-blue-300"
                    }`}
                    onClick={() => {
                      const newSelected = isSelected
                        ? selectedOptions.filter(s => s !== option)
                        : [...selectedOptions, option];
                      setCurrentInput(newSelected.join(","));
                    }}
                  >
                    {isSelected && <CheckCircle className="w-4 h-4 mr-2" />}
                    {option}
                  </Button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleSubmit}
                disabled={!currentInput.trim()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Continue with {selectedOptions.length} selection{selectedOptions.length !== 1 ? 's' : ''}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              {!currentField.isRequired && (
                <Button variant="outline" onClick={handleSkip}>
                  Skip
                </Button>
              )}
            </div>
            {selectedOptions.length > 0 && (
              <div className="text-sm text-slate-600">
                Selected: {selectedOptions.join(", ")}
              </div>
            )}
          </div>
        );

      case "textarea":
        return (
          <div className="space-y-3">
            <Textarea
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              placeholder={currentField.placeholder}
              className="min-h-[120px] resize-none border-2 focus:border-blue-500"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.ctrlKey) {
                  handleSubmit(e);
                }
              }}
            />
            <div className="flex gap-2">
              <Button
                onClick={handleSubmit}
                disabled={!currentInput.trim() && currentField.isRequired}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Send className="w-4 h-4 mr-2" />
                Continue
              </Button>
              {!currentField.isRequired && (
                <Button variant="outline" onClick={handleSkip}>
                  Skip
                </Button>
              )}
            </div>
            <p className="text-xs text-slate-500">Press Ctrl+Enter to submit</p>
          </div>
        );

      case "file":
        const uploadedFile = currentField ? uploadedFiles[currentField.id] : null;
        return (
          <div className="space-y-4">
            <div
              className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
              onDrop={(e) => {
                e.preventDefault();
                const files = Array.from(e.dataTransfer.files);
                if (files.length > 0) {
                  handleFileUpload(files[0]);
                }
              }}
              onDragOver={(e) => e.preventDefault()}
            >
              {isProcessingFile ? (
                <div className="space-y-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="text-blue-600 font-medium">Processing file with AI...</p>
                  {currentField?.id === "resume" && (
                    <p className="text-sm text-slate-600">Extracting personal and professional information</p>
                  )}
                </div>
              ) : uploadedFile ? (
                <div className="space-y-3">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                  <p className="text-green-700 font-medium">✅ {uploadedFile.name}</p>
                  <p className="text-sm text-slate-600">{(uploadedFile.size / 1024 / 1024).toFixed(1)}MB</p>
                  <Button
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="mx-auto"
                  >
                    Choose Different File
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Upload className="w-12 h-12 text-slate-400 mx-auto" />
                  <p className="text-slate-600">Drop your file here or click to browse</p>
                  <Button variant="outline">
                    Choose File
                  </Button>
                  {currentField?.acceptedFormats && (
                    <p className="text-xs text-slate-500">
                      Supported: {currentField.acceptedFormats.join(", ")} (Max {currentField.maxSize})
                    </p>
                  )}
                  {currentField?.id === "resume" && (
                    <div className="bg-blue-50 p-3 rounded-lg mt-4">
                      <p className="text-sm text-blue-800">
                        🤖 <strong>AI-Powered:</strong> Upload your resume and I'll automatically extract information to speed up your application!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept={currentField?.acceptedFormats?.join(",")}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  // Validate file size
                  const maxSizeMB = currentField?.maxSize ? parseInt(currentField.maxSize) : 10;
                  if (file.size > maxSizeMB * 1024 * 1024) {
                    alert(`File size must be less than ${maxSizeMB}MB`);
                    return;
                  }
                  handleFileUpload(file);
                }
              }}
            />

            <div className="flex gap-2">
              <Button
                onClick={() => {
                  if (uploadedFile) {
                    handleFileUpload(uploadedFile);
                  } else {
                    fileInputRef.current?.click();
                  }
                }}
                disabled={!uploadedFile || isProcessingFile}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isProcessingFile ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Processing...
                  </>
                ) : uploadedFile ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Continue
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload File
                  </>
                )}
              </Button>
              {!currentField?.isRequired && (
                <Button variant="outline" onClick={handleSkip} disabled={isProcessingFile}>
                  Skip for Now
                </Button>
              )}
            </div>
          </div>
        );

      default:
        return (
          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              ref={inputRef}
              type={currentField.type}
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              placeholder={currentField.placeholder}
              className="border-2 focus:border-blue-500"
            />
            <div className="flex gap-2">
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Send className="w-4 h-4 mr-2" />
                Continue
              </Button>
              {!currentField.isRequired && (
                <Button type="button" variant="outline" onClick={handleSkip}>
                  Skip
                </Button>
              )}
            </div>
          </form>
        );
    }
  };

  const renderMessage = (message: ChatMessage) => {
    const isBot = message.type === "bot" || message.type === "system";
    
    if (message.type === "system") {
      return (
        <div key={message.id} className="flex justify-center my-6">
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 text-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            {message.content}
          </Badge>
        </div>
      );
    }

    return (
      <div
        key={message.id}
        className={`flex gap-4 mb-6 ${isBot ? "justify-start" : "justify-end"}`}
      >
        {isBot && (
          <Avatar className="w-10 h-10 border-2 border-blue-200">
            <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <Bot className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
        )}
        
        <div
          className={`max-w-[80%] rounded-2xl px-6 py-4 ${
            isBot
              ? "bg-white border border-slate-200 shadow-sm"
              : "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
          }`}
        >
          <div className="whitespace-pre-wrap text-sm leading-relaxed">
            {message.content}
          </div>
          <div className={`text-xs mt-2 ${isBot ? "text-slate-500" : "text-blue-100"}`}>
            {message.timestamp.toLocaleTimeString()}
          </div>
        </div>

        {!isBot && (
          <Avatar className="w-10 h-10 border-2 border-purple-200">
            <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white">
              <User className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 text-white">
        <div className="px-8 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">AI-Powered Member Induction</h1>
                  <p className="text-blue-200">Intelligent application assistance</p>
                </div>
              </div>
              <Badge className="bg-white/10 text-white px-4 py-2 border border-white/20">
                <Brain className="w-4 h-4 mr-2" />
                AI Assistant Active
              </Badge>
            </div>

            {/* Progress */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-blue-200">Application Progress</span>
                <span className="text-sm text-white font-medium">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2 bg-white/20" />
              <div className="flex justify-between text-xs text-blue-300 mt-2">
                <span>Started</span>
                <span>{Object.keys(inductionData).length} of {inductionFields.length} fields completed</span>
                <span>Complete</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-2xl min-h-[600px] flex flex-col">
            <CardHeader className="border-b border-slate-200">
              <CardTitle className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-blue-600" />
                Elite Membership Application
                {currentField && (
                  <Badge variant="outline" className="ml-auto">
                    {categoryTitles[currentField.category as keyof typeof categoryTitles]}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 p-0">
              {/* Messages */}
              <div className="h-[500px] overflow-y-auto p-6 space-y-4">
                {messages.map(renderMessage)}
                {isProcessing && (
                  <div className="flex gap-4 justify-start">
                    <Avatar className="w-10 h-10 border-2 border-blue-200">
                      <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                        <Bot className="w-5 h-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                        <span className="text-sm text-slate-600">Processing your response...</span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              {!isComplete && (
                <div className="border-t border-slate-200 p-6 bg-slate-50">
                  {renderInputField()}

                  {/* CV Upload Option */}
                  <div className="mt-4 pt-4 border-t border-slate-300">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-slate-600">Quick option:</span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            addMessage({
                              type: "user",
                              content: `📎 Uploaded CV: ${file.name}`
                            });
                            addMessage({
                              type: "bot",
                              content: "Great! I've received your CV. I'll continue with the regular questions, but I can reference your CV information as we proceed."
                            });
                          }
                        }}
                        className="hidden"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-blue-600 border-blue-300 hover:bg-blue-50"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload CV
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Completion Actions */}
              {isComplete && (
                <div className="border-t border-slate-200 p-6 bg-gradient-to-r from-emerald-50 to-teal-50">
                  <div className="flex items-center justify-center gap-4">
                    <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-3">
                      <Download className="w-4 h-4 mr-2" />
                      Download Application Summary
                    </Button>
                    <Button variant="outline" className="px-8 py-3">
                      <Mail className="w-4 h-4 mr-2" />
                      Email Copy to Myself
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Summary Panel */}
          {Object.keys(inductionData).length > 0 && (
            <Card className="mt-6 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Application Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(inductionData).map(([key, value]) => {
                    const field = inductionFields.find(f => f.id === key);
                    if (!field) return null;
                    
                    const Icon = field.icon;
                    return (
                      <div key={key} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                        <Icon className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-slate-600 uppercase tracking-wide">
                            {field.label}
                          </p>
                          <p className="text-sm text-slate-900 truncate" title={value}>
                            {value.length > 50 ? `${value.substring(0, 50)}...` : value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
