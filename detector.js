/* Heuristic email checks. This file has no access to the page or network. */
(function (global) {
  "use strict";

  const RULES = [
    {
      id: "urgency",
      points: 20,
      label: "Urgency or pressure",
      description: "The message pressures you to act quickly.",
      pattern: /\b(?:urgent(?:ly)?|immediately|act now|right away|within\s+\d+\s+(?:hours?|minutes?)|expires?\s+(?:today|soon)|limited time|don't delay|do not delay|as soon as possible)\b/i
    },
    {
      id: "sensitive-info",
      points: 25,
      label: "Request for sensitive information",
      description: "The message asks for a password, credentials, or other sensitive information.",
      pattern: /\b(?:password|passcode|one[- ]time code|verification code|login credentials|social security number|credit card number|bank details|sensitive information)\b/i
    },
    {
      id: "unencrypted-link",
      points: 20,
      label: "Unencrypted HTTP link",
      description: "The message contains a link using unencrypted HTTP.",
      pattern: /http:\/\/[^\s<>'"\])}]+/i
    },
    {
      id: "threatening-language",
      points: 25,
      label: "Threatening language",
      description: "The message threatens a penalty, suspension, or loss of access.",
      pattern: /\b(?:account (?:will be|has been) (?:suspended|closed|locked|terminated)|suspend(?:ed|sion)?|terminate(?:d|ion)?|legal action|law enforcement|permanently? (?:disable|delete|close)|lose access|account (?:will be )?blocked)\b/i
    },
    {
      id: "generic-greeting",
      points: 10,
      label: "Generic greeting",
      description: "The message opens with a generic greeting instead of addressing you by name.",
      pattern: /(?:^|[\r\n])\s*(?:dear\s+(?:customer|user|member|account holder)|hello\s+(?:user|customer)|dear\s+valued\s+customer|\b(?:dear|hello|hi)\s+customer\b)/i
    }
  ];

  /** Check each category once, add its fixed weight, and cap the result at 100. */
  function analyzeEmail(emailText) {
    const content = String(emailText || "");
    const indicators = RULES.filter((rule) => rule.pattern.test(content)).map((rule) => ({
      id: rule.id,
      label: rule.label,
      description: rule.description,
      points: rule.points
    }));
    const rawScore = indicators.reduce((total, indicator) => total + indicator.points, 0);
    const score = Math.min(rawScore, 100);
    let level = "Low Risk";

    if (score >= 60) level = "High Risk";
    else if (score >= 30) level = "Suspicious";

    return { score, level, indicators };
  }

  global.EmailDetector = Object.freeze({ analyzeEmail });
})(window);
