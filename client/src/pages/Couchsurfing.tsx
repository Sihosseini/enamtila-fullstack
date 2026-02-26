import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Home, Plane, Heart, Globe, Users, Calendar } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const principles = [
  {
    icon: Heart,
    title: "Radical Hospitality",
    description: "Open your home to traveling artists without expectation of payment",
  },
  {
    icon: Globe,
    title: "No Borders",
    description: "Artists move freely across the network, regardless of nationality or visa status",
  },
  {
    icon: Users,
    title: "Mutual Aid",
    description: "Today's guest is tomorrow's host—we take care of each other",
  },
];

export default function Couchsurfing() {
  const [hostForm, setHostForm] = useState({
    name: "",
    email: "",
    city: "",
    spaces: "",
    availability: "",
    about: "",
  });

  const [travelerForm, setTravelerForm] = useState({
    name: "",
    email: "",
    destination: "",
    dates: "",
    practice: "",
    message: "",
  });

  const handleHostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for offering to host! We'll add you to our network.");
    setHostForm({ name: "", email: "", city: "", spaces: "", availability: "", about: "" });
  };

  const handleTravelerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Request received! We'll connect you with hosts in your destination.");
    setTravelerForm({ name: "", email: "", destination: "", dates: "", practice: "", message: "" });
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-primary">
            Artist Couchsurfing
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A global network of homes open to traveling artists, healers, and cultural workers
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Principles */}
        <div className="grid md:grid-cols-3 gap-6">
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <Card
                key={principle.title}
                className="bg-card/50 backdrop-blur border-primary/20 text-center"
              >
                <CardHeader>
                  <Icon className="w-10 h-10 text-primary mx-auto mb-3" />
                  <CardTitle className="text-xl">{principle.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80">{principle.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Forms */}
        <Tabs defaultValue="host" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="host" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              Offer Hosting
            </TabsTrigger>
            <TabsTrigger value="travel" className="flex items-center gap-2">
              <Plane className="w-4 h-4" />
              Request Stay
            </TabsTrigger>
          </TabsList>

          {/* Host Form */}
          <TabsContent value="host">
            <Card className="bg-card/50 backdrop-blur border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Become a Host</CardTitle>
                <CardDescription className="text-base">
                  Open your home to traveling artists and cultural workers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleHostSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="host-name">Name *</Label>
                      <Input
                        id="host-name"
                        value={hostForm.name}
                        onChange={(e) => setHostForm({ ...hostForm, name: e.target.value })}
                        required
                        placeholder="Your name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="host-email">Email *</Label>
                      <Input
                        id="host-email"
                        type="email"
                        value={hostForm.email}
                        onChange={(e) => setHostForm({ ...hostForm, email: e.target.value })}
                        required
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="host-city">City & Country *</Label>
                    <Input
                      id="host-city"
                      value={hostForm.city}
                      onChange={(e) => setHostForm({ ...hostForm, city: e.target.value })}
                      required
                      placeholder="e.g., Berlin, Germany"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="host-spaces">What can you offer? *</Label>
                    <Input
                      id="host-spaces"
                      value={hostForm.spaces}
                      onChange={(e) => setHostForm({ ...hostForm, spaces: e.target.value })}
                      required
                      placeholder="e.g., Private room, shared space, couch, floor space"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="host-availability">Availability</Label>
                    <Input
                      id="host-availability"
                      value={hostForm.availability}
                      onChange={(e) => setHostForm({ ...hostForm, availability: e.target.value })}
                      placeholder="e.g., Year-round, Summer only, Weekends"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="host-about">About your space & household</Label>
                    <Textarea
                      id="host-about"
                      value={hostForm.about}
                      onChange={(e) => setHostForm({ ...hostForm, about: e.target.value })}
                      placeholder="Tell us about your home, who lives there, house rules, accessibility, pets, etc."
                      rows={5}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                    <Home className="w-5 h-5 mr-2" />
                    Join as Host
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Traveler Form */}
          <TabsContent value="travel">
            <Card className="bg-card/50 backdrop-blur border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Request Accommodation</CardTitle>
                <CardDescription className="text-base">
                  Find a host in your destination city
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleTravelerSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="traveler-name">Name *</Label>
                      <Input
                        id="traveler-name"
                        value={travelerForm.name}
                        onChange={(e) => setTravelerForm({ ...travelerForm, name: e.target.value })}
                        required
                        placeholder="Your name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="traveler-email">Email *</Label>
                      <Input
                        id="traveler-email"
                        type="email"
                        value={travelerForm.email}
                        onChange={(e) => setTravelerForm({ ...travelerForm, email: e.target.value })}
                        required
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="traveler-destination">Destination City *</Label>
                    <Input
                      id="traveler-destination"
                      value={travelerForm.destination}
                      onChange={(e) => setTravelerForm({ ...travelerForm, destination: e.target.value })}
                      required
                      placeholder="Where are you traveling?"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="traveler-dates">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Travel Dates *
                    </Label>
                    <Input
                      id="traveler-dates"
                      value={travelerForm.dates}
                      onChange={(e) => setTravelerForm({ ...travelerForm, dates: e.target.value })}
                      required
                      placeholder="e.g., March 15-22, 2026"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="traveler-practice">Your Practice *</Label>
                    <Input
                      id="traveler-practice"
                      value={travelerForm.practice}
                      onChange={(e) => setTravelerForm({ ...travelerForm, practice: e.target.value })}
                      required
                      placeholder="e.g., Painter, Musician, Healer, Writer"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="traveler-message">Message to Hosts</Label>
                    <Textarea
                      id="traveler-message"
                      value={travelerForm.message}
                      onChange={(e) => setTravelerForm({ ...travelerForm, message: e.target.value })}
                      placeholder="Tell potential hosts about yourself, your work, and why you're traveling"
                      rows={5}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                    <Plane className="w-5 h-5 mr-2" />
                    Request Accommodation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Info Section */}
        <Card className="bg-card/30 backdrop-blur border-primary/20">
          <CardContent className="p-8 space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              How It Works
            </h3>
            
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">For Hosts:</strong> You offer space in your
                home—whether a private room, shared space, or even floor space with a sleeping
                bag. There's no expectation of payment. You're opening your door because you
                believe in supporting artists and cultural workers.
              </p>
              
              <p>
                <strong className="text-foreground">For Travelers:</strong> You submit a request
                with your dates and destination. We connect you with hosts in our network. You're
                expected to be respectful, clean up after yourself, and contribute to the household
                however you can (cooking, sharing skills, helping with projects).
              </p>
              
              <p>
                <strong className="text-foreground">Trust & Safety:</strong> This is a
                community-based system built on trust. We don't do background checks or
                verification—we rely on references within the network. If someone violates trust,
                they're removed.
              </p>
              
              <p>
                <strong className="text-foreground">Not Airbnb:</strong> This isn't transactional.
                You're not a customer, and hosts aren't service providers. You're both part of a
                mutual aid network. Today's guest might host you next year.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center space-y-4 py-8">
          <h2 className="text-3xl font-bold text-foreground">
            Questions?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Reach out to our community coordinators or join our forums to connect with other hosts
            and travelers.
          </p>
          <Button variant="outline" size="lg" className="border-primary hover:bg-primary/10">
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}
