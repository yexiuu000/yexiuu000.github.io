const projectTabs = Array.from(document.querySelectorAll('[role="tab"]'));

function selectProject(tab, moveFocus = false) {
  projectTabs.forEach((projectTab) => {
    const isSelected = projectTab === tab;
    const panel = document.getElementById(projectTab.getAttribute("aria-controls"));

    projectTab.setAttribute("aria-selected", String(isSelected));
    projectTab.tabIndex = isSelected ? 0 : -1;
    panel.hidden = !isSelected;
  });

  if (moveFocus) {
    tab.focus();
  }
}

projectTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectProject(tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % projectTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + projectTabs.length) % projectTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = projectTabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    selectProject(projectTabs[nextIndex], true);
  });
});
