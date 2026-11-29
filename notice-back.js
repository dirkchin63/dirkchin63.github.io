// A notice opened by the practice app lives in its own tab. A directly
// opened notice uses the footer link to enter the app in the current tab.
document.querySelector('.page-back').addEventListener('click', function (event) {
    if (!document.referrer || new URL(document.referrer).origin !== location.origin || history.length !== 1) return;
    event.preventDefault();
    window.close();
    window.setTimeout(function () { location.assign('/'); }, 100);
});
