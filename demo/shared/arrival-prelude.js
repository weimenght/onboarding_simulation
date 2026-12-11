/* Shared pre-opening illustrations for projection and Participant. */
const preludeArt='../shared/prelude.svg';
function velvetPrelude(){
 return '<svg class="journey-camera" data-prelude="" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="'+preludeArt+'" width="1600" height="1000"/></svg>';
}
function arrivalPrelude(scene){
 const artwork={
  welcome:`<ellipse cx="960" cy="814" rx="390" ry="128" fill="url(#pool)" opacity=".63"/><path d="M600 785V461a360 360 0 0 1 720 0v324" fill="none" stroke="#030810" stroke-width="38"/><path d="M610 785V456a350 350 0 0 1 700 0v329" fill="none" stroke="url(#brass)" stroke-width="14"/><path d="M620 785V456a340 340 0 0 1 680 0v329" fill="none" stroke="#507469" stroke-width="7" opacity=".64"/>
   <path d="M654 786V456a306 306 0 0 1 612 0v330M700 786V456a260 260 0 0 1 520 0v330" fill="none" stroke="#96a780" stroke-opacity=".48" stroke-width="3"/>
   <path d="M960 180V775M960 775L720 1000M960 775l240 225" stroke="url(#brass)" stroke-width="3" opacity=".8"/>
   <ellipse cx="960" cy="796" rx="220" ry="32" fill="url(#pool)"/>`,
  identity:`<ellipse cx="960" cy="505" rx="430" ry="350" fill="url(#pool)" opacity=".32"/><g fill="none" stroke="url(#brass)" stroke-width="6">
   <path d="M575 382V235h154m462 0h154v147M575 618v147h154m462 0h154V618"/>
   <rect x="670" y="140" width="580" height="720" rx="64" stroke-opacity=".28"/><path d="M710 170h500M710 835h500" stroke="#8ba696" stroke-width="1" opacity=".45"/>
   <path d="M518 500h66m752 0h66M960 95v50m0 710v50" stroke-opacity=".6"/>
   </g><circle cx="960" cy="500" r="390" fill="none" stroke="#c3d1a1" opacity=".17"/>`,
  groups:`<ellipse cx="970" cy="766" rx="410" ry="70" fill="url(#pool)"/>
   <g transform="translate(730 500) rotate(-16)"><rect x="11" y="18" width="225" height="225" rx="45" fill="#060c14" opacity=".86"/><rect width="225" height="225" rx="45" fill="url(#metal)" stroke="url(#brass)" stroke-width="4"/><rect x="9" y="9" width="207" height="207" rx="37" fill="none" stroke="#bdd6ac" stroke-opacity=".24" stroke-width="2"/>
   <g fill="url(#pip)"><circle cx="56" cy="56" r="12"/><circle cx="113" cy="113" r="12"/><circle cx="169" cy="169" r="12"/></g></g>
   <g transform="translate(1035 360) rotate(16)"><rect x="11" y="18" width="225" height="225" rx="45" fill="#060c14" opacity=".86"/><rect width="225" height="225" rx="45" fill="url(#metal)" stroke="url(#brass)" stroke-width="4"/><rect x="9" y="9" width="207" height="207" rx="37" fill="none" stroke="#bdd6ac" stroke-opacity=".24" stroke-width="2"/>
   <g fill="url(#pip)"><circle cx="56" cy="56" r="12"/><circle cx="169" cy="56" r="12"/><circle cx="56" cy="169" r="12"/><circle cx="169" cy="169" r="12"/></g></g>`,
  team:`<ellipse cx="960" cy="622" rx="360" ry="162" fill="url(#pool)"/>
   <path d="M700 550v31c0 72 116 132 260 132s260-60 260-132v-31Z" fill="#091419" stroke="#466859" stroke-width="3"/><ellipse cx="960" cy="550" rx="260" ry="130" fill="url(#metal)" stroke="url(#brass)" stroke-width="6"/>
   <ellipse cx="960" cy="550" rx="193" ry="92" fill="none" stroke="#bdd18d" stroke-width="2" opacity=".65"/>
   ${[[960,337],[1235,445],[1235,667],[960,762],[685,667],[685,445]].map(([x,y])=>`<ellipse cx="${x}" cy="${y+10}" rx="54" ry="29" fill="#060d15"/><ellipse cx="${x}" cy="${y}" rx="51" ry="27" fill="url(#metal)" stroke="#9aac79" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="#d7edaa"/>`).join('')}`
 };
 if(!artwork[scene])return velvetPrelude();
 return `<svg class="journey-camera" data-prelude="${scene}" viewBox="300 60 1220 880" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><linearGradient id="brass" x2="80%" y2="100%" gradientUnits="objectBoundingBox"><stop stop-color="#526954"/><stop offset=".47" stop-color="#d1e3a2"/><stop offset="1" stop-color="#596849"/></linearGradient>
 <linearGradient id="metal" x2="60%" y2="100%" gradientUnits="objectBoundingBox"><stop stop-color="#42625a"/><stop offset=".45" stop-color="#182c2b"/><stop offset="1" stop-color="#090f17"/></linearGradient>
 <radialGradient id="pip" cx="34%" cy="28%" r="72%"><stop stop-color="#eff9ce"/><stop offset=".6" stop-color="#bada89"/><stop offset="1" stop-color="#638d54"/></radialGradient><radialGradient id="pool"><stop stop-color="#a9c86a" stop-opacity=".38"/><stop offset="1" stop-color="#6a9a6a" stop-opacity="0"/></radialGradient>
 </defs><image href="${preludeArt}" width="1600" height="1000"/><rect width="1600" height="1000" fill="#080d15" opacity=".52"/><ellipse cx="960" cy="780" rx="650" ry="170" fill="url(#pool)" opacity=".18"/>${artwork[scene]}</svg>`;
}
