// Utility: replace placeholder amounts with the actual Elite balance to ensure visual consistency
export const replaceFifteenWithSixty = () => {
  let ELITE_VAL = '928,000,000.00';
  
  // Try to use the actual balance if user is logged in
  try {
    const userData = JSON.parse(localStorage.getItem('userData'));
    if (userData && (userData.username === 'Captain')) {
      // For Captain, we want to match the 120M total request
      // We'll use 120,000,000.00 for visual consistency in hardcoded areas
      ELITE_VAL = '120,000,000.00';
    } else if (userData && userData.walletBalance) {
      ELITE_VAL = userData.walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
  } catch(e) {}

  const walk = (node) => {
    let child = node.firstChild;
    while (child) {
      const next = child.nextSibling;
      if (child.nodeType === Node.TEXT_NODE) {
        if (child.nodeValue) {
          // Match any mentions of $15,000 or $15000 placeholders
          const regex = /\$(?:15,000|15000)(?:\.\d{2})?(?:\s*USD)?/gi;
          child.nodeValue = child.nodeValue.replace(regex, (match) => {
            const hasUSD = /\bUSD\b/i.test(match);
            const replacement = `$${ELITE_VAL}`;
            return hasUSD ? `${replacement} USD` : replacement;
          });

          // Also match "Standard Member" text in welcome headers if they appear
          if (child.nodeValue.includes("Standard Member")) {
            child.nodeValue = child.nodeValue.replace("Standard Member", "Elite Member");
          }
          // Fix for "15,000" without dollar sign sometimes used in labels
          child.nodeValue = child.nodeValue.replace(/\b15,000\b/g, ELITE_VAL);
        }
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'SCRIPT' && child.tagName !== 'STYLE') {
        walk(child);
      }
      child = next;
    }
  };
  walk(document.body);
};

