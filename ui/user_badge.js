import * as PIXI from '../node_modules/pixi.js/dist/pixi.mjs';

export function create_user_badge({
    radius = 28,
    bg_color = 0x34eb98,
    placeholder_text = 'You',
    text_color = 0xffffff,
} = {}) {
    const container = new PIXI.Container();
    const diameter = radius * 2;

    const bg = new PIXI.Graphics()
        .circle(0, 0, radius)
        .fill({ color: bg_color });

    const placeholder = new PIXI.Text({
        text: placeholder_text,
        style: {
            fontFamily: 'Arial',
            fontSize: Math.max(12, Math.round(radius * 0.65)),
            fontWeight: 'bold',
            fill: text_color,
        },
    });
    placeholder.anchor.set(0.5);

    const avatar_sprite = new PIXI.Sprite();
    avatar_sprite.anchor.set(0.5);
    avatar_sprite.visible = false;

    const avatar_mask = new PIXI.Graphics()
        .circle(0, 0, radius)
        .fill({ color: 0xffffff });

    avatar_sprite.mask = avatar_mask;

    container.addChild(bg, placeholder, avatar_sprite, avatar_mask);

    function fit_sprite_to_circle(texture) {
        if (!texture || !texture.width || !texture.height) return;
        const scale = Math.max(diameter / texture.width, diameter / texture.height);
        avatar_sprite.scale.set(scale);
    }

    function set_texture(texture) {
        if (!texture) {
            avatar_sprite.texture = PIXI.Texture.EMPTY;
            avatar_sprite.visible = false;
            placeholder.visible = true;
            return;
        }

        avatar_sprite.texture = texture;
        fit_sprite_to_circle(texture);
        avatar_sprite.visible = true;
        placeholder.visible = false;
    }

    container.set_texture = set_texture;
    return container;
}