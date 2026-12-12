// Question and answer data matching the values in your existing HTML.
// This file does not render or change the existing page.

export const questions = [
  {
    id: "age",
    title: "What age group are you in?",
    type: "radio",
    options: [
      { value: "66-69", label: "66–69" },
      { value: "70-plus", label: "70 or older" },
    ],
  },
  {
    id: "living",
    title: "What is your living situation?",
    type: "radio",
    options: [
      { value: "alone", label: "I live alone", icon: "👤" },
      { value: "partner", label: "I live with a partner", icon: "👥" },
      {
        value: "others",
        label: "I live with other people, but not a partner",
        icon: "👤👥",
      },
    ],
  },
  {
    id: "disability",
    title: "Do you have a disability or long-term illness?",
    type: "radio",
    options: [
      { value: "yes", label: "Yes", icon: "♿" },
      { value: "no", label: "No", icon: "➖" },
      { value: "unsure", label: "I am not sure", icon: "❔" },
    ],
  },
  {
    id: "support",
    title: "What type of support are you looking for?",
    type: "checkbox",
    options: [
      {
        value: "household",
        label: "Extra payments and help with household costs",
        icon: "💡",
      },
      {
        value: "medical",
        label: "Medical card or GP visit card",
        icon: "🩺",
      },
      {
        value: "disability",
        label: "Disability or long-term illness supports",
        icon: "💙",
      },
      { value: "unsure", label: "I am not sure", icon: "🔎" },
    ],
  },
];