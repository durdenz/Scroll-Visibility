const callback = (entries) => {
    entries.forEach((entry) => {
        let r, v = 0;

        if ( entry.isIntersecting ) {
            console.log(`callback: Ratio = ${entry.intersectionRatio}`);
            v = entry.intersectionRatio*100;
        } else { v = 0 };
        document.getElementById("visibleAmt").textContent = `Percent Visible: `+v+`%`;
    });
};

const options = {
    threshold: [0.01,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],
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


