"use strict";
{
    const C3 = globalThis.C3;

    C3.Plugins.PaulPlay_HideHomebutton.Instance = class HideHomebuttonPluginInstance extends globalThis.ISDKInstanceBase {
        constructor() {
            super();

            const properties = this._getInitProperties();


            if (properties) { }
        }

        _release() {
            super._release();
        }

        _saveToJson() {
            return {
                // data to be saved for savegames
            };
        }

        _loadFromJson(o) {
            // load state for savegames
        }


    };
}