// Official starting points for finding information.
// These links are informational; they do not check eligibility.

export const supportLinks = [
  {
    id: "household",
    title: "Social welfare payments and household supports",
    description:
      "Find information about payments and supports from the Department of Social Protection.",
    url: "https://www.gov.ie/en/department-of-social-protection/",
    categories: ["household"],
  },
  {
    id: "medical",
    title: "Medical Card and GP Visit Card",
    description:
      "Find information about Medical Cards and GP Visit Cards from the HSE.",
    url: "https://www2.hse.ie/services/schemes-allowances/medical-cards/",
    categories: ["medical"],
  },
  {
    id: "disability",
    title: "Disability Allowance",
    description:
      "Find information about Disability Allowance from the Department of Social Protection.",
    url: "https://www.gov.ie/en/department-of-social-protection/services/disability-allowance/",
    categories: ["disability"],
  },
  {
    id: "general",
    title: "Social welfare information",
    description:
      "Browse Department of Social Protection services and information.",
    url: "https://www.gov.ie/en/department-of-social-protection/",
    categories: ["unsure"],
  },
];

// Pass the selected support values, for example:
// getResults(["medical", "household"])
export function getResults(selectedSupport = []) {
  const selected = new Set(selectedSupport);

  // "Not sure" shows the general starting point.
  if (selected.has("unsure") || selected.size === 0) {
    return supportLinks.filter((link) => link.categories.includes("unsure"));
  }

  return supportLinks.filter((link) =>
    link.categories.some((category) => selected.has(category)),
  );
}