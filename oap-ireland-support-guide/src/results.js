const resources = {
  pensions: {
    title: "Pensions and older people information",
    description:
      "Information about pensions and supports for older people.",
    url: "https://services.mywelfare.ie/en/topics/pensions-and-older-people/",
  },
  fuel: {
    title: "Fuel Allowance",
    description: "Information about help with heating costs.",
    url: "https://services.mywelfare.ie/en/topics/health-disability-illness/fuel-allowance/",
  },
  hse: {
    title: "HSE schemes and allowances",
    description: "Explore HSE schemes and allowances.",
    url: "https://www2.hse.ie/services/schemes-allowances/",
  },
  areaFinder: {
    title: "HSE Area Finder",
    description: "Find contact details for local community health services.",
    url: "https://hseareafinder.ie/",
  },
  over70Medical: {
    title: "Over-70s Medical Card",
    url: "https://www2.hse.ie/services/schemes-allowances/medical-cards/other-types-of-medical-card/over-70s/",
  },
  over70Gp: {
    title: "Over-70s GP visit card",
    url: "https://www2.hse.ie/services/schemes-allowances/gp-visit-cards/over-70s/",
  },
  livingAlone: {
    title: "Living Alone Increase",
    description: "Check the official information and conditions.",
    url: "https://www.gov.ie/en/department-of-social-protection/services/living-alone-increase/",
  },
  medicalApply: {
    title: "Apply for a medical card (HSE)",
    url: "https://www2.hse.ie/services/schemes-allowances/medical-cards/applying/apply/",
  },
  gpApply: {
    title: "GP visit card information and application (HSE)",
    url: "https://www2.hse.ie/services/schemes-allowances/gp-visit-cards/",
  },
  socialConnections: {
    title: "Find a local social prescribing service",
    description:
      "Go to information about local social prescribing services and community connections.",
    url: "https://www.allirelandsocialprescribing.ie/social-prescribing-service-by-county",
    // https://www.allirelandsocialprescribing.ie/social-prescribing-services-map/ is a map of services, 
    // but it doesn't have a simple list of links to each service. 
    // The above link is the closest we can get to a list of links.
  },
  citizensInfo: {
    title: "Get help finding the right support (Citizens Information)",
    url: "https://www.citizensinformation.ie/en/",
  },
};

export function getResults({
  age,
  living,
  disability,
  selectedSupports = [],
}) {
  const selected = new Set(selectedSupports);
  const results = [];

  function add(resource) {
    if (!results.some((item) => item.url === resource.url)) {
      results.push(resource);
    }
  }

  if (selected.has("social")) {
    add(resources.socialConnections);
  }

  if (selected.has("household")) {
    add(resources.fuel);
    add(resources.pensions);

    if (living === "alone") {
      add(resources.livingAlone);
    }
  }

  if (selected.has("medical")) {
    if (age === "70-plus") {
      add(resources.over70Medical);
      add(resources.over70Gp);
    } else {
      add(resources.medicalApply);
      add(resources.gpApply);
    }

    add(resources.areaFinder);
  }

  if (
    selected.has("disability") ||
    disability === "yes" ||
    disability === "unsure"
  ) {
    add(resources.hse);

    if (disability === "unsure") {
      add(resources.citizensInfo);
    }

    if (!selected.has("household")) {
      add(resources.fuel);
    }
  }

  if (selected.has("unsure")) {
    add(resources.hse);
    add(resources.citizensInfo);
  }

  return results;
}