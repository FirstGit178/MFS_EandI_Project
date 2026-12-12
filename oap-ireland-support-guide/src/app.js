import { getResults } from "./results.js";

const form = document.querySelector("#support-form");
const steps = [...form.querySelectorAll(".step")];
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

const supportStepIndex = steps.findIndex(
  (step) => step.dataset.step === "2",
);
const socialLinksStepIndex = steps.findIndex(
  (step) => step.dataset.step === "social-links",
);
const ageStepIndex = steps.findIndex(
  (step) => step.dataset.step === "3",
);

let currentStep = 0;

const supportCheckboxes = [
  ...form.querySelectorAll('input[name="support"]'),
];

const unsureSupport = form.querySelector(
  'input[name="support"][value="unsure"]',
);

supportCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    if (checkbox === unsureSupport && checkbox.checked) {
      supportCheckboxes.forEach((otherCheckbox) => {
        if (otherCheckbox !== unsureSupport) {
          otherCheckbox.checked = false;
        }
      });
    } else if (checkbox.checked && unsureSupport) {
      unsureSupport.checked = false;
    }
  });
});

function getSelectedSupports() {
  return [
    ...form.querySelectorAll('input[name="support"]:checked'),
  ].map((input) => input.value);
}

function isSocialOnlySelection() {
  const selectedSupports = getSelectedSupports();

  return (
    selectedSupports.length === 1 &&
    selectedSupports[0] === "social"
  );
}

function getProgressDetails(index) {
  if (index === socialLinksStepIndex) {
    return { value: 3, max: 3, text: "Step 3 of 3" };
  }

  if (index > socialLinksStepIndex) {
    return {
      value: index,
      max: 5,
      text: `Step ${index} of 5`,
    };
  }

  return {
    value: index + 1,
    max: 5,
    text: `Step ${index + 1} of 5`,
  };
}

function showStep(index, moveFocus = true) {
  currentStep = index;

  steps.forEach((step, stepIndex) => {
    step.hidden = stepIndex !== currentStep;
  });

  const progressDetails = getProgressDetails(currentStep);
  progress.max = progressDetails.max;
  progress.value = progressDetails.value;
  progressText.textContent = progressDetails.text;

  backButton.hidden = currentStep === 0;
  nextButton.hidden = currentStep === socialLinksStepIndex;

  if (!nextButton.hidden) {
    if (currentStep === 0) {
      nextButton.textContent = "Start";
    } else if (currentStep === steps.length - 1) {
      nextButton.textContent = "Show information";
    } else {
      nextButton.textContent = "Continue";
    }
  }

  if (moveFocus) {
    const heading = steps[currentStep].querySelector("h2");
    heading.setAttribute("tabindex", "-1");
    heading.focus();
  }

  announcement.textContent = progressDetails.text;
}

function addResource(resource) {
  const alreadyAdded = [...resultsList.querySelectorAll("a")].some(
    (link) => link.href === resource.url,
  );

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

  if (resource.description) {
    item.append(document.createTextNode(` — ${resource.description}`));
  }

  resultsList.append(item);
}

function makeResults() {
  const age = form.querySelector('input[name="age"]:checked')?.value;
  const living = form.querySelector('input[name="living"]:checked')?.value;
  const disability = form.querySelector(
    'input[name="disability"]:checked',
  )?.value;

  const selectedSupports = getSelectedSupports();

  const resources = getResults({
    age,
    living,
    disability,
    selectedSupports,
  });

  resultsList.replaceChildren();
  resources.forEach(addResource);

  resultsSummary.textContent =
    "These official links are starting points, not a decision about eligibility. Check each page for current rules and how to apply.";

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

  if (currentStep !== 0) {
    const hasSelection = activeStep.querySelector("input:checked");

    if (!hasSelection) {
      if (currentStep === supportStepIndex) {
        announcement.textContent =
          "Choose at least one type of support to continue.";
      } else {
        activeStep.querySelector("input").reportValidity();
      }

      return;
    }
  }

  if (currentStep === supportStepIndex) {
    if (isSocialOnlySelection()) {
      showStep(socialLinksStepIndex);
    } else {
      showStep(ageStepIndex);
    }

    return;
  }

  if (currentStep < steps.length - 1) {
    showStep(currentStep + 1);
  } else {
    makeResults();
  }
});

backButton.addEventListener("click", () => {
  if (
    currentStep === socialLinksStepIndex ||
    currentStep === ageStepIndex
  ) {
    showStep(supportStepIndex);
    return;
  }

  if (currentStep > 0) {
    showStep(currentStep - 1);
  }
});

changeAnswersButton.addEventListener("click", () => {
  form.hidden = false;
  resultsSection.hidden = true;
  progress.hidden = false;
  showStep(supportStepIndex);
});

restartButton.addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  resultsSection.hidden = true;
  progress.hidden = false;
  showStep(0);
});

showStep(0, false);