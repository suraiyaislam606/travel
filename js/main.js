const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    counter.innerText = '0';
    
    const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / 150; // Speed control

        if (count < target) {
            counter.innerText = `${Math.ceil(count + increment)}`;
            setTimeout(updateCounter, 10);
        } else {
            counter.innerText = target;
        }
    };

    updateCounter();
});

$(window).scroll(function() {
    // Check korbe window koto tuku scroll hoyeche
    if ($(this).scrollTop() > 50) {
        $('.my-navbar').addClass('scrolled');
    } else {
        $('.my-navbar').removeClass('scrolled');
    }
});
$(window).scroll(function() {
    if ($(this).scrollTop() > 100) { // 100px scroll korle animation hobe
        if (!$('.my-navbar').hasClass('scrolled')) {
            $('.my-navbar').addClass('scrolled');
        }
    } else {
        $('.my-navbar').removeClass('scrolled');
    }
});



