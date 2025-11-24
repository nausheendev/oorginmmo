import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import PageContainer from "@/components/PageContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, CheckCircle, XCircle, Clock } from "lucide-react";

type User = {
  id: string;
  email: string;
  name: string;
  role: string;
  isPremium: boolean;
  emailVerified: boolean;
  whatsAppVerified: boolean;
};

type Listing = {
  id: string;
  name: string;
  type: string;
  status: string;
  slug: string;
  createdAt: string;
};

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      setLocation("/login");
      return;
    }
    setUser(JSON.parse(userData));
  }, [setLocation]);

  const { data: listings, isLoading } = useQuery<Listing[]>({
    queryKey: [`/api/user/listings?userId=${user?.id}`],
    enabled: !!user?.id,
  });

  if (!user) {
    return null;
  }

  const toolListings = listings?.filter(l => l.type === "tool") || [];
  const serviceListings = listings?.filter(l => l.type === "service") || [];
  const mentorListings = listings?.filter(l => l.type === "mentor") || [];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      approved: "default",
      pending: "secondary",
      rejected: "destructive",
      draft: "outline",
    };
    return <Badge variant={variants[status] || "secondary"}>{status}</Badge>;
  };

  const canAddListing = (type: string) => {
    const current = listings?.filter(l => l.type === type && l.status === "approved").length || 0;
    return user.isPremium || current === 0;
  };

  return (
    <PageContainer maxWidth="xl">
      <div className="space-y-6">
        <div className="flex justify-between items-center gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.name}!</p>
          </div>
          <div className="flex items-center gap-2">
            {user.isPremium && (
              <Badge variant="default" className="bg-gradient-to-r from-purple-500 to-pink-500">
                Premium
              </Badge>
            )}
            {!user.whatsAppVerified && (
              <Badge variant="outline" className="text-yellow-600">
                WhatsApp not verified
              </Badge>
            )}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tool Listings</CardTitle>
              <Badge variant="secondary">{toolListings.length}</Badge>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {user.isPremium ? "Unlimited" : `${1 - toolListings.filter(l => l.status === "approved").length} remaining`}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Service Listings</CardTitle>
              <Badge variant="secondary">{serviceListings.length}</Badge>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {user.isPremium ? "Unlimited" : `${1 - serviceListings.filter(l => l.status === "approved").length} remaining`}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mentor Listings</CardTitle>
              <Badge variant="secondary">{mentorListings.length}</Badge>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {user.isPremium ? "Unlimited" : `${1 - mentorListings.filter(l => l.status === "approved").length} remaining`}
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all-listings">All Listings</TabsTrigger>
            <TabsTrigger value="tools" data-testid="tab-tools">Tools</TabsTrigger>
            <TabsTrigger value="services" data-testid="tab-services">Services</TabsTrigger>
            <TabsTrigger value="mentors" data-testid="tab-mentors">Mentors</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {isLoading ? (
              <Card>
                <CardContent className="py-8 text-center">
                  <p className="text-muted-foreground">Loading listings...</p>
                </CardContent>
              </Card>
            ) : listings && listings.length > 0 ? (
              <div className="space-y-3">
                {listings.map((listing) => (
                  <Card key={listing.id} data-testid={`card-listing-${listing.id}`}>
                    <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
                      <div className="flex-1">
                        <CardTitle className="text-base">{listing.name}</CardTitle>
                        <CardDescription className="capitalize">{listing.type}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(listing.status)}
                        {getStatusBadge(listing.status)}
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-8 text-center">
                  <p className="text-muted-foreground mb-4">You haven't created any listings yet.</p>
                  <Button data-testid="button-create-first-listing">
                    <Plus className="w-4 h-4 mr-2" />
                    Create your first listing
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="tools">
            <div className="space-y-4">
              <div className="flex justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground">
                  {toolListings.length} tool listing{toolListings.length !== 1 ? "s" : ""}
                </p>
                <Button 
                  size="sm" 
                  disabled={!canAddListing("tool")}
                  data-testid="button-add-tool"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Tool
                </Button>
              </div>
              {toolListings.length > 0 ? (
                <div className="space-y-3">
                  {toolListings.map((listing) => (
                    <Card key={listing.id}>
                      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
                        <CardTitle className="text-base">{listing.name}</CardTitle>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(listing.status)}
                          {getStatusBadge(listing.status)}
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground">No tool listings yet</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="services">
            <div className="space-y-4">
              <div className="flex justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground">
                  {serviceListings.length} service listing{serviceListings.length !== 1 ? "s" : ""}
                </p>
                <Button 
                  size="sm" 
                  disabled={!canAddListing("service")}
                  data-testid="button-add-service"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Service
                </Button>
              </div>
              {serviceListings.length > 0 ? (
                <div className="space-y-3">
                  {serviceListings.map((listing) => (
                    <Card key={listing.id}>
                      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
                        <CardTitle className="text-base">{listing.name}</CardTitle>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(listing.status)}
                          {getStatusBadge(listing.status)}
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground">No service listings yet</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="mentors">
            <div className="space-y-4">
              <div className="flex justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground">
                  {mentorListings.length} mentor listing{mentorListings.length !== 1 ? "s" : ""}
                </p>
                <Button 
                  size="sm" 
                  disabled={!canAddListing("mentor")}
                  data-testid="button-add-mentor"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Mentor
                </Button>
              </div>
              {mentorListings.length > 0 ? (
                <div className="space-y-3">
                  {mentorListings.map((listing) => (
                    <Card key={listing.id}>
                      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
                        <CardTitle className="text-base">{listing.name}</CardTitle>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(listing.status)}
                          {getStatusBadge(listing.status)}
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground">No mentor listings yet</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  );
}
