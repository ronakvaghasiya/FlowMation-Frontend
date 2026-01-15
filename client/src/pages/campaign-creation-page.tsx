import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

// Icons
import {
  ArrowLeft,
  MailIcon,
  LinkedinIcon,
  MessageCircleIcon,
  Users,
  Calendar,
  PlusCircle,
  Trash2,
  Loader2,
  Save,
  ChevronRight,
} from "lucide-react";
import { CampaignPayload, createCampaign } from "@/services/campaign";

// Form schema
// Form schema based on required fields in database schema
const campaignSchema = z.object({
  name: z.string().min(1, "Campaign name is required"),
  description: z.string().optional(),
  service: z.enum(["email", "linkedin", "whatsapp"]),
  targetClient: z.string().min(1, "Target client is required"),
  channels: z.array(z.string()).min(1, "At least one channel is required"),
  budget: z.number().optional(),
  status: z.string().default("draft"),
  // This is required for the server validation but will be set automatically
  userId: z.number().optional(),
  // Custom fields for the frontend interface
  targets: z.array(
    z.object({
      name: z.string().min(1, "Target name is required"),
      email: z.string().email("Invalid email address").optional(),
      linkedin: z.string().optional(),
      phone: z.string().optional(),
    })
  ).min(1, "At least one target is required"),
  templateId: z.number().optional(),
});

type CampaignFormValues = z.infer<typeof campaignSchema>;

export default function CampaignCreationPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [activeTab, setActiveTab] = useState("details");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // Initialize form
  const form = useForm<CampaignFormValues>({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      name: "",
      description: "",
      service: "email",
      targetClient: "",
      channels: ["email"],
      budget: 0,
      status: "draft",
      userId: 0, // This will be set by the server
      targets: [
        {
          name: "",
          email: "",
          linkedin: "",
          phone: "",
        },
      ],
    },
  });

  // Mutation for creating a campaign
