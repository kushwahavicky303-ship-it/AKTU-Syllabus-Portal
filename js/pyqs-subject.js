import { getPapersForSubject, getSubjectByCode } from "./pyqs.js";

const params = new URLSearchParams(window.location.search);
const year = params.get("year");
const code = params.get("code");
const subjectName = document.getElementById("subjectName");
const subjectDetails = document.getElementById("subjectDetails");
const papersContainer = document.getElementById("papersContainer");
const backLink = document.getElementById("backLink");

function showMessage(message) {
    const notice = document.createElement("p");
    notice.className = "pyqs-empty-state";
    notice.textContent = message;
    papersContainer.replaceChildren(notice);
}

if (!year || !code) {
    subjectName.textContent = "Question papers unavailable";
    subjectDetails.textContent = "Please select an academic year and subject first.";
    showMessage("Return to the subject list and select a subject with available papers.");
} else {
    const subject = getSubjectByCode(code);
    const papers = getPapersForSubject(year, code);

    subjectName.textContent = subject?.name || "Selected Subject";
    subjectDetails.textContent = `Subject Code: ${code} | Academic Year: ${year.replace("-", "–")}`;
    backLink.href = `../pyqs-results.html?year=${encodeURIComponent(year)}`;

    if (papers.length === 0) {
        showMessage("No PDFs are available for this subject and academic year yet.");
    } else {
        papers.forEach(paper => {
            const card = document.createElement("article");
            card.className = "pyqs-paper-card";

            const heading = document.createElement("h3");
            heading.textContent = `${paper.subject} — ${paper.semester} Semester`;

            const metadata = document.createElement("div");
            metadata.className = "pyqs-paper-meta";

            [
                `Academic Year: ${paper.year.replace("-", "–")}`,
                `Semester: ${paper.semester}`,
                `Examination: ${paper.examType}`
            ].forEach(value => {
                const item = document.createElement("span");
                item.textContent = value;
                metadata.append(item);
            });

            const actions = document.createElement("div");
            actions.className = "paper-actions";

            const view = document.createElement("a");
            view.href = paper.pdf;
            view.className = "view-paper-btn";
            view.target = "_blank";
            view.rel = "noopener noreferrer";
            view.textContent = "View PDF";

            const download = document.createElement("a");
            download.href = paper.pdf;
            download.className = "download-paper-btn";
            download.setAttribute("download", "");
            download.textContent = "Download PDF";

            actions.append(view, download);
            card.append(heading, metadata, actions);
            papersContainer.append(card);
        });
    }
}
