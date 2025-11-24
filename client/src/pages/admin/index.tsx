import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import PageContainer from "@/components/PageContainer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Mail, Users, Shield, Database } from "lucide-react";
import EmailSettingsTab from "./email-settings.tsx";
import EmailTemplatesTab from "./email-templates.tsx";
import RolesTab from "./roles.tsx";
import StaffTab from "./staff.tsx";

type User = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export default function AdminPanel() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      setLocation("/login");
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== "admin") {
      setLocation("/dashboard");
      return;
    }
    
    setUser(parsedUser);
  }, [setLocation]);

  if (!user) {
    return null;
  }

  return (
    <PageContainer maxWidth="2xl">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-admin-title">Admin Panel</h1>
          <p className="text-muted-foreground">Manage your platform settings and configurations</p>
        </div>

        <Tabs defaultValue="email-settings" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="email-settings" data-testid="tab-email-settings">
              <Mail className="w-4 h-4 mr-2" />
              Email Settings
            </TabsTrigger>
            <TabsTrigger value="email-templates" data-testid="tab-email-templates">
              <Database className="w-4 h-4 mr-2" />
              Templates
            </TabsTrigger>
            <TabsTrigger value="roles" data-testid="tab-roles">
              <Shield className="w-4 h-4 mr-2" />
              Roles
            </TabsTrigger>
            <TabsTrigger value="staff" data-testid="tab-staff">
              <Users className="w-4 h-4 mr-2" />
              Staff
            </TabsTrigger>
          </TabsList>

          <TabsContent value="email-settings" className="space-y-4">
            <EmailSettingsTab />
          </TabsContent>

          <TabsContent value="email-templates" className="space-y-4">
            <EmailTemplatesTab />
          </TabsContent>

          <TabsContent value="roles" className="space-y-4">
            <RolesTab />
          </TabsContent>

          <TabsContent value="staff" className="space-y-4">
            <StaffTab />
          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  );
}
