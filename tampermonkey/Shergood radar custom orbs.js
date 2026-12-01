// ==UserScript==
// @name         Shergood radar custom orbs
// @namespace    http://tampermonkey.net/
// @version      2026-02-21
// @description  Adds custom orbs to the map
// @author       Annabelle Puddles
// @match        *://*.shergoodaviation.com/radar.php*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=shergoodaviation.com
// @grant        none
// ==/UserScript==

// Add custom orbs here
// gx, gy: Global coordinates of the region
// x, y: Region coordinates of the orb
const CUSTOM_ORBS = [
    // Mainland
    {gx: 1024, gy: 987, x: 95, y: 238}, // Crystal
    {gx: 1043, gy: 984, x: 184, y: 64}, // Schwiegermutter
    {gx: 1134, gy: 1037, x: 199, y: 57}, // Playa Del Agua
    {gx: 1134, gy: 1046, x: 85, y: 27}, // Montbard
    {gx: 1004, gy: 995, x: 7, y: 182}, // Kelham
    {gx: 1042, gy: 985, x: 65, y: 230}, // Backdoor
    {gx: 1086, gy: 1002, x: 26, y: 143}, // Hexadecimal
    {gx: 1122, gy: 1066, x: 198, y: 209}, // Padan
    {gx: 1028, gy: 1002, x: 14, y: 104}, // Huron
    {gx: 1008, gy: 1021, x: 30, y: 58}, // Agrius
    {gx: 1022, gy: 989, x: 39, y: 98}, // Houghton

    // Bellisseria
    {gx: 1086, gy: 1009, x: 135, y: 232}, // Malvinas Boxes
    {gx: 1043, gy: 982, x: 235, y: 77}, //Paydirt
];

window.buildOrbList = function() {
    if (!window.orbsXML) return;

    window.orbs = [];

    CUSTOM_ORBS.forEach(orb => {
        const id = crypto.randomUUID();

        window.orbs[id] = {};
        window.orbs[id].id = id;
        window.orbs[id].gx = orb.gx;
        window.orbs[id].gy = orb.gy;
        window.orbs[id].x = orb.x;
        window.orbs[id].y = orb.y;
        window.orbs[id].h = 0;
        window.orbs[id].radius = '-1';
        window.orbs[id].threat = 'unknown';
        window.orbs[id].time = '-1';
        window.orbs[id].name = 'Custom';
        window.orbs[id].creator = '';
        window.orbs[id].recordTime = '';
        window.orbs[id].seeTime = '';
        window.orbs[id].recorder = '';
    });

    for (var o = window.orbsXML.firstChild;o != null;o = o.nextSibling) {
        if (o.nodeType != 1) continue;

        var id = o.getAttribute('id');
        window.orbs[id] = {};

        window.orbs[id].id = id;
        window.orbs[id].gx = parseFloat(o.getAttribute('gx'));
        window.orbs[id].gy = parseFloat(o.getAttribute('gy'));
        window.orbs[id].x = parseInt(o.getAttribute('x'));
        window.orbs[id].y = parseInt(o.getAttribute('y'));
        window.orbs[id].h = parseInt(o.getAttribute('h'));
        window.orbs[id].radius = o.getAttribute('radius');
        window.orbs[id].threat = o.getAttribute('threat');
        window.orbs[id].time = o.getAttribute('time');
        window.orbs[id].name = o.getAttribute('name').escapeHTML();
        window.orbs[id].creator = o.getAttribute('creator').escapeHTML();
        window.orbs[id].recordTime = o.getAttribute('recordTime').escapeHTML();
        window.orbs[id].seeTime = o.getAttribute('seeTime').escapeHTML();
        window.orbs[id].recorder = o.getAttribute('recorder').escapeHTML();
    }
};
