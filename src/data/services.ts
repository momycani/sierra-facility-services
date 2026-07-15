export type Service = {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  features: string[];
};

export const featuredServices: Service[] = [
  {
    title: "Preventive Maintenance",
    description:
      "Planned facility care that helps protect building systems, reduce disruptions, and extend the life of your property.",
    image: "/images/service-maintenance.jpg",
    imageAlt:
      "Facility maintenance technicians working from an elevated platform",
    features: [
      "Routine service scheduling",
      "Exterior and common-area care",
      "Maintenance documentation",
    ],
  },
  {
    title: "Property Inspections",
    description:
      "Thorough site reviews with organized findings, clear priorities, and practical recommendations for corrective action.",
    image: "/images/service-inspections.jpg",
    imageAlt:
      "Building inspector wearing safety equipment and holding a clipboard",
    features: [
      "Interior and exterior reviews",
      "Photographic documentation",
      "Priority follow-up tracking",
    ],
  },
  {
    title: "Commercial Repairs",
    description:
      "Responsive coordination for everyday repairs, tenant improvements, and facility issues that require prompt attention.",
    image: "/images/service-repairs.jpg",
    imageAlt:
      "Commercial renovation technician completing an interior repair",
    features: [
      "General building repairs",
      "Vendor and technician coordination",
      "Completion verification",
    ],
  },
];

export const supportServices: Service[] = [
  {
    title: "Exterior Property Care",
    description:
      "Ongoing attention to building exteriors, walkways, common areas, signage, lighting, and visible property conditions.",
    features: [
      "Exterior condition reviews",
      "Lighting and signage checks",
      "Common-area follow-up",
    ],
  },
  {
    title: "Vendor Coordination",
    description:
      "Organized scheduling and communication with specialty vendors, contractors, property teams, and occupants.",
    features: [
      "Scope and schedule coordination",
      "Access and tenant communication",
      "Status and completion updates",
    ],
  },
  {
    title: "Project Closeout Support",
    description:
      "Structured follow-through for inspections, outstanding items, documentation, approvals, and final handoff.",
    features: [
      "Punch-list tracking",
      "Document collection",
      "Final completion verification",
    ],
  },
];