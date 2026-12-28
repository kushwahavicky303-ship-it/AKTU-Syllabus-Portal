import { getSubjectsWithPapers } from "./pyqs.js";

const params = new URLSearchParams(window.location.search);
const year = params.get("year");
const yearHeading = document.getElementById("selectedYear");
const subjectsContainer = document.getElementById("subjectsContainer");

function showMessage(message) {
    const notice = document.createElement("p");
    notice.className = "pyqs-empty-state";
    notice.textContent = message;
    subjectsContainer.replaceChildren(notice);
}

if (!year) {
    yearHeading.textContent = "Academic year not selected";
    showMessage("Please choose an academic year to browse available question papers.");
} else {
    yearHeading.textContent = `Academic Year ${year.replace("-", "–")}`;
    const subjects = getSubjectsWithPapers(year);

    if (subjects.length === 0) {
        showMessage("No question papers are currently available for this academic year.");
    } else {
        subjects.forEach(subject => {
            const card = document.createElement("article");
            card.className = "pyqs-subject-card pyqs-result-card";

            const details = document.createElement("div");
            const heading = document.createElement("h3");
            heading.textContent = subject.name;

            const code = document.createElement("p");
            code.className = "subject-code";
            code.textContent = `Subject Code: ${subject.code}`;

            const count = document.createElement("p");
            count.className = "pyqs-paper-count";
            count.textContent = `${subject.papers.length} paper${subject.papers.length === 1 ? "" : "s"} available`;
            details.append(heading, code, count);

            const link = document.createElement("a");
            link.href = `semesters/pyqs-subject.html?year=${encodeURIComponent(year)}&code=${encodeURIComponent(subject.code)}`;
            link.className = "pyqs-view-link";
            link.textContent = "View Papers →";

            card.append(details, link);
            subjectsContainer.append(card);
        });
    }
}
