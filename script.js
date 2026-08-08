function showTab(tabName) {
    const tabs = document.querySelectorAll(".tab-content");

    tabs.forEach(function(tab) {
        tab.classList.remove("active");
    });

    const selectedTab = document.getElementById(tabName);

    if (selectedTab) {
        selectedTab.classList.add("active");
    }
}