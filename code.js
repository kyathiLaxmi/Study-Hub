function goHome() {
    window.location.href = "home.html";
}
function openSite(site) {
    if (site === "leetcode") {
        window.open("https://leetcode.com", "_blank");
    }
    else if (site === "hackerrank") {
        window.open("https://www.hackerrank.com", "_blank");
    }
    else if (site === "codechef") {
        window.open("https://www.codechef.com", "_blank");
    }
}
