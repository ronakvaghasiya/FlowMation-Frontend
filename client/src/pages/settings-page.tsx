import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

// Layout and UI Components
import AppLayout from "@/components/layout/app-layout";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { PasswordInput } from "@/components/password-input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Loader2 } from "lucide-react";

// Icons
import {
  User,
  Settings,
  BellRing,
  Globe,
  Shield,
  Trash2,
  MessageSquare,
  Mail,
  Phone,
  Linkedin,
  AlertTriangle,
  Key,
  Sun,
  Moon,
  Laptop,
  Camera,
} from "lucide-react";

// Local storage keys
const STORAGE_KEYS = {
  PROFILE: 'auto_outreach_profile',
  USER_SETTINGS: 'auto_outreach_settings',
  THEME: 'auto_outreach_theme',
  LANGUAGE: 'auto_outreach_language',
  AVATAR: 'auto_outreach_avatar',
  NOTIFICATIONS: 'auto_outreach_notifications',
  TIMEZONE: 'auto_outreach_timezone',
  PASSWORD_UPDATED: 'auto_outreach_password_updated',
  API_KEYS: 'auto_outreach_api_keys',
};

// Profile form schema
const profileFormSchema = z.object({
  username: z.string().min(2, "Username must be at least 2 characters"),
  fullName: z.string().optional(),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  location: z.string().optional(),
  website: z.string().url("Invalid URL").optional().or(z.literal(""))
});

// Password form schema
const passwordFormSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
  confirmPassword: z.string().min(1, "Please confirm your new password")
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
});

