import * as PIXI from '../node_modules/pixi.js/dist/pixi.mjs';

export function create_progress_bar({
    width = 220,
    height = 24,
    max_value = 100,
    fill_color = 0x2ecc71,
    bg_color = 0x13f287,
} = {}) {
    const container = new PIXI.Container();
    const radius = height / 2;

    const bg = new PIXI.Graphics()
        .roundRect(0, 0, width, height, radius)
        .fill({ color: bg_color });

    const fill = new PIXI.Graphics() 
        .rect(0, 0, width, height)
        .fill({ color: fill_color });
    fill.width = 0;
    fill.visible = false;

    const bar_mask = new PIXI.Graphics()
        .roundRect(0, 0, width, height, radius)
        .fill({ color: 0xffffff });

    fill.mask = bar_mask;

    const label = new PIXI.Text({
        text: `0/${max_value}`,
        style: {
            fontFamily: 'Arial',
            fontSize: 14,
            fill: 0xffffff,
        },
    });
    label.anchor.set(0.5);
    label.position.set(width / 2, height / 2);

    container.addChild(bg, fill, bar_mask, label);

    let target_max = max_value > 0 ? max_value : 1;

    function set_value(current_value, max_value = target_max) {
        target_max = max_value > 0 ? max_value : 1;
        const safe_current_value = Number.isFinite(current_value) ? current_value : 0;
        const clamped = Math.max(0, Math.min(safe_current_value, target_max));
        const ratio = clamped / target_max;

        if (ratio <= 0) {
            fill.width = 0;
            fill.visible = false;
        } else {
            fill.visible = true;
            fill.width = width * ratio;
        }

        label.text = `${Math.floor(clamped)}/${target_max}`;
    }

    container.set_value = set_value;
    return container;
}