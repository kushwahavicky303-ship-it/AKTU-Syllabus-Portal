
// Select all year buttons
const yearTabs = document.querySelectorAll(".year-tab");

// Select all year content panels
const yearPanels = document.querySelectorAll(".year-panel");

// Add click event to every year button
yearTabs.forEach((tab) => {
    tab.addEventListener("click", () => {

        // Remove active class from all buttons
        yearTabs.forEach((btn) => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        tab.classList.add("active");

        // Get selected year
        const selectedYear = tab.dataset.year;

        // Show selected year panel
        yearPanels.forEach((panel) => {
            if (panel.dataset.panel === selectedYear) {
                panel.hidden = false;
            } else {
                panel.hidden = true;
            }
        });
    });
});
