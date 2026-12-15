$(function () {
    var $menu = $('#mainMenu');

    // Close the mobile menu after picking a link
    $menu.on('click', '.nav-link', function () {
        if ($menu.hasClass('show')) {
            bootstrap.Collapse.getOrCreateInstance($menu[0]).hide();
        }
    });

    // Smooth scroll for in-page anchors
    $('a[href^="#"]').on('click', function (e) {
        var target = $(this).attr('href');
        if (target.length < 2 || !$(target).length) {
            return;
        }
        e.preventDefault();
        $('html, body').stop().animate({ scrollTop: $(target).offset().top }, 600);
        history.replaceState(null, '', target);
    });

    // Accordion: mark the open item so it can be styled
    $('.steps__body')
        .on('show.bs.collapse', function () {
            $(this).closest('.steps__item').addClass('is-open');
        })
        .on('hide.bs.collapse', function () {
            $(this).closest('.steps__item').removeClass('is-open');
        });

    // Round badges: rotate with scroll (down = clockwise, up = counter-clockwise)
    var badgeAngle = 0;
    var lastScrollY = window.pageYOffset;
    var badgeFrame = false;
    var $badges = $('.round-badge img');

    function paintBadges() {
        badgeFrame = false;
        $badges.css('transform', 'rotate(' + badgeAngle + 'deg)');
    }

    $(window).on('scroll', function () {
        var y = window.pageYOffset;
        badgeAngle += (y - lastScrollY) * 0.18;
        lastScrollY = y;
        if (!badgeFrame) {
            badgeFrame = true;
            window.requestAnimationFrame(paintBadges);
        }
    });

    // Marquee: fill each half so translateX(-50%) loops without gaps
    function fillMarquee($marquee) {
        var $groups = $marquee.find('.marquee__group');
        if ($groups.length < 2) {
            return;
        }
        var $first = $groups.eq(0);
        var sample = $first.children().first()[0];
        if (!sample) {
            return;
        }
        sample = sample.cloneNode(true);
        $first.empty().append(sample);
        var minWidth = $marquee.outerWidth() || 0;
        while ($first[0].scrollWidth < minWidth + sample.offsetWidth) {
            $first.append(sample.cloneNode(true));
        }
        $groups.eq(1).html($first.html());
    }

    function fillAllMarquees() {
        $('.marquee').each(function () {
            fillMarquee($(this));
        });
    }

    fillAllMarquees();
    $(window).on('resize', fillAllMarquees);
});
