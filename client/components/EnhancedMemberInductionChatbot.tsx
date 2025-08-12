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
}

export default function EnhancedMemberInductionChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0);
  const [inductionData, setInductionData] = useState<Record<string, any>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<string>("membership");
  const [isComplete, setIsComplete] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File>>({});
  const [showSummary, setShowSummary] = useState(false);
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
      content: "🎉 Welcome to Windstar Club Member Induction! I'm your AI assistant and I'll help you complete your comprehensive membership application. This process will collect all the information we need to set up your membership profile. Let's get started!",
      timestamp: new Date(),
    };

    setMessages([welcomeMessage]);
    setTimeout(() => {
      askNextQuestion();
    }, 1500);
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

  const getNextVisibleField = (startIndex: number): EnhancedInductionField | null => {
    for (let i = startIndex; i < enhancedInductionFields.length; i++) {
      const field = enhancedInductionFields[i];
      if (shouldShowField(field)) {
        setCurrentFieldIndex(i);
        return field;
      }
    }
    return null;
  };

  const askNextQuestion = () => {
    const field = getNextVisibleField(currentFieldIndex);
    
    if (!field) {
      completeInduction();
      return;
    }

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
      id: `field-${field.id}-${Date.now()}`,
      type: "bot",
      content: field.description
        ? `${field.label}\n\n${field.description}${field.isRequired ? " *" : ""}`
        : `${field.label}${field.isRequired ? " *" : ""}`,
      timestamp: new Date(),
      fieldType: field.type,
      options: field.options,
      isRequired: field.isRequired,
      validation: field.validation,
    };

    setMessages(prev => [...prev, fieldMessage]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInput.trim() && !uploadedFiles[getCurrentField()?.id || ""]) return;

    const field = getCurrentField();
    if (!field) return;

    let value = currentInput.trim();
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}-${Math.random()}`,
      type: "user",
      content: field.type === "file" ? "📎 File uploaded" : value,
      timestamp: new Date(),
      fieldValue: field.type === "file" ? uploadedFiles[field.id] : value,
    };

    setMessages(prev => [...prev, userMessage]);

    // Save the data
    if (field.type === "file") {
      const file = uploadedFiles[field.id];
      if (file) {
        setInductionData(prev => ({ ...prev, [field.id]: file }));
        // Store file reference for later processing
        localStorage.setItem(`file-${field.id}`, file.name);
      }
    } else {
      setInductionData(prev => ({ ...prev, [field.id]: value }));
    }

    setCurrentInput("");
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
      "✅ Perfect! Got it.",
      "👍 Excellent, thank you!",
      "✨ Great! Moving on...",
      "📝 Noted! Next question...",
      "🎯 Perfect! Let's continue...",
      "✅ Wonderful! Next up...",
      "👌 Excellent response!",
      "📋 Recorded! Moving forward...",
    ];
    return acknowledgments[Math.floor(Math.random() * acknowledgments.length)];
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const field = getCurrentField();
    if (!field || !e.target.files) return;

    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (field.acceptedFormats && !field.acceptedFormats.some(format => 
      file.name.toLowerCase().endsWith(format.toLowerCase())
    )) {
      alert(`Please upload a file in one of these formats: ${field.acceptedFormats.join(", ")}`);
      return;
    }

    // Validate file size
    if (field.maxSize) {
      const maxSizeBytes = parseFloat(field.maxSize) * 1024 * 1024; // Convert MB to bytes
      if (file.size > maxSizeBytes) {
        alert(`File size must be less than ${field.maxSize}`);
        return;
      }
    }

    setUploadedFiles(prev => ({ ...prev, [field.id]: file }));
  };

  const renderInput = () => {
    const field = getCurrentField();
    if (!field) return null;

    switch (field.type) {
      case "select":
      case "radio":
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                className="w-full justify-start hover:bg-blue-50 hover:border-blue-300"
                onClick={() => {
                  setCurrentInput(option);
                  setTimeout(() => handleSubmit({ preventDefault: () => {} } as any), 100);
                }}
              >
                {option}
              </Button>
            ))}
          </div>
        );

      case "multiselect":
        const selectedValues = currentInput.split(",").filter(v => v.trim());
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Checkbox
                  id={`option-${index}`}
                  checked={selectedValues.includes(option)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setCurrentInput(prev => prev ? `${prev}, ${option}` : option);
                    } else {
                      const filtered = selectedValues.filter(v => v !== option);
                      setCurrentInput(filtered.join(", "));
                    }
                  }}
                />
                <label htmlFor={`option-${index}`} className="text-sm font-medium">
                  {option}
                </label>
              </div>
            ))}
            <Button
              onClick={(e) => handleSubmit(e)}
              disabled={!currentInput.trim()}
              className="w-full mt-4"
            >
              Continue
            </Button>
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
              <label htmlFor="consent-checkbox" className="text-sm">
                {field.description || "I agree"}
              </label>
            </div>
            <Button
              onClick={(e) => handleSubmit(e)}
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
                  Accepted formats: {field.acceptedFormats.join(", ")}
                </p>
              )}
              {field.maxSize && (
                <p className="text-xs text-slate-500 mb-4">
                  Max size: {field.maxSize}
                </p>
              )}
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileUpload}
                accept={field.acceptedFormats?.join(",")}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                Choose File
              </Button>
            </div>
            {uploadedFiles[field.id] && (
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-800">
                    {uploadedFiles[field.id].name}
                  </span>
                </div>
                <Button
                  onClick={(e) => handleSubmit(e)}
                  size="sm"
                  className="bg-green-600 hover:bg-green-700"
                >
                  Continue
                </Button>
              </div>
            )}
            {!field.isRequired && (
              <Button
                variant="outline"
                onClick={(e) => {
                  setCurrentInput("skipped");
                  handleSubmit(e);
                }}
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
              placeholder={field.placeholder}
              rows={4}
              className="resize-none"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.ctrlKey) {
                  handleSubmit(e);
                }
              }}
            />
            <Button
              onClick={(e) => handleSubmit(e)}
              disabled={field.isRequired && !currentInput.trim()}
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
            <Button
              onClick={(e) => handleSubmit(e)}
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
            <Button
              onClick={(e) => handleSubmit(e)}
              disabled={field.isRequired && !currentInput.trim()}
              className="w-full"
            >
              Continue
            </Button>
          </div>
        );

      default:
        return (
          <form onSubmit={handleSubmit} className="space-y-2">
            <Input
              ref={inputRef}
              type={field.type}
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              placeholder={field.placeholder}
              className="w-full"
              required={field.isRequired}
            />
            <Button
              type="submit"
              disabled={field.isRequired && !currentInput.trim()}
              className="w-full"
            >
              Continue
            </Button>
          </form>
        );
    }
  };

  const completeInduction = () => {
    setIsComplete(true);
    
    // Save all data to localStorage
    const applicationId = `app_${Date.now()}`;
    localStorage.setItem(`application-form-${applicationId}`, JSON.stringify(inductionData));
    
    const completionMessage: ChatMessage = {
      id: `completion-${Date.now()}`,
      type: "bot",
      content: "🎉 Congratulations! You have successfully completed your membership application. Your information has been submitted for review. Our membership committee will review your application and you'll hear from us within 3-5 business days. Thank you for your interest in joining Windstar Club!",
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
    const totalFields = enhancedInductionFields.length;
    const completedFields = Object.keys(inductionData).length;
    return Math.round((completedFields / totalFields) * 100);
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
                  Windstar Club - Member Induction
                </h1>
                <p className="text-sm text-slate-600">
                  AI-Powered Application Assistant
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

      {/* Chat Interface */}
      <div className="max-w-4xl mx-auto p-6">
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
                          {field.type === "file" 
                            ? inductionData[field.id]?.name || "File uploaded"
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
