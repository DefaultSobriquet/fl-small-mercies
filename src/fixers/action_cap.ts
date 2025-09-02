import {IStateAware} from "./base";
import {SettingsObject} from "../settings";
import { GameStateController } from "../game_state";

export class ActionCapFixer implements IStateAware {

    private doActionCapNotif = false;

    linkState(state: GameStateController): void {
        state.onActionsChanged((g) => {
            // We need to request permission first!
            // Notify only if not currently on the page since otherwise we trigger this on zero-cost actions.
            if (this.doActionCapNotif && g.actionsLeft == g.actionsCap && document.hidden){
                const _notification = new Notification("Fallen London - Actions fully refreshed!", {
                    body: "Your actions have been fully refreshed!",
                    icon: "https://images.fallenlondon.com/icons/actionssmall.png"
                });
            }
        })
    }

    applySettings(settings: SettingsObject): void {
        this.doActionCapNotif = settings.action_cap_notifs as boolean;
    }
}