const createCampaignMutation = useMutation({
  mutationFn: (data: CampaignPayload) => createCampaign(data),

  onSuccess: () => {
    toast({
      title: "Campaign created",
      description: "Your campaign has been created successfully.",
    });

    setTimeout(() => {
      setLocation("/campaigns");
    }, 100);
  },

  onError: (error: any) => {
    toast({
      title: "Error creating campaign",
      description: error.message || "Something went wrong",
      variant: "destructive",
    });
  },
});



  // Add a new target
  const addTarget = () => {
    const targets = form.getValues().targets || [];
    form.setValue("targets", [
      ...targets,
      { name: "", email: "", linkedin: "", phone: "" },
    ]);
  };

  // Remove a target
  const removeTarget = (index: number) => {
    const targets = form.getValues().targets || [];
    if (targets.length > 1) {
      form.setValue(
        "targets",
        targets.filter((_, i) => i !== index)
      );
    }
  };

  // Handle form submission
  const onSubmit = (data: CampaignFormValues) => {
    console.log("🚀 ~ onSubmit ~ data:", data)
    // Prepare data for the backend schema
    const campaignData: any = {
      name: data.name,
      service: data.service,
      targetClient: data.targetClient,
      channels: data.channels,
      budget: data.budget || 0,
      status: data.status || "draft",
      aiGenerated: false,
      userId: data.userId || 0 // Will be overridden by server with actual user ID
      // We don't send targets and templateId to backend
      // as they're not part of the campaign schema
    };
    
    console.log('Submitting campaign:', campaignData);
    createCampaignMutation.mutate(campaignData);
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
              onClick={() => setLocation("/campaigns")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold">Create New Campaign</h1>
          </div>
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setLocation("/campaigns")}
            >
              Cancel
            </Button>
            <Button
              className="btn-gradient"
              disabled={createCampaignMutation.isPending}
              onClick={() => {
                console.log('Top Save Campaign clicked!');
                const formData = form.getValues();
                // No need to manually add userId as it's part of our form schema
                // and will be set by the server
                onSubmit(formData);
              }}
              type="button"
            >
              {createCampaignMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Campaign
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between max-w-3xl mx-auto bg-muted px-8 py-4 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className={`rounded-full h-10 w-10 flex items-center justify-center ${currentStep >= 1 ? 'bg-primary text-white' : 'bg-muted-foreground/20 text-muted-foreground'}`}>
              1
            </div>
            <span className={currentStep >= 1 ? 'font-medium' : 'text-muted-foreground'}>Campaign Details</span>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
          <div className="flex items-center space-x-2">
            <div className={`rounded-full h-10 w-10 flex items-center justify-center ${currentStep >= 2 ? 'bg-primary text-white' : 'bg-muted-foreground/20 text-muted-foreground'}`}>
              2
            </div>
            <span className={currentStep >= 2 ? 'font-medium' : 'text-muted-foreground'}>Target Audience</span>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
          <div className="flex items-center space-x-2">
            <div className={`rounded-full h-10 w-10 flex items-center justify-center ${currentStep >= 3 ? 'bg-primary text-white' : 'bg-muted-foreground/20 text-muted-foreground'}`}>
              3
            </div>
            <span className={currentStep >= 3 ? 'font-medium' : 'text-muted-foreground'}>Message Templates</span>
          </div>
        </div>

        {/* Form */}
        <Form {...form}>
          <form className="space-y-8">
            {currentStep === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle>Campaign Details</CardTitle>
                  <CardDescription>
                    Provide basic information about your campaign
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Campaign Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter campaign name" {...field} />
                        </FormControl>
                        <FormDescription>
                          Give your campaign a descriptive name
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter campaign description"
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Describe the purpose and goals of this campaign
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
                        <FormLabel>Outreach Channel</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            // Also update channels array when service changes
                            form.setValue("channels", [value]);
                          }}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select an outreach channel" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="email">
                              <div className="flex items-center">
                                <MailIcon className="mr-2 h-4 w-4 text-primary" />
                                <span>Email Campaign</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="linkedin">
                              <div className="flex items-center">
                                <LinkedinIcon className="mr-2 h-4 w-4 text-[#0A66C2]" />
                                <span>LinkedIn Outreach</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="whatsapp">
                              <div className="flex items-center">
                                <MessageCircleIcon className="mr-2 h-4 w-4 text-[#25D366]" />
                                <span>WhatsApp Messages</span>
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Choose the primary channel for this campaign
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="targetClient"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Target Client</FormLabel>
                        <FormControl>
                          <Input placeholder="Describe your target audience" {...field} />
                        </FormControl>
                        <FormDescription>
                          Specify who this campaign is targeting
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Budget (Optional)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="Enter budget amount" 
                            {...field} 
                            onChange={(e) => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormDescription>
                          Set a budget for this campaign (if applicable)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter className="flex justify-end space-x-2">
                  <Button
                    onClick={() => setCurrentStep(2)}
                    className="btn-gradient"
                  >
                    Next: Target Audience
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            )}

            {currentStep === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle>Target Audience</CardTitle>
                  <CardDescription>
                    Add contacts for your outreach campaign
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-medium">Contacts</h3>
                      <p className="text-sm text-muted-foreground">
                        Add the people you want to reach out to
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addTarget}
                    >
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Contact
                    </Button>
                  </div>

                  <Separator />

                  {/* Target fields */}
                  {form.watch("targets").map((_, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium">Contact #{index + 1}</h4>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTarget(index)}
                          disabled={form.watch("targets").length <= 1}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name={`targets.${index}.name`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        {form.watch("service") === "email" && (
                          <FormField
                            control={form.control}
                            name={`targets.${index}.email`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <Input
                                    type="email"
                                    placeholder="john@example.com"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}

                        {form.watch("service") === "linkedin" && (
                          <FormField
                            control={form.control}
                            name={`targets.${index}.linkedin`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>LinkedIn URL</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="https://linkedin.com/in/johndoe"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}

                        {form.watch("service") === "whatsapp" && (
                          <FormField
                            control={form.control}
                            name={`targets.${index}.phone`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="+1 (555) 123-4567"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(1)}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    className="btn-gradient"
                    onClick={() => setCurrentStep(3)}
                  >
                    Next: Message Templates
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            )}

            {currentStep === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle>Message Templates</CardTitle>
                  <CardDescription>
                    Choose or create templates for your campaign
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Tabs defaultValue="existing" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="existing">Use Existing Template</TabsTrigger>
                      <TabsTrigger value="create">Create New Template</TabsTrigger>
                    </TabsList>
                    <TabsContent value="existing" className="space-y-4 pt-4">
                      <p className="text-sm text-muted-foreground">
                        Select from your existing message templates
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Template selection cards - this would normally fetch from API */}
                        {[1, 2, 3].map((id) => (
                          <div 
                            key={id}
                            className="border rounded-lg p-4 cursor-pointer hover:border-primary transition-colors"
                            onClick={() => form.setValue("templateId", id)}
                          >
                            <div className="flex items-center justify-between">
                              <h3 className="font-medium">Template {id}</h3>
                              <div className={`w-4 h-4 rounded-full ${form.watch("templateId") === id ? 'bg-primary' : 'border border-muted-foreground'}`}></div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                              Sample template content for demonstration purposes...
                            </p>
                          </div>
                        ))}
                      
                      </div>
                      
                      <div className="flex justify-center mt-4">
                        <Button variant="outline" onClick={() => setLocation("/templates/new")}>
                          <PlusCircle className="mr-2 h-4 w-4" />
                          Create New Template
                        </Button>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="create" className="space-y-4 pt-4">
                      <div className="flex justify-center">
                        <Card className="w-full">
                          <CardHeader>
                            <CardTitle>Quick Template Creation</CardTitle>
                            <CardDescription>
                              Create a basic template now or use the template builder for more options
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <label className="font-medium">Template Name</label>
                                <Input placeholder="Enter template name" />
                              </div>
                              
                              <div className="space-y-2">
                                <label className="font-medium">Template Content</label>
                                <Textarea 
                                  placeholder="Enter your message template..."
                                  className="min-h-[200px]"
                                />
                                <p className="text-xs text-muted-foreground">
                                  Use placeholders to insert recipient's name
                                </p>
                              </div>
                            </div>
                          </CardContent>
                          <CardFooter className="flex justify-between">
                            <Button variant="outline">
                              Cancel
                            </Button>
                            <Button className="btn-gradient">
                              Save Template
                            </Button>
                          </CardFooter>
                        </Card>
                      </div>
                      
                      <div className="flex justify-center mt-4">
                        <Button 
                          variant="outline"
                          onClick={() => setLocation("/templates/new")}
                        >
                          Go to Full Template Builder
                          <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(2)}
                    type="button"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    className="btn-gradient"
                    onClick={() => {
                      console.log('Final Create Campaign clicked!');
                      // Directly call onSubmit with the form data
                      const formData = form.getValues();
                      // No need to manually add userId as it's part of our form schema
                      // and will be set by the server
                      onSubmit(formData);
                    }}
                    type="button"
                    disabled={createCampaignMutation.isPending}
                  >
                    {createCampaignMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating Campaign...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Create Campaign
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            )}
          </form>
        </Form>
      </div>
    </AppLayout>
  );
}
