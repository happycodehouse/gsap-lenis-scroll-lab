const secIntroductionTl = gsap.timeline({
    scrollTrigger: {
        id: "secIntroductionTl",
        trigger: ".sec_introduction",
        start: "top bottom",
        end: "bottom center",
        scrub: true,
        markers: false,
    }
});

secIntroductionTl.to(".sec_introduction .sec_inner", {
    y: "-100%",
    ease: "none",
});

