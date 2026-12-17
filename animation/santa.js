/* ==========================================================================
   Santa sleigh: script
   Fills every empty <div class="santa"></div> with the animated sleigh.
   Works with any number of .santa divs on the page.
   Add class "fly" to make him cross his parent from left to right.
   ========================================================================== */
(function () {
  // One reindeer, facing right, drawn in place (no <use>, so every
  // browser animates the legs). x/y = middle of its body.
  function deer(x, y, delay) {
    return `
    <g transform="translate(${x},${y})">
      <g class="santa-deer" style="animation-delay:${delay}s">
        <g transform="translate(14,8)"><line class="santa-leg a" x1="0" y1="0" x2="0" y2="24"/></g>
        <g transform="translate(6,8)"><line class="santa-leg b" x1="0" y1="0" x2="0" y2="24"/></g>
        <g transform="translate(-12,8)"><line class="santa-leg b" x1="0" y1="0" x2="0" y2="24"/></g>
        <g transform="translate(-20,8)"><line class="santa-leg a" x1="0" y1="0" x2="0" y2="24"/></g>
        <ellipse cx="0" cy="0" rx="24" ry="11" fill="#8b5a2b"/>
        <circle cx="-25" cy="-4" r="4" fill="#fff"/>
        <path d="M14 -4 L28 -22 L35 -17 L22 2 Z" fill="#8b5a2b"/>
        <ellipse cx="37" cy="-24" rx="9" ry="6" fill="#8b5a2b" transform="rotate(20 37 -24)"/>
        <path d="M33 -30 L31 -42 M31 -38 L25 -42 M31 -38 L37 -44" stroke="#d9b382" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <circle cx="40" cy="-26" r="1.4" fill="#111"/>
        <circle cx="45" cy="-22" r="3" fill="#3b2a1a"/>
      </g>
    </g>`;
  }

  function santaSvg() {
    return `
<svg viewBox="0 0 560 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g class="santa-float">
    <!-- reins -->
    <path d="M150 74 L450 74" stroke="#5a3b1e" stroke-width="1.5" fill="none"/>

    <!-- four reindeer -->
    ${deer(230, 88, -0.45)}
    ${deer(300, 88, -0.3)}
    ${deer(370, 88, -0.15)}
    ${deer(440, 88, 0)}
    <circle class="santa-nose" cx="485" cy="66" r="3.8"/>

    <!-- sleigh runner and struts -->
    <path d="M12 120 H162 Q176 120 172 104" stroke="#d4a017" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M40 120 V100 M125 120 V100" stroke="#d4a017" stroke-width="3" stroke-linecap="round"/>

    <!-- gift sack -->
    <circle cx="46" cy="62" r="19" fill="#8d5524"/>
    <path d="M38 46 Q46 38 54 46" stroke="#5a3b1e" stroke-width="3" fill="none" stroke-linecap="round"/>

    <!-- sleigh body -->
    <path d="M22 70 H162 Q168 102 142 102 H46 Q22 102 22 70 Z" fill="#c1272d"/>
    <path d="M26 78 H160" stroke="#d4a017" stroke-width="3"/>

    <!-- Santa -->
    <rect x="68" y="42" width="40" height="34" rx="12" fill="#d62828"/>
    <circle cx="88" cy="34" r="11" fill="#f4c7a1"/>
    <ellipse cx="88" cy="42" rx="11" ry="8" fill="#fff"/>
    <circle cx="84" cy="32" r="1.4" fill="#222"/>
    <circle cx="92" cy="32" r="1.4" fill="#222"/>
    <polygon points="76,28 100,28 104,8" fill="#d62828"/>
    <rect x="75" y="26" width="26" height="5" rx="2.5" fill="#fff"/>
    <circle cx="105" cy="7" r="4" fill="#fff"/>
    <path d="M104 56 L150 74" stroke="#d62828" stroke-width="6" stroke-linecap="round"/>
    <circle cx="151" cy="74" r="3.5" fill="#fff"/>
  </g>
</svg>`;
  }

  // Fly mode needs a parent that is positioned, clips him, and has a height
  function prepFly(el) {
    const parent = el.parentElement;
    if (!parent) return;
    if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
    parent.style.overflow = 'hidden';

    const fit = function () {
      parent.style.minHeight = (el.offsetHeight + 24) + 'px';
    };
    fit();
    window.addEventListener('resize', fit);
  }

  function init() {
    document.querySelectorAll('.santa').forEach(function (el) {
      if (!el.querySelector('svg')) el.innerHTML = santaSvg();
      if (el.classList.contains('fly')) prepFly(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();