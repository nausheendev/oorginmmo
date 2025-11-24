import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Save } from "lucide-react";

type EmailSettings = {
  id: string;
  fromName: string;
  fromEmail: string;
  smtpHost: string;
  smtpPort: number;
  smtpUsername: string;
  smtpPassword: string;
  isActive: boolean;
};

export default function EmailSettingsTab() {
  const { toast } = useToast();
  const { data: settings, isLoading } = useQuery<EmailSettings[]>({
    queryKey: ["/api/admin/email-settings"],
  });

  const activeSetting = settings?.find(s => s.isActive) || settings?.[0];
  
  const [formData, setFormData] = useState<Partial<EmailSettings>>({
    fromName: "",
    fromEmail: "",
    smtpHost: "",
    smtpPort: 587,
    smtpUsername: "",
    smtpPassword: "",
    isActive: false,
  });

  // Hydrate form when settings load
  useEffect(() => {
    if (activeSetting) {
      setFormData({
        fromName: activeSetting.fromName,
        fromEmail: activeSetting.fromEmail,
        smtpHost: activeSetting.smtpHost,
        smtpPort: activeSetting.smtpPort,
        smtpUsername: activeSetting.smtpUsername,
        smtpPassword: "", // Never pre-fill password
        isActive: activeSetting.isActive,
      });
    }
  }, [activeSetting]);

  const updateMutation = useMutation({
    mutationFn: async (data: Partial<EmailSettings>) => {
      let res;
      if (activeSetting?.id) {
        res = await apiRequest("PATCH", `/api/admin/email-settings/${activeSetting.id}`, data);
      } else {
        res = await apiRequest("POST", "/api/admin/email-settings", data);
      }
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/email-settings"] });
      toast({
        title: "Success",
        description: "Email settings updated successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update settings",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Remove empty password to avoid overwriting stored password
    const payload = { ...formData };
    if (!payload.smtpPassword || payload.smtpPassword.trim() === "") {
      delete payload.smtpPassword;
    }
    
    updateMutation.mutate(payload);
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <p className="text-muted-foreground">Loading settings...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>SMTP Configuration</CardTitle>
        <CardDescription>Configure email sending for OTP verification and notifications</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fromName">From Name</Label>
              <Input
                id="fromName"
                data-testid="input-from-name"
                value={formData.fromName}
                onChange={(e) => setFormData({ ...formData, fromName: e.target.value })}
                placeholder="Oorgin"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fromEmail">From Email</Label>
              <Input
                id="fromEmail"
                data-testid="input-from-email"
                type="email"
                value={formData.fromEmail}
                onChange={(e) => setFormData({ ...formData, fromEmail: e.target.value })}
                placeholder="noreply@oorgin.com"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="smtpHost">SMTP Host</Label>
              <Input
                id="smtpHost"
                data-testid="input-smtp-host"
                value={formData.smtpHost}
                onChange={(e) => setFormData({ ...formData, smtpHost: e.target.value })}
                placeholder="smtp.gmail.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="smtpPort">SMTP Port</Label>
              <Input
                id="smtpPort"
                data-testid="input-smtp-port"
                type="number"
                value={formData.smtpPort}
                onChange={(e) => setFormData({ ...formData, smtpPort: parseInt(e.target.value) })}
                placeholder="587"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="smtpUsername">SMTP Username</Label>
              <Input
                id="smtpUsername"
                data-testid="input-smtp-username"
                value={formData.smtpUsername}
                onChange={(e) => setFormData({ ...formData, smtpUsername: e.target.value })}
                placeholder="your-email@gmail.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="smtpPassword">SMTP Password</Label>
              <Input
                id="smtpPassword"
                data-testid="input-smtp-password"
                type="password"
                value={formData.smtpPassword}
                onChange={(e) => setFormData({ ...formData, smtpPassword: e.target.value })}
                placeholder={activeSetting?.id ? "Leave blank to keep existing" : "App password"}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Switch
                id="isActive"
                data-testid="switch-is-active"
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
              <Label htmlFor="isActive" className="cursor-pointer">
                Enable email sending
              </Label>
            </div>

            <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-email-settings">
              <Save className="w-4 h-4 mr-2" />
              {updateMutation.isPending ? "Saving..." : "Save Settings"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
