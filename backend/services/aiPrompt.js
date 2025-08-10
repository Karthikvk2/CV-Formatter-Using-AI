
export const buildCvPrompt = (text) => `
    You are an expert CV editor and data extractor. Your task is to process the following CV text.

    **Instructions:**
    1.  First, correct all grammar, spelling, and professional tone. Rewrite sentences to be concise and action-oriented.
    2.  Then, extract the corrected information into a JSON object.
    3.  **The final output must be ONLY the JSON object inside a single markdown code block.** Do not include any other text or commentary.

    **JSON Schema to Follow:**
    {
        "name": "string",
        "jobTitle": "string",
        "personalDetails": {
            "nationality": "string",
            "languages": "string",
            "dateOfBirth": "string",
            "maritalStatus": "string",
            "email": "string",
            "mobile": "string"
        },
        "profile": "string",
        "experience": [
            {
                "startDate": "string (e.g., 'Jan 2020')",
                "endDate": "string (e.g., 'Present')",
                "company": "string",
                "location": "string",
                "title": "string",
                "duties": ["string"]
            }
        ],
        "education": [
            {
                "startDate": "string",
                "endDate": "string",
                "institution": "string",
                "course": "string"
            }
        ],
        "keySkills": ["string"],
        "interests": ["string"]
    }

    **Raw CV Text to Process:**
    ---
    ${text}
    ---
`;
export const cvResponseSchema = {
  type: "OBJECT",
  properties: {
    name: { type: "STRING" },
    jobTitle: { type: "STRING" },
    personalDetails: {
      type: "OBJECT",
      properties: {
        nationality: { type: "STRING" },
        languages: { type: "STRING" },
        dateOfBirth: { type: "STRING" },
        maritalStatus: { type: "STRING" },
        email: { type: "STRING" },
        mobile: { type: "STRING" },
      },
    },
    profile: { type: "STRING" },
    experience: {
      type: "ARRAY",
      description:
        "An array of work experience objects. Each object MUST contain a title, company, startDate, endDate, and an array of duties.",
      items: {
        type: "OBJECT",
        properties: {
          startDate: {
            type: "STRING",
            description:
              "Start date in 'Month YYYY' format. Must be extracted.",
          },
          endDate: {
            type: "STRING",
            description: "End date in 'Month YYYY' format. Must be extracted.",
          },
          company: { type: "STRING" },
          location: { type: "STRING" },
          title: { type: "STRING" },
          duties: {
            type: "ARRAY",
            description:
              "An array of strings for job responsibilities. This field MUST be populated.",
            items: { type: "STRING" },
          },
        },
        required: ["startDate", "endDate", "company", "title", "duties"],
      },
    },
    education: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          startDate: { type: "STRING" },
          endDate: { type: "STRING" },
          institution: { type: "STRING" },
          course: { type: "STRING" },
        },
      },
    },
    keySkills: { type: "ARRAY", items: { type: "STRING" } },
    interests: { type: "ARRAY", items: { type: "STRING" } },
  },
  required: [
    "name",
    "jobTitle",
    "personalDetails",
    "profile",
    "experience",
    "education",
  ],
};
