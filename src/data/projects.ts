export type ProjectCategory =
  | "Maintenance"
  | "Repairs"
  | "Inspections"
  | "Improvements";

export type Project = {
  title: string;
  location: string;
  propertyType: string;
  category: ProjectCategory;
  image: string;
  imageAlt: string;
  description: string;
  result: string;
};

export const projects: Project[] = [
  {
    title: "Retail Exterior Restoration",
    location: "Reno, Nevada",
    propertyType: "Multi-Tenant Retail",
    category: "Repairs",
    image: "/images/featured-project.jpg",
    imageAlt:
      "Maintenance technicians repairing the exterior of a commercial building",
    description:
      "Coordinated façade repairs, surface preparation, painting, access equipment, inspections, and tenant communication.",
    result:
      "Completed in 14 days while maintaining safe customer and tenant access.",
  },
  {
    title: "Corporate Office Refresh",
    location: "Sparks, Nevada",
    propertyType: "Professional Office",
    category: "Improvements",
    image: "/images/project-office.jpg",
    imageAlt: "Modern renovated commercial office meeting room",
    description:
      "Managed scheduling and closeout for interior finishes, lighting updates, furniture installation, and common-area improvements.",
    result:
      "Delivered before the scheduled employee return date with no open items.",
  },
  {
    title: "Preventive Maintenance Program",
    location: "Northern Nevada",
    propertyType: "Commercial Portfolio",
    category: "Maintenance",
    image: "/images/service-maintenance.jpg",
    imageAlt:
      "Facility maintenance technicians working from elevated equipment",
    description:
      "Developed recurring service schedules for exterior care, lighting, common areas, seasonal preparation, and property conditions.",
    result:
      "Reduced urgent repair requests and improved maintenance visibility.",
  },
  {
    title: "Multi-Site Property Inspections",
    location: "Reno and Carson City",
    propertyType: "Managed Properties",
    category: "Inspections",
    image: "/images/service-inspections.jpg",
    imageAlt:
      "Building inspector wearing safety equipment and holding a clipboard",
    description:
      "Completed coordinated inspections with photographic records, priority classifications, recommendations, and follow-up tracking.",
    result:
      "All six locations reviewed and documented within one service cycle.",
  },
  {
    title: "Tenant Improvement Coordination",
    location: "Reno, Nevada",
    propertyType: "Commercial Interior",
    category: "Improvements",
    image: "/images/project-renovation.jpg",
    imageAlt:
      "Workers completing renovation work inside a commercial building",
    description:
      "Coordinated contractor access, construction sequencing, property communication, progress updates, and final walkthrough items.",
    result:
      "Tenant space completed on schedule with an organized project handoff.",
  },
  {
    title: "Capital Repair Planning",
    location: "Sparks, Nevada",
    propertyType: "Industrial Facility",
    category: "Repairs",
    image: "/images/project-planning.jpg",
    imageAlt:
      "Two construction professionals reviewing project plans at a worksite",
    description:
      "Supported scope review, vendor coordination, scheduling, site access, documentation, and outstanding-item resolution.",
    result:
      "Provided leadership with a clear repair plan, schedule, and closeout record.",
  },
];