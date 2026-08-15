import { site } from "@/content/site";
import { education } from "@/content/experience";

/**
 * Person structured data. This is what lets search engines associate the name
 * "Soham Das" with this site, the GitHub/LinkedIn profiles, and the job title —
 * useful when a recruiter searches the name after seeing it on a CV.
 *
 * The email is deliberately omitted: including it here would put a contiguous
 * address back into the served HTML, undoing the EmailLink obfuscation.
 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: `${site.url}${site.photo}`,
    jobTitle: site.role,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.school,
    },
    sameAs: [site.links.github, site.links.linkedin, site.links.x],
    knowsAbout: [
      "Machine Learning",
      "Artificial Intelligence",
      "Data Science",
      "Retrieval-Augmented Generation",
      "MLOps",
      "PySpark",
      "Multi-Agent Systems",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
