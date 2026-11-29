// Drifting glow orb shared by every page (same motion as the homepage).
(function () {
    const orb = document.getElementById('glow-orb');
    if (!orb) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        orb.style.transform = `translate(${window.innerWidth / 2 - orb.offsetWidth / 2}px, ${-orb.offsetHeight * 0.3}px)`;
        return;
    }
    const W = () => window.innerWidth;
    const H = () => window.innerHeight;
    let driftX = W() / 2 - orb.offsetWidth / 2;
    const driftY = -orb.offsetHeight * 0.3;
    let dir = 1;
    let mouseX = W() / 2, mouseY = 0, near = false;
    let curX = driftX, curY = driftY, last = performance.now();

    document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; near = e.clientY < H() * 0.55; });
    document.addEventListener('mouseleave', () => { near = false; });

    function tick(now) {
        const dt = Math.min(now - last, 50); last = now;
        const center = W() / 2 - orb.offsetWidth / 2, max = W() * 0.25;
        driftX += 0.18 * dir * (dt / 16);
        if (driftX > center + max) dir = -1;
        if (driftX < center - max) dir = 1;
        let tx = driftX, ty = driftY, op = 1;
        if (near) {
            const px = mouseX - orb.offsetWidth / 2 + (driftX - center) * 0.2;
            const py = mouseY - orb.offsetHeight * 0.5;
            tx = driftX + (px - driftX) * 0.55;
            ty = driftY + (py - driftY) * 0.55;
            op = 1.35;
        }
        const k = 1 - Math.pow(0.92, dt / 16);
        curX += (tx - curX) * k; curY += (ty - curY) * k;
        orb.style.transform = `translate(${curX}px, ${curY}px)`;
        orb.style.opacity = op;
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
})();
