/* Stage kit: reveal fallback for browsers without scroll-driven animations. */
(function(){var m=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(m||(window.CSS&&CSS.supports&&CSS.supports('animation-timeline: view()'))||!('IntersectionObserver' in window))return;
document.documentElement.classList.add('io');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
document.querySelectorAll('.reveal,.zoom,.tilt').forEach(function(el){io.observe(el)});})();
