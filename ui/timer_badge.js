import * as PIXI from '../node_modules/pixi.js/dist/pixi.mjs';

export function create_timer_badge({
    radius = 28,
    fill_color = 0xffffff,
    stroke_color = 0x000000,
    stroke_width = 3,
    text_color = 0x000000,
    font_size = 20,
    initial_seconds = 10,
} = {}) {
    const container = new PIXI.Container();

    const circle = new PIXI.Graphics()
        .circle(0, 0, radius)
        .fill({ color: fill_color })
        .stroke({ color: stroke_color, width: stroke_width });

    const label = new PIXI.Text({
        text: String(initial_seconds),
        style: {
            fontFamily: 'Arial',
            fontSize: font_size,
            fontWeight: 'bold',
            fill: text_color,
        },
    });
    label.anchor.set(0.5);
    label.position.set(0, 0);

    container.addChild(circle, label);

    function set_seconds(seconds) {
        const safe_seconds = Number.isFinite(seconds) ? Math.max(0, Math.ceil(seconds)) : 0;
        label.text = String(safe_seconds);
    }

    container.set_seconds = set_seconds;
    return container;
}