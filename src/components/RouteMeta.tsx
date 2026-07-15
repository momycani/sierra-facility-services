import { useEffect } from "react";
import { useLocation } from "react-router";

type PageMeta = {
  title: string;
  description: string;
};

const pageMeta: Record<string, PageMeta> = {
  "/": {
    title: "Sierra Facility Services | Northern Nevada",
    description:
      "Commercial maintenance, repairs, inspections, vendor coordination, and project support throughout Northern Nevada.",
  },
  "/services": {
    title: "Commercial Facility Services | Sierra Facility Services",
    description:
      "Explore preventive maintenance, commercial repairs, inspections, vendor coordination, and project closeout support.",
  },
  "/projects": {
    title: "Commercial Facility Projects | Sierra Facility Services",
    description:
      "View commercial maintenance, repair, inspection, and property-improvement projects completed throughout Northern Nevada.",
  },
  "/about": {
    title: "About Sierra Facility Services | Northern Nevada",
    description:
      "Learn how Sierra Facility Services provides responsive, organized, and accountable commercial property support.",
  },
  "/safety": {
    title: "Safety and Site Awareness | Sierra Facility Services",
    description:
      "Learn about Sierra Facility Services' approach to planning, communication, site awareness, and documented follow-through.",
  },
  "/contact": {
    title: "Request a Quote | Sierra Facility Services",
    description:
      "Request commercial facility maintenance, repairs, inspections, vendor coordination, or project support in Northern Nevada.",
  },
};

function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = pageMeta[pathname] ?? {
      title: "Page Not Found | Sierra Facility Services",
      description:
        "The requested Sierra Facility Services page could not be found.",
    };

    document.title = meta.title;

    const descriptionTag = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );

    if (descriptionTag) {
      descriptionTag.content = meta.description;
    }
  }, [pathname]);

  return null;
}

export default RouteMeta;