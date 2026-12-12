import * as PIXI from './../node_modules/pixi.js/dist/pixi.mjs';
import { create_progress_bar} from './progress_bar.js';
import { create_timer_badge } from './timer_badge.js';
import { create_user_badge } from './user_badge.js';

export function create_hud ({
    progress_bar_base_width = 220,
    badge_radius = 28,
} = {}) {

    const progress_bar = create_progress_bar({ width: progress_bar_base_width });
    const time_badge = create_timer_badge({ radius: badge_radius });
    const user_badge = create_user_badge({ radius: badge_radius });
    const allHud = new PIXI.Container();

    allHud.addChild(progress_bar);
    allHud.addChild(time_badge);
    allHud.addChild(user_badge);

    function resize_layout(window_width, window_height) {
        if (!window_width || !window_height) return;

        const padding = Math.max(12, Math.min(28, window_width * 0.04));

        const badge_scale = Math.max(0.7, Math.min(1, window_width / 420));
        user_badge.scale.set(badge_scale);
        time_badge.scale.set(badge_scale);

        const effective_radius = badge_radius * badge_scale;
        const right_x = window_width - padding - effective_radius;

        // іконка + таймер по правому краю
        user_badge.position.set(right_x, padding + effective_radius);
        time_badge.position.set(right_x, padding + effective_radius * 2 + 12 + effective_radius);

        // Прогресс-бар занимает место слева до правого блока с учётом зазора
        // const right_reserved = effective_radius * 2 + padding * 2 + 12;
        // const available_width = Math.max(90, window_width - padding - right_reserved);
        const available_width = Math.max(90, window_width - padding);
        const bar_scale = Math.min(1, available_width / progress_bar_base_width);

        progress_bar.scale.set(bar_scale);
        progress_bar.position.set(padding, padding + 8);
    }

    allHud.resize = resize_layout;
    allHud.set_value = progress_bar.set_value;
    allHud.set_seconds = time_badge.set_seconds
    allHud.set_avatar = user_badge.set_texture;
    return allHud
}