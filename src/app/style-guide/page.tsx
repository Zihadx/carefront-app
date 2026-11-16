"use client";

import * as React from "react";
import { Calendar, Inbox, MoreVertical, Sparkles } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

const colorGroups: { label: string; swatches: { name: string; varName: string; hex: string }[] }[] = [
  {
    label: "Base",
    swatches: [
      { name: "Ivory", varName: "--cf-ivory", hex: "#FAF6EF" },
      { name: "Cream", varName: "--cf-cream", hex: "#F3EDE0" },
      { name: "Stone", varName: "--cf-stone", hex: "#E8E0D0" },
      { name: "Warm Gray", varName: "--cf-warm-gray", hex: "#948C7E" },
      { name: "Charcoal", varName: "--cf-charcoal", hex: "#23201B" },
    ],
  },
  {
    label: "Supporting",
    swatches: [
      { name: "Sage (Accent)", varName: "--cf-sage", hex: "#6B7A5E" },
      { name: "Sage Deep", varName: "--cf-sage-deep", hex: "#4F5C44" },
      { name: "Taupe", varName: "--cf-taupe", hex: "#A8927B" },
      { name: "Champagne", varName: "--cf-champagne", hex: "#D9C79E" },
      { name: "Sand", varName: "--cf-sand", hex: "#EFE3CC" },
    ],
  },
  {
    label: "Semantic",
    swatches: [
      { name: "Success", varName: "--success", hex: "#3F6B4A" },
      { name: "Warning", varName: "--warning", hex: "#A97728" },
      { name: "Danger", varName: "--danger", hex: "#B23B2E" },
      { name: "Info", varName: "--info", hex: "#4C6C7A" },
    ],
  },
];

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-14">
      <div className="mb-8 flex flex-col gap-1.5">
        <Heading size="lg" as="h2">
          {title}
        </Heading>
        {description && <Text tone="muted">{description}</Text>}
      </div>
      {children}
    </section>
  );
}

