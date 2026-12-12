import * as PIXI from './../node_modules/pixi.js/dist/pixi.mjs';
import { create_progress_bar} from './progress_bar.js';
import { create_timer_badge } from './timer_badge.js';
import { create_user_badge } from './user_badge.js';

export function create_hud () {
    const progress_bar = create_progress_bar()
    progress_bar.position.set(355, 50)

    const time_badge = create_timer_badge()
    time_badge.position.set(775, 120)

    const user_badge = create_user_badge()
    user_badge.position.set(775, 60)

    const allHud = new PIXI.Container();

    allHud.addChild(progress_bar);
    allHud.addChild(time_badge);
    allHud.addChild(user_badge);

    allHud.set_value = progress_bar.set_value
    allHud.set_seconds = time_badge.set_seconds
    
    return allHud
}