# The simulations on a phone: how each one was made

Laptops are not touched by any of this (`porting_context.md`, "The laptop is the truth"). Each game has its own
phone version in a `*Phone` file (Feynman: `FeynmanHouse`), which uses the simulation's own state and physics.
Earlier phone layouts (PRs 31 and 33) fitted the laptop's parts on the screen and missed what the games are about.
Here the question came first: what must the player see and feel at the same moment?

One frame for all: a single bar on top (logo, way back, Demo Video, theme, the message that phone mode is still in
development), then the game on the rest of the first screen, controls included. What is only read comes below.
Checked at 360x560, 412x780, 640x280 and 863x330, with touch.

## Neural Net Lego
- **Together:** the diagram and the code. Every tap on one must be seen in the other.
- **Made:** diagram and code always both in view. Tapping a layer opens large controls for it and marks its lines of
  code; every change flashes the lines it changed and scrolls to them. The lines are found by asking the code
  generator what would differ, so it holds in all four frameworks.
- **Thrown out:** the laptop drawing scaled down (targets of a few millimetres), and code below the diagram on a
  scrolling page (cause and effect never in one view). New random weights at every tap: on a phone the old weights
  stay, so that only what was tapped changes.

## Sequence Convergence
- **Together:** ε, its band, the terms it catches, and N.
- **Made:** the definition is written with the current values above the plot. A finger slides along the plot to check
  a term; ‹ › go one term at a time. In the challenge that same finger tries N, so no keyboard covers the plot.
- **Thrown out:** typing N; tapping single points (200 terms on 330 pixels). After "Too low", the laptop shows the
  answer; the phone shows the terms that still escape.

## Matrix Transforms
- **Together:** the ball, the slider and the nine numbers.
- **Made:** the numbers a slider moves stand out, in the color of their axis for the non-uniform scale. The panel keeps
  its height, so the ball does not jump.
- **Thrown out:** starting a rotation around z, where the red and blue halves do not seem to move. It starts around y.

## Colliding Projectile
- **Together:** the aim, the launch, the path, and angle, speed, wind and air.
- **Made:** the drawing with everything that shapes the path right below or beside it; a longer aiming arrow, and lines
  thick enough for the smaller drawing. Data collection comes after the first screen.

## Electromagnetic Generator
- **Together:** the whole chain from the water to the light, with EMF, current and power.
- **Made:** a water slider among the others, in place of a box that only showed the speed; the faucet and the compass
  can still be dragged, with a larger place to take them.

## Earnshaw's Theorem
- **Together:** the charge, the arrows on its ring, Release, and why no place can hold it.
- **Made:** the drawing is closer to the charges, and the ring's arrows are longer.
- **Thrown out:** a first text said that there are always arrows both ways. At the center all of them point out, so
  it now says only what is always true.

## Feynman's blocks
- **Together:** the blocks that can be seen, the instruments, and the account of all 28.
- **Made:** one room fills the screen, so a block is as large as a fingertip; the account stays on top of whichever
  room is open. Measurements are saved with one tap and named by themselves; the calculator takes them by tapping.
- **Thrown out:** the laptop rooms scaled into a frame (blocks and words far too small), dialogs that ask for a name,
  and showing the right number next to a wrong answer.

## Rounds with a fresh judge
