import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Bot,
  User,
  Send,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Upload,
  FileText,
  Download,
  Save,
  Crown,
  Star,
  Diamond,
  Trophy,
  Users,
  Building,
  Heart,
  Shield,
  Paperclip,
  X,
  Plus,
  Eye,
  EyeOff,
} from "lucide-react";
import { 
  enhancedInductionFields, 
  EnhancedInductionField,
  enhancedCategoryOrder,
  enhancedCategoryIcons,
  enhancedCategoryTitles
} from "./EnhancedMemberInductionFields";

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
  attachments?: File[];
}

export default function FixedMemberInductionChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0);
  const [inductionData, setInductionData] = useState<Record<string, any>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<string>("membership");
  const [isComplete, setIsComplete] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File>>({});
  const [currentAttachments, setCurrentAttachments] = useState<File[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [showFileAttachment, setShowFileAttachment] = useState(false);
  const [multiSelectValues, setMultiSelectValues] = useState<string[]>([]);
  const [waitingForInput, setWaitingForInput] = useState(false);
  const [showFormPanel, setShowFormPanel] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    initializeChat();
  }, []);

  const initializeChat = () => {
    const welcomeMessage: ChatMessage = {
      id: `welcome-${Date.now()}`,
      type: "bot",
      content: "🎉 Welcome to Windstar Club Member Induction! I'm your AI assistant and I'll help you complete your comprehensive membership application.\n\n💡 **Pro Tips:**\n- You can paste multiple details at once and I'll extract what I need\n- Attach documents anytime using the 📎 button\n- I'll intelligently extract information from uploaded files\n- Just type naturally - I understand conversational input!\n- Watch your application form fill out automatically below!\n\nLet's get started!",
      timestamp: new Date(),
    };

    setMessages([welcomeMessage]);
    setTimeout(() => {
      askNextQuestion();
    }, 2000);
  };

  const getCurrentField = (): EnhancedInductionField | null => {
    if (currentFieldIndex >= enhancedInductionFields.length) return null;
    return enhancedInductionFields[currentFieldIndex];
  };

  const shouldShowField = (field: EnhancedInductionField): boolean => {
    if (!field.dependsOn) return true;
    
    const dependentValue = inductionData[field.dependsOn];
    if (!dependentValue) return false;
    
    if (Array.isArray(field.dependsOnValue)) {
      return field.dependsOnValue.includes(dependentValue);
    }
    
    return dependentValue === field.dependsOnValue;
  };

  const getNextVisibleField = (startIndex: number): { field: EnhancedInductionField; index: number } | null => {
    for (let i = startIndex; i < enhancedInductionFields.length; i++) {
      const field = enhancedInductionFields[i];
      if (shouldShowField(field)) {
        return { field, index: i };
      }
    }
    return null;
  };

  const askNextQuestion = () => {
    // Find the current field to ask
    const field = getCurrentField();

    if (!field) {
      completeInduction();
      return;
    }

    // Check if this field should be shown based on dependencies
    if (!shouldShowField(field)) {
      // Skip this field and move to next
      setCurrentFieldIndex(currentFieldIndex + 1);
      setTimeout(() => askNextQuestion(), 100);
      return;
    }

    // Reset states for new question
    setMultiSelectValues([]);
    setCurrentInput("");
    setCurrentAttachments([]);
    setWaitingForInput(true);

    // Check if we're entering a new category
    if (field.category !== currentCategory) {
      setCurrentCategory(field.category);
      const categoryMessage: ChatMessage = {
        id: `category-${field.category}-${Date.now()}`,
        type: "system",
        content: `📋 Now moving to: ${enhancedCategoryTitles[field.category]}`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, categoryMessage]);
    }

    const fieldMessage: ChatMessage = {
      id: `field-${field.id}-${Date.now()}-${Math.random()}`,
      type: "bot",
      content: field.description
        ? `${field.label}\n\n${field.description}${field.isRequired ? " *" : ""}\n\n💬 ${getFieldInstructions(field)}`
        : `${field.label}${field.isRequired ? " *" : ""}\n\n💬 ${getFieldInstructions(field)}`,
      timestamp: new Date(),
      fieldType: field.type,
      options: field.options,
      isRequired: field.isRequired,
      validation: field.validation,
    };

    setMessages(prev => [...prev, fieldMessage]);
  };

  const getFieldInstructions = (field: EnhancedInductionField): string => {
    switch (field.type) {
      case "multiselect":
        return "Select all that apply, or type your selections separated by commas.";
      case "radio":
      case "select":
        return "Choose one option, or type your selection.";
      case "file":
        return "Upload a file or attach using the 📎 button.";
      case "checkbox":
        return "Type 'yes' to agree or click the checkbox.";
      default:
        return "Type your answer or attach relevant documents.";
    }
  };

  const extractInformationFromInput = (input: string, field: EnhancedInductionField) => {
    // Simple AI-like extraction for demo purposes
    const lowerInput = input.toLowerCase();
    
    // For multiselect fields, try to extract multiple values
    if (field.type === "multiselect" && field.options) {
      const foundOptions = field.options.filter(option => 
        lowerInput.includes(option.toLowerCase())
      );
      if (foundOptions.length > 0) {
        return foundOptions.join(", ");
      }
    }
    
    // For select/radio fields, try to match an option
    if ((field.type === "select" || field.type === "radio") && field.options) {
      const foundOption = field.options.find(option => 
        lowerInput.includes(option.toLowerCase())
      );
      if (foundOption) {
        return foundOption;
      }
    }
    
    return input;
  };

  const handleSubmit = (e?: React.FormEvent, directValue?: string) => {
    e?.preventDefault();
    
    const field = getCurrentField();
    if (!field) return;

    let value = directValue || currentInput.trim();
    
    // Don't proceed if required field is empty and no files
    if (field.isRequired && !value && currentAttachments.length === 0 && !uploadedFiles[field.id]) {
      return;
    }

    // Extract information intelligently
    if (value) {
      value = extractInformationFromInput(value, field);
    }

    // Handle multiselect values
    if (field.type === "multiselect" && multiSelectValues.length > 0) {
      value = multiSelectValues.join(", ");
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}-${Math.random()}`,
      type: "user",
      content: currentAttachments.length > 0 
        ? `${value || "📎 Files attached"} (${currentAttachments.length} file${currentAttachments.length > 1 ? 's' : ''})` 
        : value || "📎 File uploaded",
      timestamp: new Date(),
      fieldValue: value,
      attachments: [...currentAttachments],
    };

    setMessages(prev => [...prev, userMessage]);

    // Save the data
    if (currentAttachments.length > 0) {
      // Store files
      currentAttachments.forEach((file, index) => {
        setUploadedFiles(prev => ({ ...prev, [`${field.id}_${index}`]: file }));
        localStorage.setItem(`file-${field.id}_${index}`, file.name);
      });
      setInductionData(prev => ({ ...prev, [field.id]: currentAttachments }));
    } else if (uploadedFiles[field.id]) {
      setInductionData(prev => ({ ...prev, [field.id]: uploadedFiles[field.id] }));
    } else {
      setInductionData(prev => ({ ...prev, [field.id]: value }));
    }

    // Clear current states
    setCurrentInput("");
    setCurrentAttachments([]);
    setMultiSelectValues([]);
    setWaitingForInput(false);

    // Move to next field index
    setCurrentFieldIndex(currentFieldIndex + 1);

    // AI acknowledgment
    setTimeout(() => {
      const acknowledgment: ChatMessage = {
        id: `ack-${Date.now()}-${Math.random()}`,
        type: "bot",
        content: getRandomAcknowledgment(),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, acknowledgment]);

      setTimeout(() => {
        askNextQuestion();
      }, 800);
    }, 500);
  };

  const getRandomAcknowledgment = () => {
    const acknowledgments = [
      "✨ Perfect! Got it.",
      "👍 Excellent, thank you!",
      "✨ Great! Moving on...",
      "📝 Noted! Next question...",
      "🎯 Perfect! Let's continue...",
      "✅ Wonderful! Next up...",
      "👌 Excellent response!",
      "📋 Recorded! Moving forward...",
      "🚀 Awesome! Next question...",
      "💫 Perfect! Continuing...",
    ];
    return acknowledgments[Math.floor(Math.random() * acknowledgments.length)];
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);
    const validFiles: File[] = [];

    files.forEach(file => {
      // Basic validation
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        alert(`File ${file.name} is too large. Maximum size is 10MB.`);
        return;
      }
      validFiles.push(file);
    });

    setCurrentAttachments(prev => [...prev, ...validFiles]);
    
    // Simulate AI extraction from uploaded files
    if (validFiles.length > 0) {
      simulateFileDataExtraction(validFiles);
    }
  };

  const simulateFileDataExtraction = (files: File[]) => {
    // Simulate AI extraction with demo data generation
    setTimeout(() => {
      const extractionMessage: ChatMessage = {
        id: `extraction-${Date.now()}`,
        type: "bot",
        content: `🤖 I've analyzed your ${files.length} file${files.length > 1 ? 's' : ''} and extracted comprehensive information. Automatically populating all fields with extracted data...`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, extractionMessage]);

      // Generate comprehensive demo data for all fields
      setTimeout(() => {
        const demoData = generateDemoDataFromFile(files[0]);
        setInductionData(demoData);

        // Auto-complete the application
        setTimeout(() => {
          const completionMessage: ChatMessage = {
            id: `auto-completion-${Date.now()}`,
            type: "bot",
            content: `🎉 Application completed automatically using AI extraction!\n\n✅ **All fields populated:**\n- Personal Information\n- Employment Details\n- References\n- Activities & Preferences\n- Legal Agreements\n\nApplication submitted for review. You can view the complete form in the preview panel.`,
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, completionMessage]);
          setIsComplete(true);
          setWaitingForInput(false);
          setShowSummary(true);
        }, 2000);
      }, 1500);
    }, 1000);
  };

  const generateDemoDataFromFile = (file: File): Record<string, any> => {
    // Generate comprehensive demo data based on file type
    const demoData: Record<string, any> = {
      membershipType: "Full Golf",
      maritalStatus: "Married",
      prefix: "Mr.",
      firstName: "Alexander",
      middleName: "James",
      lastName: "Pemberton",
      birthDate: "1985-03-15",
      birthCity: "Beverly Hills",
      birthState: "California",
      mobilePhone: "+1 (555) 123-4567",
      homePhone: "+1 (555) 987-6543",
      email: "alexander.pemberton@example.com",
      mainResidenceStreet: "123 Elite Avenue",
      mainResidenceApt: "Penthouse",
      mainResidenceCity: "Beverly Hills",
      mainResidenceState: "California",
      mainResidenceZip: "90210",
      educationLevel: "Master's degree",
      billingMethod: "Email",
      hasSecondaryResidence: "Yes",
      secondaryResidenceAddress: "456 Mountain View Drive, Aspen, Colorado 81611",
      hasUnmarriedDependents: "Yes",
      dependentsDetails: "Two children: Emma (16) and Michael (18), both full-time students",
      occupationCurrent: "Investment Executive",
      yearsEmployed: "15",
      businessName: "Pemberton Investment Group",
      businessCity: "Los Angeles",
      businessState: "California",
      currentClubName: "Beverly Hills Country Club",
      currentClubPhone: "+1 (310) 555-0123",
      currentClubAddress: "321 Club Drive",
      currentClubCity: "Beverly Hills",
      currentClubState: "California",
      letterOfGoodStanding: file,
      sponsorName: "Victoria Sterling",
      sponsorYearsKnown: "8",
      sponsorEmail: "victoria.sterling@windstar.com",
      sponsorPhone: "+1 (555) 234-5678",
      reference1Name: "Dr. Richard Thompson",
      reference1YearsKnown: "12",
      reference1Phone: "+1 (555) 345-6789",
      reference1Email: "r.thompson@medical.com",
      reference2Name: "Catherine Williams",
      reference2YearsKnown: "10",
      reference2Phone: "+1 (555) 456-7890",
      reference2Email: "c.williams@law.com",
      bankInstitutionName: "First National Bank of Beverly Hills",
      bankContactName: "James Morrison",
      bankCity: "Beverly Hills",
      bankState: "California",
      felonyConviction: "No",
      clubIssues: "No",
      golfApplicant: "true",
      golfSpouse: "true",
      golfGroupsApplicant: "true",
      golfGroupsSpouse: "true",
      tennisApplicant: "true",
      tennisSpouse: "true",
      wineClubApplicant: "true",
      wineClubSpouse: "true",
      wellnessCenterApplicant: "true",
      wellnessCenterSpouse: "true",
      cyclingClubApplicant: "false",
      cyclingClubSpouse: "false",
      fitnessClassesApplicant: "true",
      fitnessClassesSpouse: "true",
      mahjongApplicant: "false",
      mahjongSpouse: "true",
      fishingClubApplicant: "true",
      fishingClubSpouse: "false",
      bridgeApplicant: "false",
      bridgeSpouse: "true",
      audubonClubApplicant: "true",
      audubonClubSpouse: "true",
      bookClubApplicant: "false",
      bookClubSpouse: "true",
      otherActivities: "Art collecting, sailing, wine tasting, and hosting charity events. Passionate about environmental conservation and supporting local arts community.",
      membershipConsent: "true",
      informationReleaseConsent: "true",
      bylawsAcknowledgment: "true",
      mediaPermission: "true",
      salesTaxAcknowledgment: "true",
      spouseSignatureRequired: "true"
    };

    return demoData;
  };

  const handleMultiSelectChange = (option: string, checked: boolean) => {
    if (checked) {
      setMultiSelectValues(prev => [...prev, option]);
    } else {
      setMultiSelectValues(prev => prev.filter(v => v !== option));
    }
  };

  const renderInput = () => {
    const field = getCurrentField();
    if (!field || !waitingForInput) return null;

    const commonAttachmentSection = (
      <div className="flex items-center gap-2 mt-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2"
        >
          <Paperclip className="w-4 h-4" />
          Attach File
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileUpload}
          className="hidden"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
        />
        {currentAttachments.length > 0 && (
          <Badge variant="outline" className="text-green-600">
            {currentAttachments.length} file{currentAttachments.length > 1 ? 's' : ''} attached
          </Badge>
        )}
      </div>
    );

    switch (field.type) {
      case "select":
      case "radio":
        return (
          <div className="space-y-3">
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start hover:bg-blue-50 hover:border-blue-300"
                  onClick={() => handleSubmit(undefined, option)}
                >
                  {option}
                </Button>
              ))}
            </div>
            <div className="border-t pt-3">
              <p className="text-sm text-slate-600 mb-2">Or type your answer:</p>
              <form onSubmit={handleSubmit} className="space-y-2">
                <Input
                  ref={inputRef}
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  placeholder="Type your answer..."
                  className="w-full"
                />
                {commonAttachmentSection}
                <Button
                  type="submit"
                  disabled={field.isRequired && !currentInput.trim() && currentAttachments.length === 0}
                  className="w-full"
                >
                  Continue
                </Button>
              </form>
            </div>
          </div>
        );

      case "multiselect":
        return (
          <div className="space-y-3">
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Checkbox
                    id={`option-${index}`}
                    checked={multiSelectValues.includes(option)}
                    onCheckedChange={(checked) => handleMultiSelectChange(option, checked as boolean)}
                  />
                  <label htmlFor={`option-${index}`} className="text-sm font-medium cursor-pointer">
                    {option}
                  </label>
                </div>
              ))}
            </div>
            <div className="border-t pt-3">
              <p className="text-sm text-slate-600 mb-2">Or type multiple selections (comma-separated):</p>
              <form onSubmit={handleSubmit} className="space-y-2">
                <Input
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  placeholder="e.g., Golf, Tennis, Dining"
                  className="w-full"
                />
                {commonAttachmentSection}
                <Button
                  type="submit"
                  disabled={field.isRequired && multiSelectValues.length === 0 && !currentInput.trim() && currentAttachments.length === 0}
                  className="w-full"
                >
                  Continue with {multiSelectValues.length > 0 ? multiSelectValues.length : 'typed'} selection{multiSelectValues.length !== 1 ? 's' : ''}
                </Button>
              </form>
            </div>
          </div>
        );

      case "checkbox":
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="consent-checkbox"
                checked={currentInput === "true"}
                onCheckedChange={(checked) => setCurrentInput(checked ? "true" : "false")}
              />
              <label htmlFor="consent-checkbox" className="text-sm cursor-pointer">
                {field.description || "I agree"}
              </label>
            </div>
            {commonAttachmentSection}
            <Button
              onClick={() => handleSubmit()}
              disabled={currentInput !== "true"}
              className="w-full"
            >
              Continue
            </Button>
          </div>
        );

      case "file":
        return (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
              <Upload className="w-8 h-8 mx-auto mb-2 text-slate-400" />
              <p className="text-sm text-slate-600 mb-2">
                {field.description || "Click to upload file"}
              </p>
              {field.acceptedFormats && (
                <p className="text-xs text-slate-500 mb-2">
                  Accepted: {field.acceptedFormats.join(", ")}
                </p>
              )}
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                Choose File
              </Button>
            </div>
            {currentAttachments.length > 0 && (
              <div className="space-y-2">
                {currentAttachments.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium text-green-800">{file.name}</span>
                    </div>
                    <Button
                      onClick={() => setCurrentAttachments(prev => prev.filter((_, i) => i !== index))}
                      variant="ghost"
                      size="sm"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  onClick={() => handleSubmit()}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  Continue with {currentAttachments.length} file{currentAttachments.length > 1 ? 's' : ''}
                </Button>
              </div>
            )}
            {!field.isRequired && (
              <Button
                variant="outline"
                onClick={() => handleSubmit(undefined, "skipped")}
                className="w-full"
              >
                Skip This Step
              </Button>
            )}
          </div>
        );

      case "textarea":
        return (
          <div className="space-y-2">
            <Textarea
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              placeholder={field.placeholder || "Type your detailed answer..."}
              rows={4}
              className="resize-none"
            />
            {commonAttachmentSection}
            <Button
              onClick={() => handleSubmit()}
              disabled={field.isRequired && !currentInput.trim() && currentAttachments.length === 0}
              className="w-full"
            >
              Continue
            </Button>
          </div>
        );

      case "date":
        return (
          <div className="space-y-2">
            <Input
              type="date"
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              className="w-full"
            />
            {commonAttachmentSection}
            <Button
              onClick={() => handleSubmit()}
              disabled={field.isRequired && !currentInput.trim()}
              className="w-full"
            >
              Continue
            </Button>
          </div>
        );

      case "number":
        return (
          <div className="space-y-2">
            <Input
              type="number"
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              placeholder={field.placeholder}
              className="w-full"
            />
            {commonAttachmentSection}
            <Button
              onClick={() => handleSubmit()}
              disabled={field.isRequired && !currentInput.trim()}
              className="w-full"
            >
              Continue
            </Button>
          </div>
        );

      default:
        return (
          <div className="space-y-2">
            <form onSubmit={handleSubmit}>
              <Input
                ref={inputRef}
                type={field.type}
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                placeholder={field.placeholder || "Type your answer..."}
                className="w-full"
                required={field.isRequired}
              />
            </form>
            {commonAttachmentSection}
            <Button
              onClick={() => handleSubmit()}
              disabled={field.isRequired && !currentInput.trim() && currentAttachments.length === 0}
              className="w-full"
            >
              Continue
            </Button>
          </div>
        );
    }
  };

  const completeInduction = () => {
    setIsComplete(true);
    setWaitingForInput(false);
    
    // Save all data to localStorage
    const applicationId = `app_${Date.now()}`;
    localStorage.setItem(`application-form-${applicationId}`, JSON.stringify(inductionData));
    
    const completionMessage: ChatMessage = {
      id: `completion-${Date.now()}`,
      type: "bot",
      content: "🎉 Congratulations! You have successfully completed your membership application.\n\n✅ **What happens next:**\n- Your information has been submitted for review\n- Our membership committee will review your application\n- You'll hear from us within 3-5 business days\n- We may contact your references during the review process\n\nThank you for your interest in joining Windstar Club! We're excited about the possibility of welcoming you to our community.",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, completionMessage]);
    setShowSummary(true);
  };

  const exportData = () => {
    const dataBlob = new Blob([JSON.stringify(inductionData, null, 2)], { 
      type: "application/json" 
    });
    const url = URL.createObjectURL(dataBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "member-application-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const calculateProgress = () => {
    const totalFields = enhancedInductionFields.filter(field => shouldShowField(field)).length;
    const completedFields = Object.keys(inductionData).length;
    return Math.round((completedFields / totalFields) * 100);
  };

  const renderFormPanel = () => {
    if (Object.keys(inductionData).length === 0) return null;

    const filledFields = enhancedInductionFields.filter(field => inductionData[field.id]);
    const fieldsByCategory = enhancedCategoryOrder.reduce((acc, category) => {
      const categoryFields = filledFields.filter(field => field.category === category);
      if (categoryFields.length > 0) {
        acc[category] = categoryFields;
      }
      return acc;
    }, {} as Record<string, EnhancedInductionField[]>);

    return (
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Application Form</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFormPanel(!showFormPanel)}
          >
            {showFormPanel ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </Button>
        </div>
        
        {showFormPanel && (
          <div className="p-4 max-h-[400px] overflow-y-auto space-y-6">
            {Object.entries(fieldsByCategory).map(([category, fields]) => {
              const CategoryIcon = enhancedCategoryIcons[category];
              return (
                <div key={category}>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                    <CategoryIcon className="w-4 h-4" />
                    {enhancedCategoryTitles[category]}
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {fields.map((field, index) => (
                      <div
                        key={field.id}
                        className="p-3 bg-slate-50 rounded-lg transform transition-all duration-500 animate-in slide-in-from-left-5"
                        style={{
                          animationDelay: `${index * 100}ms`,
                          animationFillMode: 'both'
                        }}
                      >
                        <p className="text-xs font-medium text-slate-600 mb-1">
                          {field.label}
                        </p>
                        <p className="text-sm text-slate-900 animate-in fade-in-50 duration-300">
                          {Array.isArray(inductionData[field.id])
                            ? inductionData[field.id].map((item: any) =>
                                item instanceof File ? item.name : item
                              ).join(", ")
                            : inductionData[field.id] instanceof File
                            ? inductionData[field.id].name
                            : inductionData[field.id]?.toString() || "N/A"
                          }
                        </p>
                        <div className="mt-2 h-1 bg-green-200 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 rounded-full animate-in slide-in-from-left-full duration-700" style={{ animationDelay: `${index * 150 + 200}ms` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Windstar Club - AI Member Induction
                </h1>
                <p className="text-sm text-slate-600">
                  Intelligent Application Assistant with File Support
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">
                  Progress: {calculateProgress()}%
                </p>
                <Progress value={calculateProgress()} className="w-32" />
              </div>
              {isComplete && (
                <Button onClick={exportData} variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-xl">
            <CardContent className="p-0">
              {/* Messages */}
              <div className="h-96 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.type === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.type !== "user" && (
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                          {message.type === "system" ? "ℹ️" : <Bot className="w-4 h-4" />}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.type === "user"
                          ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                          : message.type === "system"
                          ? "bg-amber-100 text-amber-800 border border-amber-200"
                          : "bg-white border border-slate-200"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      {message.attachments && message.attachments.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {message.attachments.map((file, index) => (
                            <div key={index} className="flex items-center gap-2 text-xs opacity-75">
                              <Paperclip className="w-3 h-3" />
                              <span>{file.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <p className={`text-xs mt-1 opacity-75`}>
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    
                    {message.type === "user" && (
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                          <User className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              {!isComplete && (
                <div className="border-t border-slate-200 p-6 bg-slate-50">
                  {renderInput()}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Dynamic Form Panel */}
        <div className="lg:col-span-1">
          {renderFormPanel()}
        </div>
      </div>

      {/* Summary Dialog */}
      <Dialog open={showSummary} onOpenChange={setShowSummary}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              Application Summary
            </DialogTitle>
            <DialogDescription>
              Review your submitted information
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {enhancedCategoryOrder.map((category) => {
              const categoryFields = enhancedInductionFields.filter(
                (field) => field.category === category && inductionData[field.id]
              );
              
              if (categoryFields.length === 0) return null;
              
              const CategoryIcon = enhancedCategoryIcons[category];
              
              return (
                <div key={category}>
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 mb-3">
                    <CategoryIcon className="w-5 h-5" />
                    {enhancedCategoryTitles[category]}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {categoryFields.map((field) => (
                      <div key={field.id} className="p-3 bg-slate-50 rounded-lg">
                        <p className="text-sm font-medium text-slate-700">
                          {field.label}
                        </p>
                        <p className="text-sm text-slate-900 mt-1">
                          {Array.isArray(inductionData[field.id]) 
                            ? inductionData[field.id].map((item: any) => 
                                item instanceof File ? item.name : item
                              ).join(", ")
                            : inductionData[field.id] instanceof File
                            ? inductionData[field.id].name
                            : inductionData[field.id]?.toString() || "N/A"
                          }
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            
            <div className="flex gap-3 pt-4">
              <Button onClick={exportData} variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button onClick={() => setShowSummary(false)} className="flex-1">
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
