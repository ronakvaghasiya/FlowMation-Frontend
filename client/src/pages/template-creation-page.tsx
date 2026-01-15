import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

import AppLayout from "@/components/layout/app-layout";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";

// Icons
import {
  ArrowLeft,
  MailIcon,
  LinkedinIcon,
  MessageCircleIcon,
  Zap,
  Save,
  Loader2,
  Sparkles,
  Wand2,
  PlayCircle,
  Variable,
  List,
  Copy,
  PlusCircle,
  Trash2,
} from "lucide-react";

// Form schema
const templateSchema = z.object({
  name: z.string().min(1, "Template name is required"),
  channel: z.string().min(1, "Channel is required"), // This matches the database field
  content: z.string().min(1, "Content is required"),
  tags: z.array(z.string()).optional(),
  isDefault: z.boolean().default(false),
  // Frontend-only fields
  service: z.enum(["email", "linkedin", "whatsapp"]),
  subject: z.string().optional(),
  variables: z.array(z.string()).optional(),
  isAiGenerated: z.boolean().default(false),
  aiPrompt: z.string().optional(),
});

type TemplateFormValues = z.infer<typeof templateSchema>;

const variableOptions = [
  { label: "First Name", value: "{{firstName}}" },
  { label: "Last Name", value: "{{lastName}}" },
  { label: "Company Name", value: "{{company}}" },
  { label: "Job Title", value: "{{jobTitle}}" },
  { label: "Custom Field 1", value: "{{customField1}}" },
  { label: "Custom Field 2", value: "{{customField2}}" },
];

