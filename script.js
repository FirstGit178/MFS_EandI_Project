const form = document.querySelector("#support-form");
const steps = [...document.querySelectorAll(".step")];
const progress = document.querySelector("#progress");
const progressText = document.querySelector("#progress-text");
const nextButton = document.querySelector("#next-button");
const backButton = document.querySelector("#back-button");
const resultsSection = document.querySelector("#results");
const resultsList = document.querySelector("#results-list");
const resultsSummary = document.querySelector("#results-summary");
const announcement = document.querySelector("#announcement");
const restartButton = document.querySelector("#restart-button");
const changeAnswersButton = document.querySelector("#change-answers-button");

let currentStep = 0;

const resources = {
  pensions: {
    title: "Pensions and older people information",
    url: "https://services.mywelfare.ie/en/topics/pensions-and-older-people/"
  },
  fuel: {
    title: "Fuel Allowance",
    url: "https://services.mywelfare.ie/en/topics/health-disability-illness/fuel-allowance/"
  },
  hse: {
    title: "HSE schemes and allowances",
    url: "https://www2.hse.ie/services/schemes-allowances/"
  },
  over70Medical: {
    title: "Over-70s Medical Card",
    url: "https://www2.hse.ie/services/schemes-allowances/medical-cards/other-types-of-medical-card/over-70s/"
  },
  over70Gp: {
    title: "Over-70s GP visit card",
    url: "https://www2.hse.ie/services/schemes-allowances/gp-visit-cards/over-70s/"
  },
  livingAlone: {
    title: "Living Alone Increase",
    url: "https://www.gov.ie/en/department-of-social-protection/services/living-alone-increase/"
  }
};

function showStep(index, moveFocus = true) {
  currentStep = index;

  steps.forEach((step, stepIndex) => {
    step.hidden = stepIndex !== currentStep;
  });

  progress.value = currentStep + 1;
  progressText.textContent = `Step ${currentStep + 1} of ${steps.length}`;
  backButton.hidden = currentStep === 0;
  nextButton.textContent =
    currentStep === 0
      ? "Start"
      : currentStep === steps.length - 1
        ? "Show information"
        : "Continue";

  if (moveFocus) {
    const heading = steps[currentStep].querySelector("h2");
    heading.setAttribute("tabindex", "-1");
    heading.focus();
  }

  announcement.textContent = `Step ${currentStep + 1} of ${steps.length}`;
}

function addResource(resource, description = "") {
  // Avoid showing the same official link more than once.
  const alreadyAdded = [...resultsList.querySelectorAll("a")]
    .some((link) => link.href === resource.url);

  if (alreadyAdded) {
    return;
  }

  const item = document.createElement("li");
  const link = document.createElement("a");

  link.href = resource.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = resource.title;

  item.append(link);

  if (description) {
    item.append(document.createTextNode(` — ${description}`));
  }

  resultsList.append(item);
}

function makeResults() {
  const living = form.querySelector('input[name="living"]:checked')?.value;
  const disability = form.querySelector('input[name="disability"]:checked')?.value;

  const selectedSupports = [
    ...form.querySelectorAll('input[name="support"]:checked')
  ].map((input) => input.value);

  resultsList.replaceChildren();

  if (selectedSupports.includes("household")) {
    addResource(
      resources.fuel,
      "Information about help with heating costs."
    );
    addResource(
      resources.pensions,
      "Information about pensions and supports for older people."
    );

    if (living === "alone") {
      addResource(
        resources.livingAlone,
        "Check the official page for information and conditions."
      );
    }
  }

  if (selectedSupports.includes("medical")) {
    addResource(
      resources.hse,
      "Information about medical cards and other schemes."
    );
    addResource(
      resources.over70Medical,
      "For people aged 70 and over; check the official page for conditions."
    );
    addResource(
      resources.over70Gp,
      "For people aged 70 and over; check the official page for conditions."
    );
  }

  if (
    selectedSupports.includes("disability") ||
    disability === "yes" ||
    disability === "unsure"
  ) {
    addResource(resources.hse, "Explore HSE schemes and allowances.");

    if (!selectedSupports.includes("household")) {
      addResource(
        resources.fuel,
        "You can also check information about Fuel Allowance."
      );
    }
  }

  if (selectedSupports.includes("unsure")) {
    addResource(
      resources.pensions,
      "Browse pensions and older people information."
    );
  }

  resultsSummary.textContent =
    "These links are starting points, not a decision about eligibility. Check each official page for current rules and how to apply.";

  form.hidden = true;
  resultsSection.hidden = false;
  progress.hidden = true;

  const resultsHeading = resultsSection.querySelector("h2");
  resultsHeading.setAttribute("tabindex", "-1");
  resultsHeading.focus();

  progressText.textContent = "Your results";
  announcement.textContent = "Your results are ready.";
}

nextButton.addEventListener("click", () => {
  const activeStep = steps[currentStep];

  // The intro screen has no answer to select.
  if (currentStep !== 0) {
    const hasSelection = activeStep.querySelector("input:checked");

    if (!hasSelection) {
      activeStep.querySelector("input").reportValidity();
      return;
    }
  }

  if (currentStep < steps.length - 1) {
    showStep(currentStep + 1);
  } else {
    makeResults();
  }
});

backButton.addEventListener("click", () => {
  if (currentStep > 0) {
    showStep(currentStep - 1);
  }
});

changeAnswersButton.addEventListener("click", () => {
  form.hidden = false;
  resultsSection.hidden = true;
  progress.hidden = false;
  showStep(3); // Return to the support-type question.
});

restartButton.addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  resultsSection.hidden = true;
  progress.hidden = false;
  showStep(0);
});

// Show the introduction on page load without focusing its heading.
showStep(0, false);