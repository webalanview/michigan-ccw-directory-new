import React, { useState } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Label } from "../ui/Label";
import { Textarea } from "../ui/Textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/Card";

export default function ListingRequestForm() {
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    businessName: "",
    websiteUrl: "",
    location: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setError(null);

    // Replace YOUR_WEB3FORMS_ACCESS_KEY with the key you get from web3forms.com
    const accessKey = "YOUR_WEB3FORMS_ACCESS_KEY";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New CPL Listing Request: ${formData.businessName}`,
          from_name: "MI CPL Directory",
          ...formData,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
      } else {
        throw new Error(result.message || "Something went wrong. Please try again later.");
      }
    } catch (err: any) {
      console.error("Submission Error:", err);
      setError(err.message || "Failed to send request. Please check your connection.");
    } finally {
      setIsSending(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Card className="text-center py-12 px-6 border-primary/20 bg-gradient-to-br from-primary/[0.03] to-primary/[0.08] shadow-xl animate-in fade-in zoom-in duration-500">
          <CardContent className="space-y-6">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <CardTitle className="text-2xl sm:text-3xl font-black text-foreground">Request Received!</CardTitle>
            <CardDescription className="text-base sm:text-lg max-w-md mx-auto">
              Thank you for your interest in joining the Michigan CPL Directory. Our team will review your details and contact you at <strong>{formData.email}</strong> shortly.
            </CardDescription>
            <Button 
              onClick={() => setIsSubmitted(false)} 
              variant="outline" 
              className="mt-4"
            >
              Submit Another Request
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="relative">
        {/* Premium Background Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

        <Card className="relative overflow-hidden border-border bg-card shadow-2xl rounded-2xl ring-1 ring-black/[0.03]">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/40 via-primary to-primary/40"></div>
          
          <CardHeader className="pt-10 px-8 sm:px-12 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-4 w-fit mx-auto sm:mx-0">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Business Owners</span>
            </div>
            <CardTitle className="text-2xl sm:text-4xl font-black text-foreground tracking-tight mb-2">
              Own a CPL Training Center? <span className="text-primary">Get Listed</span>
            </CardTitle>
            <CardDescription className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Increase your visibility and connect with Michigan residents searching for certified CPL training. 
              Submit your business details below and our team will contact you with next steps.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-8 sm:p-12 pt-0">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="businessName" className="text-sm font-semibold">Business Name <span className="text-primary">*</span></Label>
                <Input
                  id="businessName"
                  name="businessName"
                  placeholder="e.g. Michigan Tactical Academy"
                  required
                  value={formData.businessName}
                  onChange={handleChange}
                  className="bg-muted/30 border-border focus:border-primary/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="websiteUrl" className="text-sm font-semibold">Website URL <span className="text-primary">*</span></Label>
                <Input
                  id="websiteUrl"
                  name="websiteUrl"
                  type="url"
                  placeholder="https://yourwebsite.com"
                  required
                  value={formData.websiteUrl}
                  onChange={handleChange}
                  className="bg-muted/30 border-border focus:border-primary/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="text-sm font-semibold">City / County / Location <span className="text-primary">*</span></Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g. Detroit, Wayne County"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="bg-muted/30 border-border focus:border-primary/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold">Contact Email <span className="text-primary">*</span></Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="contact@business.com"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-muted/30 border-border focus:border-primary/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-semibold">Phone Number (Optional)</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="(555) 000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                  className="bg-muted/30 border-border focus:border-primary/50 transition-all"
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="message" className="text-sm font-semibold">Message / Additional Details (Optional)</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us more about your classes or center..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="bg-muted/30 border-border focus:border-primary/50 transition-all resize-none"
                />
              </div>

              <div className="md:col-span-2 pt-4">
                {error && (
                  <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium animate-in fade-in slide-in-from-top-1">
                    {error}
                  </div>
                )}
                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={isSending}
                  className="w-full sm:w-auto px-10 h-12 text-base font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSending ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Request...
                    </>
                  ) : (
                    "Submit Listing Request"
                  )}
                </Button>
                <p className="mt-4 text-xs text-muted-foreground text-center sm:text-left">
                  <svg className="w-3 h-3 inline mr-1 mb-0.5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  We review all submissions to maintain quality and accuracy for our users.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
