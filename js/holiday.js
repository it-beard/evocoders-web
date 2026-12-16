/**
 * Пиксельный снег за контентом. Остальной праздничный декор — в css/holiday.css.
 * Подключается, только когда оформление включено: см. scripts/build-holiday.js.
 */
(function () {
    const FPS = 24;
    const AREA_PER_FLAKE = 13000; // px² экрана на одну снежинку
    const MIN_FLAKES = 25;
    const MAX_FLAKES = 130;

    // крупная снежинка 5×5; мелкие — просто квадраты
    const CRYSTAL = ['x.x.x', '.xxx.', 'xx.xx', '.xxx.', 'x.x.x'];
    const CRYSTAL_PIXEL = 2;

    function createFlake(width, height) {
        const depth = Math.random(); // 0 — далеко, 1 — близко: крупнее, быстрее, ярче
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            size: 2 + Math.round(depth * 2),
            crystal: depth > 0.88,
            speed: 18 + depth * 42, // px в секунду
            sway: 6 + Math.random() * 14,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.45 + depth * 0.55
        };
    }

    function startSnow() {
        const canvas = document.createElement('canvas');
        canvas.id = 'snow-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.insertBefore(canvas, document.body.firstChild);
        const ctx = canvas.getContext('2d');
        const flakes = [];

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const wanted = Math.round((canvas.width * canvas.height) / AREA_PER_FLAKE);
            const count = Math.max(MIN_FLAKES, Math.min(MAX_FLAKES, wanted));
            // уже летящие снежинки не трогаем: на телефонах resize приходит при каждом скролле
            while (flakes.length < count) flakes.push(createFlake(canvas.width, canvas.height));
            flakes.length = count;
        }

        function drawFlake(flake, seconds) {
            // округление до целых пикселей держит ретро-вид
            const x = Math.round(flake.x + Math.sin(seconds * 0.8 + flake.phase) * flake.sway);
            const y = Math.round(flake.y);
            ctx.globalAlpha = flake.alpha;
            if (!flake.crystal) {
                ctx.fillRect(x, y, flake.size, flake.size);
                return;
            }
            CRYSTAL.forEach((row, dy) => {
                for (let dx = 0; dx < row.length; dx++) {
                    if (row[dx] !== 'x') continue;
                    ctx.fillRect(x + dx * CRYSTAL_PIXEL, y + dy * CRYSTAL_PIXEL, CRYSTAL_PIXEL, CRYSTAL_PIXEL);
                }
            });
        }

        let last = 0;
        function frame(time) {
            requestAnimationFrame(frame);
            if (time - last < 1000 / FPS) return;
            // после возврата на вкладку пауза большая — не даём снегу прыгнуть
            const delta = Math.min((time - last) / 1000, 0.1);
            last = time;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#ffffff';
            for (const flake of flakes) {
                flake.y += flake.speed * delta;
                if (flake.y > canvas.height) {
                    flake.y = -CRYSTAL.length * CRYSTAL_PIXEL;
                    flake.x = Math.random() * canvas.width;
                }
                drawFlake(flake, time / 1000);
            }
        }

        resize();
        window.addEventListener('resize', resize);
        requestAnimationFrame(frame);
    }

    document.addEventListener('DOMContentLoaded', () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        startSnow();
    });
})();
