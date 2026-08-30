'use client';

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle, Logo } from "@/components/ui/hero-section-9";
import { Footer4Col } from "@/components/ui/footer-column";
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Search,
  CheckCircle,
  Sparkles,
  ArrowRight,
  X,
  UploadCloud,
  Send,
  Building2,
  Users,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Job, fallbackJobs } from "@/lib/recruitment-api";

export default function CareersPage() {
  const [jobs, setJobs] = React.useState<Job[]>(fallbackJobs);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedDept, setSelectedDept] = React.useState("All");
  const [selectedJob, setSelectedJob] = React.useState<Job | null>(null);
  const [applySuccess, setApplySuccess] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  // Form State
  const [formState, setFormState] = React.useState({
    fullName: "",
    email: "",
    phone: "",
    linkedIn: "",
    experienceYears: "2",
    coverNote: "",
  });

  // Fetch live jobs from recruitment system API
  React.useEffect(() => {
    async function loadJobs() {
      try {
        const res = await fetch("/api/jobs");
        const json = await res.json();
        if (json && json.jobs && json.jobs.length > 0) {
          setJobs(json.jobs);
        }
      } catch (err) {
        console.error("Failed to load jobs from recruitment API, using fallback", err);
      } finally {
        setLoading(false);
      }
    }
    loadJobs();
  }, []);

  // Filter departments dynamically
  const departments = ["All", ...Array.from(new Set(jobs.map((j) => j.department)))];

  // Filtered jobs based on search & department
  const filteredJobs = jobs.filter((job) => {
    const matchesDept = selectedDept === "All" || job.department === selectedDept;
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setApplySuccess(true);
      setTimeout(() => {
        setApplySuccess(false);
        setSelectedJob(null);
        setFormState({
          fullName: "",
          email: "",
          phone: "",
          linkedIn: "",
          experienceYears: "2",
          coverNote: "",
        });
      }, 2500);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-background text-foreground">
      {/* Header / Nav */}
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="m-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="/#services" className="text-muted-foreground hover:text-foreground transition-colors">
              Services
            </Link>
            <Link href="/careers" className="text-primary font-semibold transition-colors">
              Careers
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button asChild size="sm">
              <Link href="#openings">View Openings</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Careers Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24 border-b border-border/40">
          {/* Ambient Lighting */}
          <div
            aria-hidden
            className="z-0 absolute inset-0 pointer-events-none opacity-40 contain-strict"
          >
            <div className="w-[35rem] h-[50rem] -translate-y-40 absolute left-1/4 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(220,90%,60%,.15)_0,transparent_70%)]" />
            <div className="w-[30rem] h-[40rem] absolute right-1/4 top-10 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(160,90%,50%,.12)_0,transparent_70%)]" />
          </div>

          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-6">
              <Sparkles className="size-3.5" />
              We Are Hiring
            </div>

            <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Build the future of technology with us
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Join a team of driven engineers, QA testers, and product designers. We work on cutting-edge systems with great culture and global impact.
            </p>

            {/* Quick Stats Banner */}
            <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
              <div className="rounded-2xl border border-border/60 bg-card/60 p-5 backdrop-blur-md shadow-xs">
                <Users className="size-6 text-primary mb-2 mx-auto sm:mx-0" />
                <div className="text-2xl font-bold text-foreground">50+</div>
                <div className="text-xs text-muted-foreground">Team Members</div>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card/60 p-5 backdrop-blur-md shadow-xs">
                <Building2 className="size-6 text-blue-500 mb-2 mx-auto sm:mx-0" />
                <div className="text-2xl font-bold text-foreground">Remote-First</div>
                <div className="text-xs text-muted-foreground">Flexible Culture</div>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card/60 p-5 backdrop-blur-md shadow-xs">
                <TrendingUp className="size-6 text-emerald-500 mb-2 mx-auto sm:mx-0" />
                <div className="text-2xl font-bold text-foreground">Top 1%</div>
                <div className="text-xs text-muted-foreground">Engineering Talent</div>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card/60 p-5 backdrop-blur-md shadow-xs">
                <ShieldCheck className="size-6 text-purple-500 mb-2 mx-auto sm:mx-0" />
                <div className="text-2xl font-bold text-foreground">100%</div>
                <div className="text-xs text-muted-foreground">Healthcare & Perks</div>
              </div>
            </div>
          </div>
        </section>

        {/* Job Listings Section */}
        <section id="openings" className="py-20 lg:py-28 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Open Positions
              </h2>
              <p className="text-muted-foreground mt-2">
                Showing {filteredJobs.length} active opportunities across our engineering and product teams.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search job title, skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-border/80 bg-card pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
              />
            </div>
          </div>

          {/* Department Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedDept === dept
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/40"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Jobs Grid */}
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block size-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent" />
              <p className="mt-4 text-muted-foreground text-sm">Loading available opportunities...</p>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="text-center py-20 rounded-3xl border border-dashed border-border bg-card/40 p-8">
              <Briefcase className="size-12 text-muted-foreground/50 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-foreground">No matching positions found</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Try searching for a different keyword or select another department.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-6"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedDept("All");
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="group relative flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs transition-all duration-300 hover:shadow-xl hover:border-primary/50 hover:-translate-y-1"
                >
                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="rounded-full bg-primary/10 text-primary border border-primary/20 px-3 py-1 text-xs font-semibold">
                        {job.department}
                      </span>
                      <span className="rounded-full bg-muted text-muted-foreground px-3 py-1 text-xs font-medium">
                        {job.type}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {job.title}
                    </h3>

                    {/* Metadata */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="size-3.5 text-primary/70" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="size-3.5 text-primary/70" />
                        {job.experience}
                      </div>
                      {job.salary && (
                        <div className="flex items-center gap-1.5 text-foreground font-semibold">
                          <DollarSign className="size-3.5 text-emerald-500" />
                          {job.salary}
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {job.description}
                    </p>

                    {/* Skills pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {job.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg bg-background border border-border/60 px-2.5 py-1 text-[11px] font-medium text-foreground/80 shadow-2xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-8 pt-6 border-t border-border/60 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Posted {job.postedDate}
                    </span>

                    <Button
                      size="sm"
                      onClick={() => setSelectedJob(job)}
                      className="gap-2 shadow-sm"
                    >
                      Apply Now
                      <ArrowRight className="size-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Job Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            {/* Close Button */}
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute right-5 top-5 rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <X className="size-5" />
            </button>

            {applySuccess ? (
              <div className="text-center py-10">
                <div className="size-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
                  <CheckCircle className="size-8" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Application Received!</h3>
                <p className="mt-2 text-muted-foreground text-sm max-w-sm mx-auto">
                  Thank you for applying for <strong>{selectedJob.title}</strong>. Our recruitment team will review your profile and reach out shortly.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <span className="rounded-full bg-primary/10 text-primary border border-primary/20 px-3 py-1 text-xs font-semibold">
                    {selectedJob.department}
                  </span>
                  <h3 className="text-2xl font-bold text-foreground mt-2">
                    Apply for {selectedJob.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {selectedJob.location} • {selectedJob.type}
                  </p>
                </div>

                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+92 300 1234567"
                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      LinkedIn / Portfolio URL
                    </label>
                    <input
                      type="url"
                      value={formState.linkedIn}
                      onChange={(e) => setFormState({ ...formState, linkedIn: e.target.value })}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Resume / CV (PDF, DOCX) *
                    </label>
                    <div className="border border-dashed border-border rounded-xl p-4 text-center hover:bg-muted/30 cursor-pointer transition-colors">
                      <UploadCloud className="size-6 text-primary mx-auto mb-1" />
                      <span className="text-xs font-medium text-foreground">Click to upload resume</span>
                      <span className="block text-[10px] text-muted-foreground mt-0.5">Max size: 10MB</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Cover Note / Why you are a great fit
                    </label>
                    <textarea
                      rows={3}
                      value={formState.coverNote}
                      onChange={(e) => setFormState({ ...formState, coverNote: e.target.value })}
                      placeholder="Share a brief overview of your background..."
                      className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedJob(null)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      size="sm"
                      disabled={submitting}
                      className="gap-2"
                    >
                      {submitting ? "Submitting..." : "Submit Application"}
                      <Send className="size-3.5" />
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer4Col />
    </div>
  );
}