export default function StyleGuidePage() {
  return (
    <TooltipProvider delayDuration={200}>
      <main>
        {/* Hero */}
        <div className="border-b border-border bg-surface py-20">
          <Container>
            <p className="mb-4 text-sm font-medium text-muted-foreground">
              CareFront Design System
            </p>
            <Display size="xl" as="h1">
              A calm, editorial system for a premium digital front door.
            </Display>
            <Text size="lg" tone="muted" className="mt-5 max-w-2xl">
              Warm ivory and charcoal tones, sage as the signature accent, a
              soft editorial serif for display moments, and a restrained
              component set — built to support any private-healthcare
              specialty without looking assembled from a generic kit.
            </Text>
          </Container>
        </div>

        <Container>
          {/* Color */}
          <Section
            title="Color"
            description="Semantic tokens sit on top of a restrained base palette. Every color below is a CSS variable — practices can override the accent without touching anything else."
          >
            <div className="flex flex-col gap-10">
              {colorGroups.map((group) => (
                <div key={group.label}>
                  <Text size="sm" tone="muted" weight="medium" className="mb-3">
                    {group.label}
                  </Text>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {group.swatches.map((s) => (
                      <div key={s.name}>
                        <div
                          className="mb-2 h-16 rounded-md border border-border"
                          style={{ background: s.hex }}
                        />
                        <Text size="sm" weight="medium">
                          {s.name}
                        </Text>
                        <Text size="xs" tone="muted">
                          {s.hex}
                        </Text>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Separator />

          {/* Dark surface */}
          <Section
            title="Dark surfaces"
            description="Used sparingly for navigation, footers, and premium emphasis sections — not a site-wide dark mode."
          >
            <div data-surface="dark" className="rounded-lg p-10">
              <Heading size="lg" className="mb-2">
                Premium feature section
              </Heading>
              <Text tone="muted" className="max-w-md">
                On a dark surface, the accent token flips to champagne so
                interactive elements stay legible and distinct from the sage
                accent used on light surfaces.
              </Text>
              <Button className="mt-5">Book Consultation</Button>
            </div>
          </Section>

          <Separator />

          {/* Typography */}
          <Section
            title="Typography"
            description="Fraunces (soft, variable) for editorial display moments. Plus Jakarta Sans for navigation, body, forms, dashboards, and controls."
          >
            <div className="flex flex-col gap-6">
              <Display size="2xl">Better care starts with a clearer next step.</Display>
              <Display size="lg" weight="regular">
                An editorial voice for major moments.
              </Display>
              <Heading size="xl">Section heading — Heading / xl</Heading>
              <Heading size="lg">Section heading — Heading / lg</Heading>
              <Heading size="md">Card or module heading — Heading / md</Heading>
              <Text size="lg">
                Body / lg — used for lead paragraphs beneath a headline, set with
                generous line height for editorial reading comfort.
              </Text>
              <Text size="md">
                Body / md — the default body size for most interface and marketing copy.
              </Text>
              <Text size="sm" tone="muted">
                Body / sm — secondary detail, captions, helper text under form fields.
              </Text>
            </div>
          </Section>

          <Separator />

          {/* Buttons */}
          <Section title="Buttons" description="Five variants, three sizes, and a loading state.">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Book Consultation</Button>
                <Button variant="secondary">Explore Care</Button>
                <Button variant="outline">Compare Options</Button>
                <Button variant="ghost">Ask a Question</Button>
                <Button variant="link">View all services</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button loading>Submitting</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>
          </Section>

          <Separator />

          {/* Forms */}
          <Section title="Form controls">
            <div className="grid max-w-xl gap-5">
              <div className="grid gap-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" placeholder="Jordan Ellis" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="service">Service interest</Label>
                <Select>
                  <SelectTrigger id="service">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="veneers">Veneers</SelectItem>
                    <SelectItem value="invisalign">Invisalign</SelectItem>
                    <SelectItem value="implants">Dental Implants</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="notes">Anything we should know?</Label>
                <Textarea id="notes" placeholder="Optional context for the care team" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="notes-invalid">Email (invalid state)</Label>
                <Input id="notes-invalid" invalid defaultValue="not-an-email" />
                <Text size="xs" tone="danger">
                  Enter a valid email address.
                </Text>
              </div>
            </div>
          </Section>

          <Separator />

          {/* Badges */}
          <Section title="Badges">
            <div className="flex flex-wrap gap-2.5">
              <Badge variant="neutral">Consultation</Badge>
              <Badge variant="accent">Recommended</Badge>
              <Badge variant="success">Booked</Badge>
              <Badge variant="warning">Follow-up due</Badge>
              <Badge variant="danger">No-show</Badge>
              <Badge variant="info">Virtual</Badge>
              <Badge variant="outline">New Patient</Badge>
            </div>
          </Section>

          <Separator />

          {/* Cards */}
          <Section
            title="Cards"
            description="Reserved for genuinely comparable, discrete units — not a default section wrapper."
          >
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Invisalign</CardTitle>
                  <CardDescription>Clear aligners, custom-fit to your smile.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Text size="sm" tone="muted">
                    Typically 6–18 months. Consultation required to confirm suitability.
                  </Text>
                </CardContent>
                <CardFooter>
                  <Button size="sm">Book Consultation</Button>
                  <Button size="sm" variant="ghost">
                    Learn more
                  </Button>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Dr. Amara Voss</CardTitle>
                  <CardDescription>Prosthodontist · 14 years experience</CardDescription>
                </CardHeader>
                <CardContent>
                  <Text size="sm" tone="muted">
                    Specializes in full-arch restorations and implant-supported dentures.
                  </Text>
                </CardContent>
                <CardFooter>
                  <Button size="sm" variant="outline">
                    View Profile
                  </Button>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Membership Plan</CardTitle>
                  <CardDescription>For patients without insurance.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Text size="sm" tone="muted">
                    Two cleanings, one exam, and a discount on further treatment each year.
                  </Text>
                </CardContent>
                <CardFooter>
                  <Button size="sm" variant="secondary">
                    Explore Financing
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </Section>

          <Separator />

          {/* Tabs */}
          <Section title="Tabs">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="process">How It Works</TabsTrigger>
                <TabsTrigger value="pricing">Investment</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <Text tone="muted">
                  A calm overview of the service, written for someone who has
                  never had this treatment before.
                </Text>
              </TabsContent>
              <TabsContent value="process">
                <Text tone="muted">Step-by-step explanation of what a visit involves.</Text>
              </TabsContent>
              <TabsContent value="pricing">
                <Text tone="muted">Starting investment and financing options.</Text>
              </TabsContent>
            </Tabs>
          </Section>

          <Separator />

          {/* Dialog, Dropdown, Tooltip */}
          <Section title="Overlays" description="Dialog, dropdown menu, and tooltip.">
            <div className="flex flex-wrap items-center gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary">Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Request a consultation</DialogTitle>
                    <DialogDescription>
                      A member of the care team will reach out to confirm your
                      appointment details.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="ghost">Cancel</Button>
                    </DialogClose>
                    <Button>Confirm Request</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <MoreVertical className="size-4" aria-hidden="true" />
                    Actions
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Lead actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Calendar className="size-4" aria-hidden="true" />
                    Schedule follow-up
                  </DropdownMenuItem>
                  <DropdownMenuItem>Mark as contacted</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-danger">Close lead</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost">
                    <Sparkles className="size-4" aria-hidden="true" />
                    AI Qualified
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Engagement score generated from on-site behavior.</TooltipContent>
              </Tooltip>
            </div>
          </Section>

          <Separator />

          {/* Table */}
          <Section title="Table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lead</TableHead>
                  <TableHead>Service Interest</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Intent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Priya Nandakumar</TableCell>
                  <TableCell>Dental Implants</TableCell>
                  <TableCell>
                    <Badge variant="accent">AI Qualified</Badge>
                  </TableCell>
                  <TableCell>92 / 100</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Marcus Webb</TableCell>
                  <TableCell>Invisalign</TableCell>
                  <TableCell>
                    <Badge variant="warning">Follow-up Due</Badge>
                  </TableCell>
                  <TableCell>68 / 100</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Elena Fischer</TableCell>
                  <TableCell>Whitening</TableCell>
                  <TableCell>
                    <Badge variant="success">Booked</Badge>
                  </TableCell>
                  <TableCell>81 / 100</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Section>

          <Separator />

          {/* Skeleton + Empty state */}
          <Section title="Loading & empty states">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <Text size="sm" tone="muted" weight="medium" className="mb-3">
                  Skeleton
                </Text>
                <div className="flex flex-col gap-2.5">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-24 w-full" />
                </div>
              </div>
              <div>
                <Text size="sm" tone="muted" weight="medium" className="mb-3">
                  Empty state
                </Text>
                <EmptyState
                  icon={Inbox}
                  title="No follow-ups due today."
                  description="New follow-ups will appear here as they come due."
                  action={
                    <Button size="sm" variant="secondary">
                      View all leads
                    </Button>
                  }
                />
              </div>
            </div>
          </Section>
        </Container>
      </main>
    </TooltipProvider>
  );
}
