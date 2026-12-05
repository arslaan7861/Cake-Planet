import React from "react";

/**
 * Structured Schema.org SoftwareApplication JSON-LD script for KoreOS SEO.
 */
export function JsonLdSoftware() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "KoreOS",
    "operatingSystem": "Web, Cloud, Self-Hosted",
    "applicationCategory": "BusinessApplication",
    "description":
      "KoreOS is the intelligent operating system for business entities powered by the Orca autonomous executive agent, schema-agnostic entity modeling, and Model Context Protocol (MCP) integrations.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
    },
    "featureList": [
      "Schema-Agnostic Relational Entity Engine",
      "Orca Autonomous Executive Multi-Agent Supervisor",
      "Conversational Ambiguity Resolution and Confirmation Gates",
      "Native Model Context Protocol (MCP) Gmail & Calendar Connectors",
      "Zero-Setup Dynamic Business Intelligence Dashboards",
      "Streaming-First Redis SSE Event Architecture",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
