const callback = (entries) => {
    entries.forEach((entry) => {
        let r = 0;

        if ( entry.isIntersecting ) {
            console.log(`callback: Ratio = ${entry.intersectionRatio}`);

            // if (entry.intersectionRatio == 1 ) { r = "1" } else 
            // if (entry.intersectionRatio >= .75 ) { r = ".75" } else
            // if (entry.intersectionRatio >= .50 ) { r = ".50" } else
            // if (entry.intersectionRatio >= .25 ) { r = ".25" } else
            // if (entry.intersectionRatio == 0 ) { r = "0" };
            document.getElementById("visibleAmt").textContent = `Percent Visible: `+(entry.intersectionRatio*100+`%`);
            // document.getElementById("visibleAmt").textContent = `Percent Visible: `+(r*100+`%`);

            };
    });
};

const options = {
    threshold: [0, .25, .50, .75, 1],
};

const target = document.getElementById("divObs");
const observer = new IntersectionObserver(callback, options);

observer.observe(target);

// Percentage scrolled Calculation (uses same target)
const scrollBox = document.getElementById("scrollAmt"); // Data Display Box

window.addEventListener("scroll", () => {
    let elScrolled = getScrollPercentage(target);
    scrollBox.textContent = "Percentage Scrolled: "+elScrolled;
    // scrollBox.textContent = "Height: "+elHeight+" Remaining: "+elScrolled;

    // console.log(`Top: ${rect.top} Bottom: ${rect.bottom}`);
});

function getScrollPercentage(el) {
    let percentage = 0;
    const rect = el.getBoundingClientRect();
    const top = (window.innerHeight - rect.top);
    const bottom = (window.innerHeight - rect.bottom);

    if (((rect.top<=0) && (rect.bottom >= 0)) || ((rect.top >= 0) && (rect.top <= window.innerHeight))) {
        const h = (bottom - top);
        percentage = Math.min(Math.abs((top / h) * 50), 100);
    } else {
        percentage = 0;
    }
    console.log(`Percentage: ${percentage}`);
    return percentage;
}


