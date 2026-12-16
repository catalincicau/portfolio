/**
 * Relógio ao vivo no rail lateral.
 */
export function initRailClock() {
    const clock = document.getElementById('rail-clock');
    if (!clock) return;

    const tick = () => {
        clock.textContent = new Date().toLocaleTimeString('pt-PT', { hour12: false });
    };
    tick();
    setInterval(tick, 1000);
}