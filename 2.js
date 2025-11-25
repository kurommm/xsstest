// Simple XSS PoC - Alert Only
(function() {
    // Prevent duplicate execution
    if (window.__xssPoC) return;
    window.__xssPoC = true;
    
    // Simple alert to demonstrate XSS
    alert('XSS Vulnerability Confirmed!\n\nThis is a proof of concept demonstration.\nNo harmful actions were performed.');
})();
