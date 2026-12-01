// ==UserScript==
// @name         Shergood radar aircraft links
// @namespace    http://tampermonkey.net/
// @version      2026-06-09
// @description  Adds links to aircraft profiles to the list of flights
// @author       Annabelle Puddles
// @match        *://*.shergoodaviation.com/radar.php*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=shergoodaviation.com
// @grant        none
// ==/UserScript==

window.displayFlightList = function(tag,eltOnly)
{
  var elem = document.getElementById(tag);
  if (!elem) return;
  if (!aircraftXML) return;

    /*
   if (elem.firstChild == null) {
      var hide = document.createElement('div');
      elem.appendChild(hide);
      var cs = "";
      if (hideParked) cs = "checked";
      hide.innerHTML = "<input id=cbHideParked type=checkbox "+cs+">Hide Parked";
  }

  while (elem.firstChild.nextChild)
      elem.removeChild(elem.firstChild.nextChild);
*/

  while (elem.firstChild)
      elem.removeChild(elem.firstChild);

  if (!eltOnly) {
      var hide = document.createElement('div');
      elem.appendChild(hide);
      var cs = "";
      if (hideParked) cs = "checked";
      hide.innerHTML = "<input id=cbHideParked onchange='hideParkedChange(this);' type=checkbox "+cs+">Hide Parked";
  }

  for (var o = aircraftXML.firstChild;o != null;o = o.nextSibling) {
    if (o.nodeType != 1) continue;
    var id = o.getAttribute('uuid');

    var isPrimary = aircraft[id].isPrimary;
    if (isPrimary) continue;

    var squawk = aircraft[id].squawk;
    var type = aircraft[id].type;
    var vtype = aircraft[id].vtype;
    var nnum = aircraft[id].nnum;
    var flnum = aircraft[id].flnum;
    var alt = aircraft[id].h;
    var gx = aircraft[id].gx;
    var gy = aircraft[id].gy;
    var dx = aircraft[id].dx;
    var dy = aircraft[id].dy;
    var fpl = aircraft[id].fpl;
    var elt = aircraft[id].elt;
    if (fpl != "") fpl = " "+fpl;

    var alarm = elt;// || squawk == "7500" || squawk == "7600" || squawk == "7700";

     if (dx*dx + dy*dy == 0.0 && !alarm && hideParked) continue;

    if (eltOnly && !alarm)
      continue;

    var linkClass = 'normLink';
    if (alarm) {
      linkClass = 'redLink';
    }

    var flight = document.createElement('div');

    var iconType = 'airplane';
    if (vtype == 'sea') iconType = 'boat';

    var iconColor = 'red';
      if (aircraft[id].friend) iconColor = 'green';

    var text = "<div><img src='../img/"+iconType+"-"+iconColor+"-16.png'><span class="+linkClass+" onclick='gotoMapLocation("+gx+","+gy+")'>"+getIdentifier(id)+"</span>";
    if (type != "" && (aircraft[id].modes & 0x50))
      text += " - <a href='aircraft-status.php?n="+nnum + "' target='blank' class='normLink'>"+type+"</a>";
    text += "</div>";

    if (fpl != "")
      text += "<div style='padding-left: 25px; width:300px; word-wrap:break-word;'>"+fpl+"</div>";

    if (alarm && isQuencher) {
      text += "<div><span class=normLink onclick='quenchTrack(\""+id+"\");'>[Quench]</span></div>";
    }

    flight.innerHTML = text;

    elem.appendChild(flight);
  }
}
