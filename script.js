document.addEventListener("DOMContentLoaded", () => {
  const templateEl = document.getElementById("promptTemplate");
  const output = document.getElementById("promptOutput");
  const badge = document.getElementById("statusBadge");

  const template = templateEl && templateEl.content
    ? templateEl.content.textContent.trim()
    : templateEl.innerText.trim();

  const getValue = (id) => document.getElementById(id).value.trim() || "Not specified";

  function renderPrompt() {
    const data = {
      flowType: getValue("flowType"),
      screenCount: getValue("screenCount"),
      desiredAction: getValue("desiredAction"),
      constraints: getValue("constraints"),
      targetObject: getValue("targetObject"),
      outputFields: getValue("outputFields"),
      outputStyle: getValue("outputStyle"),
      notes: getValue("notes")
    };

    let prompt = template;

    Object.entries(data).forEach(([key, value]) => {
      prompt = prompt.replace(new RegExp(`\\{${key}\\}`, "g"), value);
    });

    output.value = prompt;
    badge.innerText = "Generated";
  }

  async function copyPrompt() {
    if (!output.value) return;

    try {
      await navigator.clipboard.writeText(output.value);
      badge.innerText = "Copied";
    } catch (error) {
      badge.innerText = "Copy failed";
      console.error(error);
    }
  }

  function clearForm() {
    document.getElementById("promptForm").reset();
    renderPrompt();
    badge.innerText = "Reset";
  }

  function loadExample() {
    document.getElementById("flowType").value = "Screen Flow for Customer Intake";
    document.getElementById("screenCount").value = "3";
    document.getElementById("desiredAction").value = "Collect customer details, validate inputs, and create a record.";
    document.getElementById("constraints").value = "Email must be valid. Required fields cannot be empty. Handle duplicate records.";
    document.getElementById("targetObject").value = "Lead";
    document.getElementById("outputFields").value = "FirstName, LastName, Email, Company";
    document.getElementById("outputStyle").value = "Salesforce Flow XML";
    document.getElementById("notes").value = "Ensure naming conventions follow best practices.";

    renderPrompt();
    badge.innerText = "Example loaded";
  }

  document.getElementById("generateBtn").addEventListener("click", renderPrompt);
  document.getElementById("copyBtn").addEventListener("click", copyPrompt);
  document.getElementById("clearBtn").addEventListener("click", clearForm);
  document.getElementById("exampleBtn").addEventListener("click", loadExample);

  renderPrompt();
});
