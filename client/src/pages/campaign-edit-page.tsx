import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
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

// Icons
import {
  ArrowLeft,
  MailIcon,
  LinkedinIcon,
  MessageCircleIcon,
  Pencil,
  Save,
  Loader2,
  PlusCircle,
  Trash2,
  ChevronRight,
} from "lucide-react";

// Form schema
const campaignSchema = z.object({
  name: z.string().min(1, "Campaign name is required"),
  description: z.string().optional(),
  service: z.enum(["email", "linkedin", "whatsapp"]),
  targetClient: z.string().optional(),
  channels: z.array(z.string()).min(1, "At least one channel is required"),
  budget: z.number().optional(),
  status: z.enum(["draft", "active", "paused", "completed"]),
  targets: z
    .array(
      z.object({
        name: z.string().optional(),
        email: z.string().optional(),
        linkedin: z.string().optional(),
        phone: z.string().optional(),
      })
    )
    .optional(),
});

type CampaignFormValues = z.infer<typeof campaignSchema>;

export default function CampaignEditPage() {
  const params = useParams<{ id: string }>();
  const campaignId = parseInt(params.id);
  const [currentStep, setCurrentStep] = useState(1);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // Query for fetching campaign details
  const { data: campaign, isLoading } = useQuery({
    queryKey: [`/api/campaigns/${campaignId}`],
    queryFn: async () => {
      const res = await apiRequest("GET", `/api/campaigns/${campaignId}`);
      return await res.json();
    },
  });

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

  // Update form when campaign data is loaded
  useEffect(() => {
    if (campaign) {
      form.reset({
        name: campaign.name,
        description: campaign.description || "",
        service: campaign.service,
        targetClient: campaign.targetClient || "",
        channels: campaign.channels || [campaign.service],
        budget: campaign.budget || 0,
        status: campaign.status,
        targets: campaign.targets || [
          {
            name: "",
            email: "",
            linkedin: "",
            phone: "",
          },
        ],
      });
    }
  }, [campaign, form]);

  // Mutation for updating a campaign
  const updateCampaignMutation = useMutation({
    mutationFn: async (data: CampaignFormValues) => {
      const res = await apiRequest("PUT", `/api/campaigns/${campaignId}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/campaigns/${campaignId}`] });
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Campaign updated",
        description: "Your campaign has been updated successfully.",
      });
      setLocation(`/campaigns/${campaignId}`);
    },
    onError: (error: Error) => {
      toast({
        title: "Error updating campaign",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Functions to add/remove targets
  const addTarget = () => {
    const currentTargets = form.getValues().targets || [];
    form.setValue("targets", [
      ...currentTargets,
      { name: "", email: "", linkedin: "", phone: "" },
    ]);
  };

  const removeTarget = (index: number) => {
    const currentTargets = form.getValues().targets || [];
    if (currentTargets.length > 1) {
      form.setValue(
        "targets",
        currentTargets.filter((_, i) => i !== index)
      );
    }
  };

  // Handle form submission
  const onSubmit = (data: CampaignFormValues) => {
    // Prepare data for the backend schema
    const campaignData = {
      name: data.name,
      description: data.description || "",
      service: data.service,
      targetClient: data.targetClient,
      channels: data.channels,
      budget: data.budget || 0,
      status: data.status
      // We don't send targets to backend as they're handled separately
    };
    
    console.log('Updating campaign:', campaignData);
    updateCampaignMutation.mutate(campaignData as any);
  };

  // Loading state
  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <h3 className="mt-4 text-lg font-medium">Loading campaign details...</h3>
        </div>
      </AppLayout>
    );
  }

  // Handle case where campaign is not found
  if (!campaign) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Campaign Not Found</h2>
            <p className="text-muted-foreground mt-2">
              The campaign you're looking for doesn't exist or you don't have access to it.
            </p>
            <Button
              className="mt-6"
              onClick={() => setLocation("/campaigns")}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Campaigns
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setLocation(`/campaigns/${campaignId}`)}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold">Edit Campaign</h1>
          </div>
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setLocation(`/campaigns/${campaignId}`)}
            >
              Cancel
            </Button>
            <Button
              className="btn-gradient"
              disabled={updateCampaignMutation.isPending}
              onClick={form.handleSubmit(onSubmit)}
            >
              {updateCampaignMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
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
                    Update basic information about your campaign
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

                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Campaign Status</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select campaign status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="paused">Paused</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Set the current status of this campaign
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
                    Update contacts for your outreach campaign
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
                  {form.watch("targets")?.map((_, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium">Contact #{index + 1}</h4>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTarget(index)}
                          disabled={(form.watch("targets") || []).length <= 1}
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
                                <Input placeholder="Contact name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name={`targets.${index}.email`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input 
                                  type="email" 
                                  placeholder="Contact email" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name={`targets.${index}.linkedin`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>LinkedIn</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="LinkedIn profile URL" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name={`targets.${index}.phone`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Phone number" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    onClick={form.handleSubmit(onSubmit)}
                    className="btn-gradient"
                    disabled={updateCampaignMutation.isPending}
                  >
                    {updateCampaignMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>Save Campaign</>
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
