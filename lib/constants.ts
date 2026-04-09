import {
    BookOpen,
    BriefcaseBusiness,
    Building2,
    ChartColumnBig,
    CircleDollarSign,
    FileCheck2,
    Fingerprint,
    GraduationCap,
    Landmark,
    LibraryBig,
    ScanSearch,
    ShieldCheck,
    Sparkles,
    Users
} from "lucide-react";

export const navLinks = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Solutions", href: "/solutions" },
    { label: "Security", href: "/security" },
    { label: "Contact", href: "/contact" }
];

export const painPoints = [
    {
        title: "Tools That Never Sync",
        description: "Admissions, finance, and exams scattered across disconnected systems.",
        iconKey: "ScanSearch"
    },
    {
        title: "Manual Work Slows Teams",
        description: "Staff spend hours fixing spreadsheets instead of serving students.",
        iconKey: "BriefcaseBusiness"
    },
    {
        title: "No Single Source Of Truth",
        description: "Leadership cannot see real-time performance across departments.",
        iconKey: "ChartColumnBig"
    },
    {
        title: "Governance Risks Grow",
        description: "Weak auditability makes compliance, approvals, and accountability harder.",
        iconKey: "ShieldCheck"
    }
] as const;

export const solutionFlow = ["Students", "Exams", "Payments", "Reports", "Operations"];

export const coreModules = [
    {
        title: "Student Lifecycle",
        description: "From intake to graduation with structured records.",
        iconKey: "GraduationCap"
    },
    {
        title: "Exam Workflow",
        description: "Registration, marking, review, and result governance.",
        iconKey: "FileCheck2"
    },
    {
        title: "Finance Hub",
        description: "Unified fees, receipts, and revenue visibility.",
        iconKey: "CircleDollarSign"
    },
    {
        title: "Library Ops",
        description: "Digital resources and physical borrowing in one flow.",
        iconKey: "LibraryBig"
    },
    {
        title: "Membership And Events",
        description: "Manage member services, payments, and participation.",
        iconKey: "Users"
    },
    {
        title: "Executive Reporting",
        description: "Operational and financial signals in actionable dashboards.",
        iconKey: "Landmark"
    },
    {
        title: "Institution Admin",
        description: "Roles, settings, governance, and operational controls.",
        iconKey: "Building2"
    },
    {
        title: "Compliance Trail",
        description: "Activity logs and traceability for critical decisions.",
        iconKey: "Fingerprint"
    }
] as const;

export const portalCards = [
    {
        title: "Admin Portal",
        description: "Command center for institution-wide operations.",
        badge: "Operations"
    },
    {
        title: "Student Portal",
        description: "Self-service access to records, exams, and payments.",
        badge: "Experience"
    },
    {
        title: "Lecturer Portal",
        description: "Academic delivery, evaluations, and communication.",
        badge: "Academics"
    },
    {
        title: "Tutor Portal",
        description: "Workload visibility and teaching task execution.",
        badge: "Teaching"
    },
    {
        title: "Member Portal",
        description: "Membership journeys, payments, and service access.",
        badge: "Membership"
    }
];

export const differentiators = [
    "Advanced exam operations for re-checks, repeats, and compliance events.",
    "Finance workflows tied directly to academic and membership entities.",
    "Traceable operations through role-based permissions and audit history.",
    "Unified digital and physical resource management in one ecosystem."
];

export const featureSections = [
    {
        title: "Academic Operations",
        description: "Design programs, run batches, track cohorts, and manage learning structures.",
        iconKey: "BookOpen"
    },
    {
        title: "Exam And Quality Control",
        description: "Handle eligibility, marks, malpractice reviews, and outcomes with confidence.",
        iconKey: "FileCheck2"
    },
    {
        title: "Finance And Revenue",
        description: "Capture payments, issue receipts, and monitor institutional cashflow clearly.",
        iconKey: "CircleDollarSign"
    },
    {
        title: "Governance Toolkit",
        description: "Control users, permissions, policies, and backups from one secure layer.",
        iconKey: "ShieldCheck"
    }
] as const;

export const solutionSegments = [
    {
        title: "Universities",
        description: "Coordinate faculties, departments, exam boards, and finance units in one platform."
    },
    {
        title: "Professional Institutes",
        description: "Run intake-heavy programs with structured exams, payments, and compliance trails."
    },
    {
        title: "Training Centers",
        description: "Scale short-course delivery with smoother operations and reliable reporting."
    },
    {
        title: "Certification Bodies",
        description: "Manage candidate journeys, assessments, and member services with governance built in."
    }
];

export const securityPillars = [
    "Role-scoped access and permission control",
    "Detailed activity history for operational traceability",
    "Impersonation visibility for privileged oversight",
    "Reliable backup readiness and controlled system settings"
];

export const contactHighlights = [
    "Live product demo tailored to your institution",
    "Migration and onboarding roadmap",
    "Architecture and security walkthrough"
];

export const stats = [
    { label: "Operational domains unified", value: "12+" },
    { label: "Role-specific portal views", value: "5" },
    { label: "Implementation visibility", value: "End-to-end" }
];

export const trustLine = "Built by Apps Technologies (PVT) LTD for institutions that need speed, control, and confidence.";

export const ctaContent = {
    title: "Run your entire institution from one intelligent platform.",
    description: "See how your teams can move faster with cleaner workflows and real operational visibility.",
    primary: "Book Demo",
    secondary: "Learn More"
};

export const homeHero = {
    badge: "Unified Academic Operations Platform",
    title: "From admissions to convocation, execute everything in one place.",
    subtitle:
        "Replace fragmented tools with a single, modern operating layer for academics, exams, finance, and governance."
};

export const sparkleTag = {
    label: "Built for Complex Institutions",
    icon: Sparkles
};