export default function TemplateCreationPage() {
  const [activeTab, setActiveTab] = useState("editor");
  const [useAi, setUseAi] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // Initialize form
  const form = useForm<TemplateFormValues>({
    resolver: zodResolver(templateSchema),
    defaultValues: {
      name: "",
      channel: "email", // This matches database field
      content: "",
      tags: [],
      isDefault: false,
      // Frontend-specific fields
      service: "email",
      subject: "",
      variables: [],
      isAiGenerated: false,
      aiPrompt: "",
    },
  });

  // Mutation for creating a template
  const createTemplateMutation = useMutation({
    mutationFn: async (data: any) => {
      console.log('Sending template data to server:', data);
      const res = await apiRequest("POST", "/api/templates", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/templates"] });
      toast({
        title: "Template created",
        description: "Your template has been created successfully.",
      });
      setLocation("/templates");
    },
    onError: (error: Error) => {
      toast({
        title: "Error creating template",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // AI generation mutation (this would be hooked up to OpenAI in a real implementation)
  const generateAiContentMutation = useMutation({
    mutationFn: async (prompt: string) => {
      // Simulated AI response for demonstration
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // In a real implementation, this would call the OpenAI API
      return {
        subject: "AI Generated Subject Line",
        content: `Dear {{firstName}},\n\nI hope this message finds you well. I came across your profile and was impressed by your work at {{company}}. As a {{jobTitle}}, you might be interested in our solution that helps professionals like you improve productivity.\n\nWould you be open to a quick call next week to discuss how our platform might help your team?\n\nBest regards,\nYour Name`
      };
    },
    onSuccess: (data) => {
      form.setValue("subject", data.subject);
      form.setValue("content", data.content);
      form.setValue("isAiGenerated", true);
      setActiveTab("editor");
      
      toast({
        title: "AI content generated",
        description: "Your content has been generated. You can now edit it.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error generating content",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Insert variable at cursor position
  const insertVariable = (variable: string) => {
    const textarea = document.getElementById("content") as HTMLTextAreaElement;
    if (!textarea) return;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const before = text.substring(0, start);
    const after = text.substring(end, text.length);
    
    const newContent = before + variable + after;
    form.setValue("content", newContent);
    
    // Update variables array
    const currentVars = form.getValues().variables || [];
    if (!currentVars.includes(variable)) {
      form.setValue("variables", [...currentVars, variable]);
    }
  };

  // Handle AI generation
  const handleAiGeneration = () => {
    const prompt = form.getValues().aiPrompt;
    if (!prompt) {
      toast({
        title: "Error",
        description: "Please enter a prompt for AI generation",
        variant: "destructive",
      });
      return;
    }
    
    generateAiContentMutation.mutate(prompt);
  };

  // Handle form submission
  const onSubmit = (data: TemplateFormValues) => {
    // Prepare data for the backend schema
    const templateData = {
      name: data.name,
      channel: data.service.toString(), // Use service value as channel
      content: data.content,
      tags: data.variables?.length ? data.variables : [], // Use variables as tags
      isDefault: data.isDefault,
      // userId will be added by the backend
    };
    
    console.log('Submitting template:', templateData);
    createTemplateMutation.mutate(templateData as any);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setLocation("/templates")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold">Create Message Template</h1>
          </div>
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setLocation("/templates")}
            >
              Cancel
            </Button>
            <Button
              className="btn-gradient"
              disabled={createTemplateMutation.isPending}
              onClick={form.handleSubmit(onSubmit)}
            >
              {createTemplateMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Template
                </>
              )}
            </Button>
          </div>
        </div>

        {/* AI Assistant Banner */}
        <Card className="bg-gradient-to-br from-primary/20 to-secondary/20 border-none">
          <CardContent className="flex flex-col md:flex-row items-center justify-between p-6">
            <div>
              <h3 className="text-xl font-bold mb-2 flex items-center">
                <Sparkles className="h-5 w-5 mr-2 text-primary" />
                AI Template Creator
              </h3>
              <p className="text-muted-foreground max-w-md">
                Let AI write your outreach messages. Describe what you want to say, and we'll generate the content for you.
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center">
              <Switch 
                id="use-ai"
                checked={useAi}
                onCheckedChange={(checked) => {
                  setUseAi(checked);
                  if (checked) setActiveTab("ai");
                }}
              />
              <label htmlFor="use-ai" className="ml-2 text-sm font-medium">
                {useAi ? "AI Enabled" : "Enable AI"}
              </label>
              {useAi && (
                <Button 
                  className="ml-4 btn-gradient" 
                  size="sm"
                  onClick={() => setActiveTab("ai")}
                >
                  <Wand2 className="mr-2 h-4 w-4" />
                  Open AI Creator
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Form */}
        <Form {...form}>
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left column - Template Details */}
              <Card className="md:col-span-1">
                <CardHeader>
                  <CardTitle>Template Details</CardTitle>
                  <CardDescription>
                    Basic information about your template
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Template Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter template name" {...field} />
                        </FormControl>
                        <FormDescription>
                          Give your template a descriptive name
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Channel</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            // Also update the channel field to match the service field
                            form.setValue("channel", value);
                          }}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select a channel" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="email">
                              <div className="flex items-center">
                                <MailIcon className="mr-2 h-4 w-4 text-primary" />
                                <span>Email</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="linkedin">
                              <div className="flex items-center">
                                <LinkedinIcon className="mr-2 h-4 w-4 text-[#0A66C2]" />
                                <span>LinkedIn</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="whatsapp">
                              <div className="flex items-center">
                                <MessageCircleIcon className="mr-2 h-4 w-4 text-[#25D366]" />
                                <span>WhatsApp</span>
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Select the channel this template is for
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {form.watch("service") === "email" && (
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subject Line</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter email subject" {...field} />
                          </FormControl>
                          <FormDescription>
                            Create a compelling subject line
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <FormField
                    control={form.control}
                    name="isDefault"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 pt-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Make Default Template
                          </FormLabel>
                          <FormDescription>
                            Set as default template for this channel
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />
                  
                  <div className="pt-4">
                    <h3 className="text-sm font-medium mb-2">Template Variables</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Click to insert at cursor position
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {variableOptions.map((variable) => (
                        <Button
                          key={variable.value}
                          variant="outline"
                          size="sm"
                          type="button"
                          onClick={() => insertVariable(variable.value)}
                          className="text-xs"
                        >
                          <Variable className="mr-1 h-3 w-3" />
                          {variable.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Right column - Content Editor / AI */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <h3 className="text-lg font-medium">Message Content</h3>
                </CardHeader>
                
                <CardContent>
                  <Tabs 
                    defaultValue="editor"
                    value={activeTab} 
                    onValueChange={setActiveTab}
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="editor" className="flex items-center">
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Message Editor
                      </TabsTrigger>
                      <TabsTrigger value="ai" className="flex items-center" disabled={!useAi}>
                        <Wand2 className="mr-2 h-4 w-4" />
                        AI Generator
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="editor" className="space-y-4 mt-4">
                    <FormField
                      control={form.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message Content</FormLabel>
                          <FormControl>
                            <Textarea
                              id="content"
                              placeholder="Enter your message content here..."
                              className="min-h-[300px] font-mono"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription className="flex items-center justify-between">
                            <span>Write your message and use variables for personalization</span>
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm" type="button">
                                <Copy className="mr-1 h-3 w-3" />
                                Copy
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                type="button"
                                onClick={() => form.setValue("content", "")}
                              >
                                <Trash2 className="mr-1 h-3 w-3" />
                                Clear
                              </Button>
                            </div>
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Card className="bg-muted">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">Preview</CardTitle>
                        <CardDescription>
                          How your message will appear with variables replaced
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-card border rounded-md p-4">
                          <div className="whitespace-pre-wrap">
                            {form.watch("content")
                              .replace(/{{firstName}}/g, "John")
                              .replace(/{{lastName}}/g, "Doe")
                              .replace(/{{company}}/g, "Acme Inc")
                              .replace(/{{jobTitle}}/g, "Marketing Director")
                              .replace(/{{customField1}}/g, "[Custom 1]")
                              .replace(/{{customField2}}/g, "[Custom 2]")
                            }
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="ai" className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-base font-medium">AI Content Generator</h3>
                        <p className="text-sm text-muted-foreground">
                          Describe what message you want to create and let AI do the work
                        </p>
                      </div>

                      <FormField
                        control={form.control}
                        name="aiPrompt"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Instructions</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="E.g., Write a friendly LinkedIn message to connect with marketing professionals in the tech industry. Mention our analytics platform and offer to share insights."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              Be specific about tone, purpose, and any key points to include
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-2">
                        <h4 className="text-sm font-medium">Customize Generation</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox id="include-variables" />
                              <label
                                htmlFor="include-variables"
                                className="text-sm font-medium leading-none"
                              >
                                Include personalization variables
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox id="follow-up" defaultChecked />
                              <label
                                htmlFor="follow-up"
                                className="text-sm font-medium leading-none"
                              >
                                Add call-to-action
                              </label>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox id="formal" />
                              <label
                                htmlFor="formal"
                                className="text-sm font-medium leading-none"
                              >
                                Formal tone
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox id="friendly" defaultChecked />
                              <label
                                htmlFor="friendly"
                                className="text-sm font-medium leading-none"
                              >
                                Friendly tone
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>

                      <Button
                        className="w-full btn-gradient"
                        type="button"
                        onClick={handleAiGeneration}
                        disabled={generateAiContentMutation.isPending}
                      >
                        {generateAiContentMutation.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Wand2 className="mr-2 h-4 w-4" />
                            Generate Content
                          </>
                        )}
                      </Button>

                      {generateAiContentMutation.isPending && (
                        <div className="text-center text-sm text-muted-foreground animate-pulse">
                          AI is crafting your message...
                        </div>
                      )}

                      <div className="space-y-2">
                        <h4 className="text-sm font-medium">Example Prompts</h4>
                        <div className="space-y-2">
                          {[
                            "Write a cold email to pitch our marketing analytics service to CMOs",
                            "Create a LinkedIn connection request that mentions our upcoming webinar",
                            "Write a follow-up message for prospects who didn't respond to initial outreach",
                          ].map((prompt, index) => (
                            <div
                              key={index}
                              className="p-2 border rounded-md text-sm cursor-pointer hover:bg-secondary/10"
                              onClick={() => {
                                form.setValue("aiPrompt", prompt);
                              }}
                            >
                              {prompt}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  </Tabs>
                  </CardContent>

                  <CardFooter className="flex justify-end">
                    <Button
                      className="btn-gradient"
                      onClick={form.handleSubmit(onSubmit)}
                      disabled={createTemplateMutation.isPending}
                    >
                      {createTemplateMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          Save Template
                        </>
                      )}
                    </Button>
                </CardFooter>
              </Card>
            </div>
          </form>
        </Form>
      </div>
    </AppLayout>
  );
}
