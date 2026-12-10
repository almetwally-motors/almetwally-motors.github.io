/* METWALY MOTORS — doors v3 (experimental, flag off by default)
   Image: Pexels #20212565 (Pexels License, free for commercial use) - side view studio shot,
   cropped + graded locally. Door mask cut by hand on the real shut lines. */
window.MM_DOORS = {
  enabled: false,          // production stays on the static hero until approved
  car: "assets/doors/1-car-side-graded.jpg",
  door: "assets/doors/2-door-front.png",
  box: { left: 32.7, top: 30.5, width: 20.1, height: 41.4 },  // % of the stage
  openDeg: 62,             // hinge on the front edge; positive = door swings into the cabin, away from camera
  panelDelay: 1.0,         // panel starts after ~70% of the door travel
  items: ["اتصل بينا", "واتساب", "مكان المعرض", "العربية الجاية"]
};
