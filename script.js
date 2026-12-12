/* Page interactions and rendering. Email text is only read and displayed as plain text. */
(function () {
  "use strict";

  const samples = {
    legitimate: "From: Maya Chen <maya@example.com>\nSubject: Notes from our meeting\n\nHi Alex,\n\nThanks for meeting this afternoon. I attached the project notes we discussed. Please let me know if I missed anything.\n\nBest,\nMaya",
    suspicious: "From: Account Services\nSubject: Please review your account\n\nHello customer,\n\nPlease confirm your password to keep your account details up to date. Visit https://accounts.example.com to review your settings.\n\nThank you,\nAccount Services",
    phishing: "From: Security Team\nSubject: URGENT: Account access at risk\n\nDear valued customer,\n\nAct now. Your account will be suspended today unless you immediately verify your password and credit card number. Visit http://secure-account.example.net/verify to restore access.\n\nSecurity Team"
  };

  const emailInput = document.getElementById("email-input");
  const analyzeButton = document.getElementById("analyze-button");
  const clearButton = document.getElementById("clear-button");
  const inputError = document.getElementById("input-error");
  const characterCount = document.getElementById("character-count");
  const scoreNumber = document.getElementById("score-number");
  const scoreRing = document.getElementById("score-ring");
  const riskBadge = document.getElementById("risk-badge");
  const indicatorList = document.getElementById("indicator-list");
  const indicatorCount = document.getElementById("indicator-count");

  /** Update the character counter without interpreting the email as markup. */
  function updateCharacterCount() {
    const count = emailInput.value.length;
    characterCount.textContent = `${count.toLocaleString()} ${count === 1 ? "character" : "characters"}`;
  }

  /** Display a detector result using text nodes so pasted HTML stays inert. */
  function renderResult(result) {
    scoreNumber.textContent = String(result.score);
    scoreRing.style.setProperty("--score-angle", `${result.score * 3.6}deg`);
    scoreRing.classList.remove("score-low", "score-suspicious", "score-high");
    const levelClass = result.level === "High Risk" ? "high" : result.level === "Suspicious" ? "suspicious" : "low";
    scoreRing.classList.add(`score-${levelClass}`);
    scoreRing.setAttribute("aria-label", `${result.score} out of 100, ${result.level}`);
    riskBadge.className = `risk-badge risk-${levelClass}`;
    riskBadge.textContent = result.level;
    indicatorCount.textContent = String(result.indicators.length);
    indicatorList.replaceChildren();

    if (result.indicators.length === 0) {
      const item = document.createElement("li");
      item.className = "empty-indicators";
      item.textContent = "No listed warning signs were detected.";
      indicatorList.append(item);
      return;
    }

    result.indicators.forEach((indicator) => {
      const item = document.createElement("li");
      item.className = "indicator-item";
      const icon = document.createElement("span");
      icon.className = "indicator-mark";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "!";
      const copy = document.createElement("span");
      copy.className = "indicator-copy";
      const label = document.createElement("strong");
      label.textContent = indicator.label;
      const description = document.createElement("small");
      description.textContent = indicator.description;
      copy.append(label, description);
      const points = document.createElement("span");
      points.className = "indicator-points";
      points.textContent = `+${indicator.points}`;
      item.append(icon, copy, points);
      indicatorList.append(item);
    });
  }

  /** Analyze only non-empty input and explain the validation error inline. */
  function handleAnalyze() {
    const emailText = emailInput.value;
    if (!emailText.trim()) {
      inputError.hidden = false;
      emailInput.setAttribute("aria-invalid", "true");
      emailInput.focus();
      return;
    }
    inputError.hidden = true;
    emailInput.removeAttribute("aria-invalid");
    renderResult(window.EmailDetector.analyzeEmail(emailText));
  }

  /** Clear the input and return the result card to its initial state. */
  function handleClear() {
    emailInput.value = "";
    inputError.hidden = true;
    emailInput.removeAttribute("aria-invalid");
    updateCharacterCount();
    scoreNumber.textContent = "—";
    scoreRing.style.setProperty("--score-angle", "0deg");
    scoreRing.classList.remove("score-low", "score-suspicious", "score-high");
    scoreRing.setAttribute("aria-label", "No score yet");
    riskBadge.className = "risk-badge risk-idle";
    riskBadge.textContent = "Awaiting email";
    indicatorCount.textContent = "0";
    indicatorList.replaceChildren();
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-indicators";
    emptyItem.textContent = "Run an analysis to see detected warning signs.";
    indicatorList.append(emptyItem);
  }

  analyzeButton.addEventListener("click", handleAnalyze);
  clearButton.addEventListener("click", handleClear);
  emailInput.addEventListener("input", () => {
    updateCharacterCount();
    if (emailInput.value.trim()) {
      inputError.hidden = true;
      emailInput.removeAttribute("aria-invalid");
    }
  });
  document.querySelectorAll("[data-sample]").forEach((button) => {
    button.addEventListener("click", () => {
      emailInput.value = samples[button.dataset.sample];
      updateCharacterCount();
      inputError.hidden = true;
      emailInput.removeAttribute("aria-invalid");
      handleAnalyze();
      emailInput.focus();
    });
  });
})();
