import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Template } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import AppLayout from "@/components/layout/app-layout";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Loader2, Save, ArrowLeft, Mail, MessageSquare, Linkedin } from "lucide-react";

export default function TemplateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<Partial<Template>>({
    name: "",
    content: "",
    channel: "email",
  });
  
  const [previewMode, setPreviewMode] = useState<"edit" | "preview">("edit");
  
  // Fetch template
  const {
    data: template,
    isLoading,
    error,
  } = useQuery<Template>({
    queryKey: [`/api/templates/${id}`],
  });
  
  // Update template mutation
  const updateMutation = useMutation({
    mutationFn: async (updatedTemplate: Partial<Template>) => {
      return await apiRequest("PUT", `/api/templates/${id}`, updatedTemplate);
    },
    onSuccess: () => {
      toast({
        title: "Template updated",
        description: "Your template has been updated successfully.",
      });
      queryClient.invalidateQueries({ queryKey: [`/api/templates/${id}`] });
      queryClient.invalidateQueries({ queryKey: ["/api/templates"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update template",
        variant: "destructive",
      });
    },
  });
  
  // Update form data when template is loaded
  useEffect(() => {
    if (template) {
      setFormData({
        name: template.name,
        content: template.content,
        channel: template.channel,
      });
    }
  }, [template]);
  
  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  // Handle select changes
  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(formData);
  };
  
  // Get channel icon
  const getChannelIcon = () => {
    switch (formData.channel) {
      case "email":
        return <Mail className="h-5 w-5 mr-2" />;
      case "whatsapp":
        return <MessageSquare className="h-5 w-5 mr-2" />;
      case "linkedin":
        return <Linkedin className="h-5 w-5 mr-2" />;
      default:
        return <Mail className="h-5 w-5 mr-2" />;
    }
  };
  
  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-[calc(100vh-200px)]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }
  
  if (error || !template) {
    return (
      <AppLayout>
        <div className="p-6">
          <div className="flex items-center mb-6">
            <Button
              variant="ghost"
              onClick={() => setLocation("/templates")}
              className="mr-2"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Templates
            </Button>
          </div>
          <Card>
            <CardContent className="flex flex-col items-center justify-center p-10">
              <h2 className="text-xl font-semibold mb-2">
                Template not found
              </h2>
              <p className="text-muted-foreground mb-4">
                The template you're looking for doesn't exist or you don't have
                permission to view it.
              </p>
              <Button onClick={() => setLocation("/templates")}>
                Return to Templates
              </Button>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    );
  }
  
  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Button
              variant="ghost"
              onClick={() => setLocation("/templates")}
              className="mr-2"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-3xl font-bold">Template Details</h1>
          </div>
          <Button
            type="submit"
            form="template-form"
            className="btn-gradient"
            disabled={updateMutation.isPending}
          >
            {updateMutation.isPending ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save Template
          </Button>
        </div>
        
        <form id="template-form" onSubmit={handleSubmit}>
          <Tabs defaultValue="edit" value={previewMode} onValueChange={(v) => setPreviewMode(v as "edit" | "preview")}>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Badge variant="outline" className="px-3 py-1 mr-4 flex items-center">
                  {getChannelIcon()}
                  {formData.channel ? 
                    formData.channel.charAt(0).toUpperCase() + formData.channel.slice(1) : 
                    'Email'}
                </Badge>
                <TabsList>
                  <TabsTrigger value="edit">Edit</TabsTrigger>
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                </TabsList>
              </div>
              <div className="flex items-center">
                <Label htmlFor="channel" className="mr-2">
                  Channel:
                </Label>
                <Select
                  name="channel"
                  value={formData.channel}
                  onValueChange={(value) => handleSelectChange("channel", value)}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select channel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-2 text-blue-500" />
                        Email
                      </div>
                    </SelectItem>
                    <SelectItem value="linkedin">
                      <div className="flex items-center">
                        <Linkedin className="h-4 w-4 mr-2 text-blue-700" />
                        LinkedIn
                      </div>
                    </SelectItem>
                    <SelectItem value="whatsapp">
                      <div className="flex items-center">
                        <MessageSquare className="h-4 w-4 mr-2 text-green-500" />
                        WhatsApp
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <Card className="mt-4">
              <TabsContent value="edit" className="m-0">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Template Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter template name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="content">Message Content</Label>
                      <Textarea
                        id="content"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Write your message template here..."
                        className="min-h-[300px]"
                        required
                      />
                      <p className="text-xs text-muted-foreground mt-2">
                        Use variables like {"{name}"}, {"{company}"}, etc. to personalize your message.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </TabsContent>
              
              <TabsContent value="preview" className="m-0">
                <CardContent className="p-6">
                  <div className="border rounded-lg p-6 bg-muted/20">
                    <h2 className="text-xl font-bold mb-4">{formData.name}</h2>
                    <div className="whitespace-pre-wrap">{formData.content}</div>
                  </div>
                </CardContent>
              </TabsContent>
            </Card>
          </Tabs>
          
          <div className="mt-6 flex justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => setLocation("/templates")}
              className="mr-2"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="btn-gradient"
              disabled={updateMutation.isPending}
            >
              {updateMutation.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Save Template
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}