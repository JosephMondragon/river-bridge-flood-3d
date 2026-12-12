// River Bridge flood viewer: the only file you need to edit.
// After each change, commit it on GitHub and reload the page (Ctrl+F5).
window.VIEWER_CONFIG = {
  // 1. Cesium ion token: ion.cesium.com > Access Tokens > your viewer token.
  //    Scope assets:read only; Selected assets = your DGN asset(s) + Google
  //    Photorealistic 3D Tiles; Selected URLs = your GitHub Pages address.
  ionToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6IkN0VWtmSERyajhyLTEwNkQiLCJqdGkiOiJjNWFjYWY1OC0zMGYyLTQ5OGQtOTZiNi1jMDhiMzQ1MDQ3MDAiLCJpZCI6NTY1Nzc3LCJzdWIiOiJqYW1vbmRyYSIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJmbG9vZC12aWV3ZXIiLCJpYXQiOjE3OTY4Njk3NzR9.bAKSqZs6L3yEiLW9N3SaLXZMCo2JcR-V5q-q9Xj1fEM",

  // 2. Asset ID of the tiled DGN (the number shown in My Assets).
  //    0 = no model yet: the page still opens on the real causeway in 3D.
  modelAssetId: 6250619,

  // Optional, fallback route only: separate assets per layer (0 = not used).
  // If you upload the water surfaces / barrier as separate files, put their
  // IDs here and the buttons switch whole assets on and off instead of levels.
  layerAssets: { water2026: 0, water2050: 0, water2070: 0, barrier: 0 },

  // 3. Vertical correction in metres, applied to every model asset.
  //    See vertical_offset.md. The DGN's GCS declares NAVD88 but its Z values are
  //    m MSL, so with Height Reference = NAVD88 the correction is -0.244.
  //    If ion ignored NAVD88 (model floats ~26 m up): -0.244 + N, with
  //    N = -25.754 m (GEOID18 at the bridge) -> -25.998.
  //    2026-12-09: ion ignored NAVD88 (model sat ~26 m high in the debug view), so -25.998.
  heightOffsetM: -27.25,
  // Small horizontal nudge if the model sits a few metres off (metres).
  eastOffsetM: 0,
  northOffsetM: 0,

  // 4. Level names. Each entry is a regular expression tested against the
  //    level (category) name ion keeps for each element. Open the page with
  //    ?debug=1 to see the real level names, then adjust these.
  levels: {
    // Exact level names from the flood DGN (scripts/make_payload.py).
    water2026: "FLOOD_Q50_2026_WSE",
    water2050: "FLOOD_Q50_2050_WSE",
    water2070: "FLOOD_Q50_2070_WSE",
    barrier: "PROPOSED_BARRIER_3_2M",
    terrain: "FLOOD_TERRAIN_DTM",
    // Always hidden online: level CL holds a 56 m vertical centreline marker
    // from the original Bridge Master that shows as a white line in Cesium.
    hidden: "^(CL|BRIDGE_CHECKS|FLOOD_LABELS|SCOUR|Seawall and Dock|Mechanics|Cut Geometry|A-.*|S-.*|Piles|Misc Wood|Misc Hardware|Misc Infrastructure|Guard and Hand Rail|Hand Rail)$",
  },
  // Single elements to hide (ids from the ?debug=1 click log). 3298534907229 = the flat
  // NOT_ASSESSED footprint slab floating around the west bascule pier base.
  hiddenElements: ["3298534907229"],
  // Property that holds the level name. Leave "" to detect it automatically.
  levelProperty: "",

  // 5. Camera views: [longitude, latitude, height m (ellipsoid), heading deg, pitch deg].
  //    In ?debug=1 mode press V to print the current view, then paste it here.
  views: {
    overview: [-80.1186, 26.0905, 1250, 0, -38],
    westLow: [-80.1262, 26.0975, 220, 20, -32],
    bridge: [-80.1176, 26.0968, 210, 330, -22],
    eastApproach: [-80.1110, 26.0985, 230, 250, -30],
  },
  startView: "overview",
  startWater: "2026",
};
