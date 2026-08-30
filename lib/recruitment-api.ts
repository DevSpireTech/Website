export interface Job {
  id: number | string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salary?: string;
  postedDate: string;
  description: string;
  skills: string[];
  client?: string;
  applyUrl?: string;
}

// Fallback initial jobs data if API is offline
export const fallbackJobs: Job[] = [
  {
    id: 1,
    title: "Senior Full-Stack Next.js / .NET Engineer",
    department: "Engineering",
    location: "Remote / Islamabad",
    type: "Full-time",
    experience: "3 - 5 Years",
    salary: "$1,500 - $3,000 / mo",
    postedDate: "2 days ago",
    description:
      "Looking for a Senior Full-Stack developer proficient in React, Next.js 14+, TypeScript, and C# .NET Core web APIs. You will design scalable microservices and user-facing features.",
    skills: ["Next.js", "React", "TypeScript", ".NET Core", "C#", "SQL Server"],
  },
  {
    id: 2,
    title: "Lead QA Automation Engineer",
    department: "Quality Assurance",
    location: "Remote / Lahore",
    type: "Full-time",
    experience: "4+ Years",
    salary: "$1,200 - $2,500 / mo",
    postedDate: "Just now",
    description:
      "Join our core QA team to architect automated testing frameworks using Playwright, Cypress, and Selenium with CI/CD GitHub Actions integration.",
    skills: ["QA Automation", "Playwright", "Cypress", "Selenium", "CI/CD", "TypeScript"],
  },
  {
    id: 3,
    title: "UI/UX & Design Systems Lead",
    department: "Product Design",
    location: "Hybrid / Karachi",
    type: "Full-time",
    experience: "3+ Years",
    salary: "Competitive",
    postedDate: "3 days ago",
    description:
      "Shape the design language for our flagship digital products. You will create responsive design systems, interactive prototypes, and collaborate closely with frontend engineers.",
    skills: ["Figma", "Design Systems", "UI/UX", "Tailwind CSS", "Prototyping"],
  },
  {
    id: 4,
    title: "DevOps & Cloud Infrastructure Specialist",
    department: "DevOps & Cloud",
    location: "Remote",
    type: "Full-time",
    experience: "3 - 6 Years",
    salary: "$2,000 - $3,500 / mo",
    postedDate: "1 week ago",
    description:
      "Responsible for building and scaling Kubernetes clusters, Dockerized workloads, automated deployment pipelines, and cloud monitoring.",
    skills: ["Docker", "Kubernetes", "AWS", "Azure", "Terraform", "GitHub Actions"],
  },
  {
    id: 5,
    title: "Junior React / Frontend Developer",
    department: "Engineering",
    location: "Remote / Islamabad",
    type: "Full-time",
    experience: "1 - 2 Years",
    salary: "$600 - $1,000 / mo",
    postedDate: "4 days ago",
    description:
      "Great opportunity for early-career developers passionate about modern React, Tailwind CSS, TypeScript, and clean responsive UI development.",
    skills: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5/CSS3"],
  },
];

const RECRUITMENT_API_URL =
  process.env.NEXT_PUBLIC_RECRUITMENT_API_URL || "http://localhost:5000/api";

export async function fetchPublishedJobs(): Promise<Job[]> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const response = await fetch(`${RECRUITMENT_API_URL}/FindJob/SearchJob`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        PageIndex: 1,
        PageSize: 50,
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return fallbackJobs;
    }

    const json = await response.json();

    if (json && json.data && Array.isArray(json.data.Candidates)) {
      return json.data.Candidates.map((item: any) => ({
        id: item.Id || item.id,
        title: item.JobTitle || item.title || "Software Engineer",
        department: item.Department || item.department || "Engineering",
        location: item.City || item.location || "Remote",
        type: item.JobType || item.jobType || "Full-time",
        experience:
          item.MinExp && item.MaxExp
            ? `${item.MinExp} - ${item.MaxExp} Years`
            : "2+ Years",
        salary:
          item.IsReqSalaryRangeToShow && item.MinSalary && item.MaxSalary
            ? `$${item.MinSalary} - $${item.MaxSalary}`
            : undefined,
        postedDate: item.PublishPostDate
          ? new Date(item.PublishPostDate).toLocaleDateString()
          : "Recently",
        description:
          item.JobDescription ||
          item.description ||
          "Join our high-performing team and work on impactful software solutions.",
        skills: item.SkillsText
          ? item.SkillsText.split(",").map((s: string) => s.trim())
          : ["React", "TypeScript", ".NET"],
      }));
    }

    return fallbackJobs;
  } catch (err) {
    // Return fallback jobs if recruitment API is not running locally
    return fallbackJobs;
  }
}

