import {tsParticles, type Container} from "@tsparticles/engine";
import {loadTrianglesPreset} from "@tsparticles/preset-triangles"

declare let window: { particles?: Container };

let ctx: CanvasRenderingContext2D | null = null;
const canvasId = 'tsparticles';
let hasFaded = false;

const fadeIn = () => {
    if (ctx?.globalAlpha === 1 && !hasFaded) {
        ctx.globalAlpha = 0;
    }
    if (ctx && ctx.globalAlpha < 1) {
        ctx.globalAlpha += .001;

        if (ctx.globalAlpha === 1) {
            hasFaded = true;
        }
        (window as Window).requestAnimationFrame(fadeIn);
    }
};
(async () => {
    await loadTrianglesPreset(tsParticles);
    ctx = (document.getElementById(canvasId) as HTMLCanvasElement).getContext('2d')!;
    ctx.globalAlpha = 0;

    window.particles = await tsParticles.load({
        id: canvasId,
        options: {
            preset: "triangles",
            particles: {
                move: {
                    speed: {min: .003, max: .2}
                },
                number: {
                    density: {
                        enable: true,
                        width: 1920,
                        height: 1080
                    }
                }
            },
            fpsLimit: 60
        },
    });
    ctx.globalAlpha = 0;
    fadeIn();
})();