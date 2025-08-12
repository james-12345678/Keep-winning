import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Building2, CheckCircle, ArrowLeft, Home } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const EnterpriseWaitingList = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    companySize: "",
    useCase: "",
    agreeToUpdates: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const companySizes = [
    "1-50 employees",
    "51-200 employees", 
    "201-1000 employees",
    "1000+ employees",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const waitingListData = {
        ...formData,
        submittedAt: new Date().toISOString(),
      };

      // Send to backend API here
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-16">
          <Card className="max-w-lg mx-auto">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-logo-teal to-logo-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">You're on the List!</h3>
              <p className="text-muted-foreground mb-6">
                Thank you for your interest in AnansiAI Enterprise. We'll notify you as soon as it becomes available.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild variant="outline" className="flex-1">
                  <Link to="/" className="flex items-center justify-center">
                    <Home className="h-4 w-4 mr-2" />
                    Home
                  </Link>
                </Button>
                <Button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      company: "",
                      companySize: "",
                      useCase: "",
                      agreeToUpdates: false,
                    });
                  }}
                  className="flex-1"
                >
                  Refer Another Company
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-16">
        <div className="mb-6">
          <Button asChild variant="ghost" size="sm">
            <Link to="/products/enterprise-twin" className="flex items-center">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Enterprise Twin
            </Link>
          </Button>
        </div>

        <Card className="max-w-lg mx-auto">
          <CardHeader className="text-center pb-8 bg-gradient-to-b from-cyber-blue/2 to-transparent">
            <div className="w-16 h-16 bg-gradient-to-br from-cyber-blue/80 via-logo-blue/80 to-logo-teal/80 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
              <Building2 className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-lg font-bold text-foreground mb-2">
              Join Enterprise Waiting List
            </CardTitle>
            <p className="text-xs text-muted-foreground/80">
              Be first to experience Enterprise Twin
            </p>
          </CardHeader>
          <CardContent className="px-6 pb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-medium text-cyber-blue/90">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="John Doe"
                    className="h-8 text-xs border-cyber-blue/30 bg-gradient-to-r from-cyber-blue/3 to-transparent focus:border-cyber-blue focus:ring-cyber-blue/20 transition-all duration-300 hover:border-cyber-blue/50"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-medium text-logo-blue/90">Business Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="john@company.com"
                    className="h-8 text-xs border-logo-blue/30 bg-gradient-to-r from-logo-blue/3 to-transparent focus:border-logo-blue focus:ring-logo-blue/20 transition-all duration-300 hover:border-logo-blue/50"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="text-xs font-medium text-logo-teal/90">Company *</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                    placeholder="Acme Corp"
                    className="h-8 text-xs border-logo-teal/30 bg-gradient-to-r from-logo-teal/3 to-transparent focus:border-logo-teal focus:ring-logo-teal/20 transition-all duration-300 hover:border-logo-teal/50"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companySize" className="text-xs font-medium text-neural-blue/90">Company Size *</Label>
                  <Select
                    value={formData.companySize}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, companySize: value }))}
                  >
                    <SelectTrigger className="h-8 text-xs border-neural-blue/30 bg-gradient-to-r from-neural-blue/3 to-transparent focus:border-neural-blue focus:ring-neural-blue/20 transition-all duration-300 hover:border-neural-blue/50">
                      <SelectValue placeholder="Select company size" />
                    </SelectTrigger>
                    <SelectContent>
                      {companySizes.map((size) => (
                        <SelectItem key={size} value={size}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="useCase" className="text-xs font-medium text-ai-accent/90">How will you use Enterprise Twin? *</Label>
                  <Textarea
                    id="useCase"
                    value={formData.useCase}
                    onChange={(e) => setFormData(prev => ({ ...prev, useCase: e.target.value }))}
                    placeholder="Brief description of your use case and expected benefits..."
                    rows={3}
                    className="text-xs border-ai-accent/30 bg-gradient-to-r from-ai-accent/3 to-transparent focus:border-ai-accent focus:ring-ai-accent/20 resize-none transition-all duration-300 hover:border-ai-accent/50"
                    required
                  />
                </div>

                <div className="flex items-start space-x-2 p-3 rounded-lg bg-gradient-to-r from-cyber-blue/8 via-logo-blue/5 to-logo-teal/8 border border-gradient-to-r from-cyber-blue/30 to-logo-teal/30">
                  <Checkbox
                    id="agreeToUpdates"
                    checked={formData.agreeToUpdates}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, agreeToUpdates: checked as boolean }))}
                    className="border-cyber-blue/40 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-cyber-blue data-[state=checked]:to-logo-blue data-[state=checked]:border-cyber-blue mt-0.5 transition-all duration-300"
                  />
                  <Label htmlFor="agreeToUpdates" className="text-xs font-medium text-foreground/90 leading-relaxed">
                    I agree to receive updates about Enterprise Twin development and exclusive early access opportunities *
                  </Label>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || !formData.agreeToUpdates}
                className="w-full bg-gradient-to-r from-cyber-blue/90 via-logo-blue/90 to-logo-teal/90 hover:from-cyber-blue hover:via-logo-blue hover:to-logo-teal text-white font-semibold py-2 text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed"
                size="sm"
              >
                {isSubmitting ? "Joining..." : "Join Waiting List"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default EnterpriseWaitingList;