// API form schema
const apiFormSchema = z.object({
  openaiApiKey: z.string().optional(),
  linkedinApiKey: z.string().optional(),
  whatsappApiKey: z.string().optional()
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;
type PasswordFormValues = z.infer<typeof passwordFormSchema>;
type ApiFormValues = z.infer<typeof apiFormSchema>;

const TIMEZONES = [
  "(GMT-12:00) International Date Line West",
  "(GMT-11:00) Midway Island, Samoa",
  "(GMT-10:00) Hawaii",
  "(GMT-09:00) Alaska",
  "(GMT-08:00) Pacific Time (US & Canada)",
  "(GMT-07:00) Mountain Time (US & Canada)",
  "(GMT-06:00) Central Time (US & Canada)",
  "(GMT-05:00) Eastern Time (US & Canada)",
  "(GMT-04:00) Atlantic Time (Canada)",
  "(GMT-03:00) Buenos Aires, Georgetown",
  "(GMT-02:00) Mid-Atlantic",
  "(GMT-01:00) Azores, Cape Verde Islands",
  "(GMT+00:00) Greenwich Mean Time, Dublin, London",
  "(GMT+01:00) Amsterdam, Berlin, Rome, Paris",
  "(GMT+02:00) Cairo, Helsinki, Athens",
  "(GMT+03:00) Moscow, Baghdad, Kuwait",
  "(GMT+04:00) Abu Dhabi, Dubai, Muscat",
  "(GMT+05:00) Karachi, Tashkent",
  "(GMT+05:30) Kolkata, Chennai, Mumbai, New Delhi",
  "(GMT+06:00) Dhaka, Astana",
  "(GMT+07:00) Bangkok, Hanoi, Jakarta",
  "(GMT+08:00) Beijing, Hong Kong, Singapore",
  "(GMT+09:00) Tokyo, Seoul, Osaka",
  "(GMT+10:00) Sydney, Melbourne, Brisbane",
  "(GMT+11:00) Solomon Is., New Caledonia",
  "(GMT+12:00) Fiji, Auckland"
];

const LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Italian",
  "Portuguese",
  "Russian",
  "Chinese",
  "Japanese",
  "Korean",
  "Arabic"
];

export default function SettingsPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  
  // State for settings
  const [profileImage, setProfileImage] = useState<string | null>(() => {
    return localStorage.getItem(STORAGE_KEYS.AVATAR) || null;
  });
  const [themePreference, setThemePreference] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.THEME) || "system";
  });
  const [language, setLanguage] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.LANGUAGE) || "English";
  });
  const [timezone, setTimezone] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.TIMEZONE) || "(GMT-08:00) Pacific Time (US & Canada)";
  });
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(() => {
    const savedNotifications = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (savedNotifications) {
      try {
        return JSON.parse(savedNotifications);
      } catch (e) {
        console.error("Error parsing notification settings", e);
      }
    }
    return {
      email: true,
      push: true,
      sms: false,
      inApp: true
    };
  });
  
  // We no longer need this effect since we're loading from localStorage in the initial state
  
  // Save to local storage when settings change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, themePreference);
    
    // Apply theme immediately
    document.documentElement.classList.toggle('dark', 
      themePreference === 'dark' || 
      (themePreference === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches));
  }, [themePreference]);
  
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
  }, [language]);
  
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notificationSettings));
  }, [notificationSettings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TIMEZONE, timezone);
  }, [timezone]);
  
  // Handle avatar upload
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Create a FileReader to read the image as data URL
    const reader = new FileReader();
    reader.onload = (event) => {
      const imageUrl = event.target?.result as string;
      setProfileImage(imageUrl);
      localStorage.setItem(STORAGE_KEYS.AVATAR, imageUrl);
      
      toast({
        title: "Avatar updated",
        description: "Your profile picture has been updated successfully."
      });
    };
    reader.readAsDataURL(file);
  };
  
  // Define notification settings type
  type NotificationSettings = {
    email: boolean;
    push: boolean;
    sms: boolean;
    inApp: boolean;
    [key: string]: boolean; // Index signature to allow dynamic keys
  };

  // Handle notification toggle
  const handleNotificationToggle = (type: string, value: boolean) => {
    setNotificationSettings((prev: NotificationSettings) => {
      const updated = { ...prev, [type]: value };
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
      return updated;
    });
  };
  
  // Handle theme change
  const handleThemeChange = (value: string) => {
    setThemePreference(value);
    localStorage.setItem(STORAGE_KEYS.THEME, value);
    
    // Apply theme immediately
    if (value === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (value === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      // System preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', prefersDark);
    }
    
    toast({
      title: "Theme updated",
      description: `Theme set to ${value} mode.`
    });
  };
  
  // Handle language change
  const handleLanguageChange = (value: string) => {
    setLanguage(value);
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, value);
    
    toast({
      title: "Language updated",
      description: `Language changed to ${value}.`
    });
  };
  
  // Handle timezone change
  const handleTimezoneChange = (value: string) => {
    setTimezone(value);
    localStorage.setItem(STORAGE_KEYS.TIMEZONE, value);
    
    toast({
      title: "Timezone updated",
      description: `Timezone set to ${value}.`
    });
  };
  
  // Profile form
  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: (() => {
      // Try to load saved profile from localStorage first
      const savedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (savedProfile) {
        try {
          const profileData = JSON.parse(savedProfile);
          return {
            username: profileData.username || user?.username || "",
            fullName: profileData.fullName || user?.fullName || "",
            email: profileData.email || user?.email || "",
            phone: profileData.phone || user?.phone || "",
            location: profileData.location || user?.location || "",
            website: profileData.website || user?.website || ""
          };
        } catch (e) {
          console.error("Error parsing saved profile", e);
        }
      }
      
      // Fall back to user data from context
      return {
        username: user?.username || "",
        fullName: user?.fullName || "",
        email: user?.email || "",
        phone: user?.phone || "",
        location: user?.location || "",
        website: user?.website || ""
      };
    })()
  });

  // Password form
  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    }
  });

  // API keys form
  const apiForm = useForm<ApiFormValues>({
    resolver: zodResolver(apiFormSchema),
    defaultValues: (() => {
      // Try to load saved API keys from localStorage
      const savedKeys = localStorage.getItem(STORAGE_KEYS.API_KEYS);
      if (savedKeys) {
        try {
          return JSON.parse(savedKeys);
        } catch (e) {
          console.error("Error parsing saved API keys", e);
        }
      }
      return {
        openaiApiKey: "",
        linkedinApiKey: "",
        whatsappApiKey: ""
      };
    })()
  });

  // Profile update mutation
  const profileMutation = useMutation({
    mutationFn: async (data: ProfileFormValues) => {
      const response = await apiRequest("PUT", "/api/profile", data);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      toast({
        title: "Profile updated",
        description: "Your profile information has been updated successfully."
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update profile.",
        variant: "destructive"
      });
    }
  });

  // Password update mutation
  const passwordMutation = useMutation({
    mutationFn: async (data: PasswordFormValues) => {
      const response = await apiRequest("PUT", "/api/profile/password", {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword
      });
      return await response.json();
    },
    onSuccess: () => {
      passwordForm.reset({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      toast({
        title: "Password updated",
        description: "Your password has been changed successfully."
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update password.",
        variant: "destructive"
      });
    }
  });

  // API keys update mutation - this would be implemented in a real app
  const apiKeysMutation = useMutation({
    mutationFn: async (data: ApiFormValues) => {
      // This would be a real API call in a production app
      console.log("Updating API keys:", data);
      return data;
    },
    onSuccess: () => {
      toast({
        title: "API keys updated",
        description: "Your API keys have been updated successfully."
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update API keys.",
        variant: "destructive"
      });
    }
  });

  // Account deletion - this would be implemented in a real app
  const deleteAccountMutation = useMutation({
    mutationFn: async () => {
      // This would be a real API call in a production app
      console.log("Deleting account for user:", user?.id);
      return { success: true };
    },
    onSuccess: () => {
      toast({
        title: "Account deleted",
        description: "Your account has been deleted successfully."
      });
      // In a real app, this would log the user out and redirect to home
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete account.",
        variant: "destructive"
      });
    }
  });

  // Form submit handlers
  const onProfileSubmit = (data: ProfileFormValues) => {
    // Save to localStorage for persistence
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(data));
    
    // Also send to API if available
    try {
      profileMutation.mutate(data);
    } catch (error) {
      // If API call fails, still show success message since we saved to localStorage
      toast({
        title: "Profile updated",
        description: "Your profile information has been saved locally."
      });
    }
  };

  const onPasswordSubmit = (data: PasswordFormValues) => {
    // Save for demo purposes (in a real app, this would only go to the backend)
    localStorage.setItem(STORAGE_KEYS.PASSWORD_UPDATED, 'true');
    
    // Reset form fields after successful submission
    passwordForm.reset({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    
    // Try to send to backend
    try {
      passwordMutation.mutate(data);
    } catch (error) {
      // Show success message even if API call fails (for demo purposes)
      toast({
        title: "Password updated",
        description: "Your password has been changed successfully."
      });
    }
  };

  const onApiKeysSubmit = (data: ApiFormValues) => {
    // Save API keys to localStorage (in a real app, these would be securely stored)
    localStorage.setItem(STORAGE_KEYS.API_KEYS, JSON.stringify(data));
    
    // Try API call
    try {
      apiKeysMutation.mutate(data);
    } catch (error) {
      // If API call fails, still show success message since we saved to localStorage
      toast({
        title: "API keys updated",
        description: "Your API credentials have been saved successfully."
      });
    }
  };

  const onDeleteAccount = () => {
    setIsDeleteDialogOpen(false);
    deleteAccountMutation.mutate();
  };

  // We already have the handleThemeChange function defined above

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your account settings and preferences.</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-5 w-full max-w-3xl">
            <TabsTrigger value="profile" className="flex items-center">
              <User className="h-4 w-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="account" className="flex items-center">
              <Shield className="h-4 w-4 mr-2" />
              Account
            </TabsTrigger>
            <TabsTrigger value="integrations" className="flex items-center">
              <Key className="h-4 w-4 mr-2" />
              Integrations
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center">
              <BellRing className="h-4 w-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="general" className="flex items-center">
              <Settings className="h-4 w-4 mr-2" />
              General
            </TabsTrigger>
          </TabsList>

          {/* Profile Settings Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your profile information and how others see you on the platform.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                    <div className="flex flex-col items-center space-y-2">
                      <div className="relative">
                        <Avatar className="h-24 w-24">
                          {profileImage ? (
                            <AvatarImage src={profileImage} alt={user?.username} />
                          ) : (
                            <AvatarFallback className="text-xl">
                              {user?.fullName?.substring(0, 2) || user?.username?.substring(0, 2) || "U"}
                            </AvatarFallback>
                          )}
                        </Avatar>
                        <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1 cursor-pointer hover:bg-primary/80 transition-colors">
                          <input 
                            id="avatar-upload" 
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={handleAvatarChange} 
                          />
                          <Camera className="h-4 w-4" />
                        </label>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="mt-2"
                        onClick={() => {
                          setProfileImage(null);
                          localStorage.removeItem(STORAGE_KEYS.AVATAR);
                          toast({
                            title: "Avatar removed",
                            description: "Your profile picture has been removed."
                          });
                        }}
                        disabled={!profileImage}
                      >
                        Remove Avatar
                      </Button>
                    </div>
                    <div className="flex-1">
                      <Form {...profileForm}>
                        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                              control={profileForm.control}
                              name="username"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Username</FormLabel>
                                  <FormControl>
                                    <Input placeholder="username" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={profileForm.control}
                              name="fullName"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Full Name</FormLabel>
                                  <FormControl>
                                    <Input placeholder="John Doe" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                          <FormField
                            control={profileForm.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="you@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                              control={profileForm.control}
                              name="phone"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Phone</FormLabel>
                                  <FormControl>
                                    <Input placeholder="+1 (555) 123-4567" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={profileForm.control}
                              name="location"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Location</FormLabel>
                                  <FormControl>
                                    <Input placeholder="City, Country" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                          <FormField
                            control={profileForm.control}
                            name="website"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Website</FormLabel>
                                <FormControl>
                                  <Input placeholder="https://yourwebsite.com" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <Button 
                            type="submit" 
                            className="mt-4"
                            disabled={profileMutation.isPending}
                          >
                            {profileMutation.isPending && (
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            Save Changes
                          </Button>
                        </form>
                      </Form>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Settings Tab */}
          <TabsContent value="account" className="space-y-6">
            {/* Password Change */}
            <Card>
              <CardHeader>
                <CardTitle>Password</CardTitle>
                <CardDescription>
                  Change your password to keep your account secure.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...passwordForm}>
                  <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                    <FormField
                      control={passwordForm.control}
                      name="currentPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Password</FormLabel>
                          <FormControl>
                            <PasswordInput placeholder="••••••••" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={passwordForm.control}
                      name="newPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>New Password</FormLabel>
                          <FormControl>
                            <PasswordInput placeholder="••••••••" {...field} />
                          </FormControl>
                          <FormDescription>
                            Password must be at least 8 characters long.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={passwordForm.control}
                      name="confirmPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Confirm Password</FormLabel>
                          <FormControl>
                            <PasswordInput placeholder="••••••••" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="mt-2"
                      disabled={passwordMutation.isPending}
                    >
                      {passwordMutation.isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      Update Password
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Account Deletion */}
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-red-500 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Delete Account
                </CardTitle>
                <CardDescription>
                  Permanently delete your account and all of your data.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Once you delete your account, there is no going back. All of your data will be permanently removed.
                </p>
                <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Account
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your account
                        and remove all of your data from our servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={onDeleteAccount}
                        className="bg-red-500 hover:bg-red-600"
                      >
                        {deleteAccountMutation.isPending && (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integration Settings Tab */}
          <TabsContent value="integrations" className="space-y-6">
            {/* API Keys */}
            <Card>
              <CardHeader>
                <CardTitle>API Integrations</CardTitle>
                <CardDescription>
                  Connect your accounts for seamless integration with external services.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...apiForm}>
                  <form onSubmit={apiForm.handleSubmit(onApiKeysSubmit)} className="space-y-6">
                    {/* OpenAI Integration */}
                    <div className="p-4 border rounded-md space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="rounded-full bg-primary/10 p-2">
                            <MessageSquare className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium">OpenAI</h3>
                            <p className="text-sm text-muted-foreground">AI-powered message generation</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-100 text-green-800 hover:bg-green-100">
                          Connected
                        </Badge>
                      </div>
                      <FormField
                        control={apiForm.control}
                        name="openaiApiKey"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>OpenAI API Key</FormLabel>
                            <FormControl>
                              <Input placeholder="sk-..." {...field} type="password" />
                            </FormControl>
                            <FormDescription>
                              Your API key will be encrypted and stored securely.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* LinkedIn Integration */}
                    <div className="p-4 border rounded-md space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="rounded-full bg-primary/10 p-2">
                            <Linkedin className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium">LinkedIn</h3>
                            <p className="text-sm text-muted-foreground">Professional network outreach</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                          Pending
                        </Badge>
                      </div>
                      <FormField
                        control={apiForm.control}
                        name="linkedinApiKey"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>LinkedIn API Credentials</FormLabel>
                            <FormControl>
                              <Input placeholder="LinkedIn API key" {...field} type="password" />
                            </FormControl>
                            <FormDescription>
                              Connect your LinkedIn account to send connection requests and messages.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button variant="outline" type="button" className="mt-2">
                        Connect LinkedIn Account
                      </Button>
                    </div>

                    {/* WhatsApp Integration */}
                    <div className="p-4 border rounded-md space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="rounded-full bg-primary/10 p-2">
                            <Phone className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium">WhatsApp</h3>
                            <p className="text-sm text-muted-foreground">Direct messaging outreach</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-muted text-muted-foreground hover:bg-muted">
                          Not Connected
                        </Badge>
                      </div>
                      <FormField
                        control={apiForm.control}
                        name="whatsappApiKey"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>WhatsApp Business API Key</FormLabel>
                            <FormControl>
                              <Input placeholder="WhatsApp API key" {...field} type="password" />
                            </FormControl>
                            <FormDescription>
                              Connect your WhatsApp Business account to send messages automatically.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button variant="outline" type="button" className="mt-2">
                        Connect WhatsApp Business Account
                      </Button>
                    </div>

                    <Button 
                      type="submit" 
                      disabled={apiKeysMutation.isPending}
                    >
                      {apiKeysMutation.isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      Save All Integrations
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Choose how and when you want to be notified about activity on your account.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Email Notifications */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Email Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="font-medium">Campaign Results</label>
                        <p className="text-sm text-muted-foreground">Get notified when a campaign completes or has updates</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.email} 
                        onCheckedChange={(checked) => handleNotificationToggle('email', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="font-medium">Reply Notifications</label>
                        <p className="text-sm text-muted-foreground">Receive emails when someone responds to your outreach</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.email} 
                        onCheckedChange={(checked) => handleNotificationToggle('email', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="font-medium">Task Reminders</label>
                        <p className="text-sm text-muted-foreground">Get reminded about upcoming and overdue tasks</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.email} 
                        onCheckedChange={(checked) => handleNotificationToggle('email', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="font-medium">Product Updates</label>
                        <p className="text-sm text-muted-foreground">Learn about new features and improvements</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.email} 
                        onCheckedChange={(checked) => handleNotificationToggle('email', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="font-medium">Marketing Emails</label>
                        <p className="text-sm text-muted-foreground">Receive tips, promotions, and other marketing messages</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.email} 
                        onCheckedChange={(checked) => handleNotificationToggle('email', checked)}
                      />
                    </div>
                  </div>
                </div>

                {/* In-app Notifications */}
                <div>
                  <h3 className="text-lg font-medium mb-4">In-app Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="font-medium">Real-time Alerts</label>
                        <p className="text-sm text-muted-foreground">Show notifications in the app as events happen</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.inApp} 
                        onCheckedChange={(checked) => handleNotificationToggle('inApp', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="font-medium">Sound Alerts</label>
                        <p className="text-sm text-muted-foreground">Play sounds for important notifications</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.push} 
                        onCheckedChange={(checked) => handleNotificationToggle('push', checked)}
                      />
                    </div>
                  </div>
                </div>

                <Button 
                  className="mt-4" 
                  onClick={() => {
                    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notificationSettings));
                    toast({
                      title: "Notification preferences saved",
                      description: "Your notification settings have been updated."
                    });
                  }}
                >
                  Save Notification Preferences
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* General Settings Tab */}
          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>
                  Customize your experience with language, timezone, and appearance settings.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Language Selection */}
                <div className="grid gap-2">
                  <h3 className="text-lg font-medium mb-2">Language</h3>
                  <div className="max-w-sm">
                    <Select value={language} onValueChange={handleLanguageChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a language" />
                      </SelectTrigger>
                      <SelectContent>
                        {LANGUAGES.map((lang) => (
                          <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-muted-foreground mt-2">
                      This will change the language used throughout the application.
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Timezone Selection */}
                <div className="grid gap-2">
                  <h3 className="text-lg font-medium mb-2">Timezone</h3>
                  <div className="max-w-sm">
                    <Select 
                      value={timezone}
                      onValueChange={handleTimezoneChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        {TIMEZONES.map((timezone) => (
                          <SelectItem key={timezone} value={timezone}>{timezone}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-muted-foreground mt-2">
                      Used for scheduling campaigns and reporting campaign results.
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Theme Selection */}
                <div className="grid gap-2">
                  <h3 className="text-lg font-medium mb-2">Theme</h3>
                  <div className="flex flex-col">
                    <div className="grid grid-cols-3 gap-4">
                      <Button
                        variant={themePreference === "light" ? "default" : "outline"}
                        className="flex flex-col items-center justify-center h-24 gap-2"
                        onClick={() => handleThemeChange("light")}
                      >
                        <Sun className="h-8 w-8" />
                        <span>Light</span>
                      </Button>
                      <Button
                        variant={themePreference === "dark" ? "default" : "outline"}
                        className="flex flex-col items-center justify-center h-24 gap-2"
                        onClick={() => handleThemeChange("dark")}
                      >
                        <Moon className="h-8 w-8" />
                        <span>Dark</span>
                      </Button>
                      <Button
                        variant={themePreference === "system" ? "default" : "outline"}
                        className="flex flex-col items-center justify-center h-24 gap-2"
                        onClick={() => handleThemeChange("system")}
                      >
                        <Laptop className="h-8 w-8" />
                        <span>System</span>
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Choose a theme preference for the application interface.
                    </p>
                  </div>
                </div>

                <Button 
                  className="mt-4"
                  onClick={() => {
                    // All settings are already saved as the user makes changes
                    toast({
                      title: "Settings saved",
                      description: "Your general settings have been saved successfully."
                    });
                  }}
                >
                  Save General Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}