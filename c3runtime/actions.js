"use strict";
{
    globalThis.C3.Plugins.PaulPlay_HideHomebutton.Acts = {
        ImmersiveMode()
        {
            ScreenEdgesPlugin.setPreferredEdges(['all'], function()
            {
                console.log('success!');
            }, function(err)
            {
                console.log('ERROR: ', err);
            });
        },

        ExitImmersiveMode()
        {
            ScreenEdgesPlugin.setPreferredEdges([], function()
            {
                console.log('success!');
            }, function(err)
            {
                console.log('ERROR: ', err);
            });
        }
    };
}