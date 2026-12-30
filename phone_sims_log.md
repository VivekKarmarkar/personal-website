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
- **Thrown out:** a first text said that there are always arrows both ways. With a
  fixed charge inside the ring that is false, so it now says only what is always true.

## Feynman's blocks
- **Together:** the blocks that can be seen, the instruments, and the account of all 28.
- **Made:** one room fills the screen, so a block is as large as a fingertip; the account stays on top of whichever
  room is open. Measurements are saved with one tap and named by themselves; the calculator takes them by tapping.
- **Thrown out:** the laptop rooms scaled into a frame (blocks and words far too small), dialogs that ask for a name,
  and showing the right number next to a wrong answer.

## Rounds with a fresh judge

### Round 1: none of the seven held up
- **Earnshaw:** released at the center, the charge only trembled for seconds, as if it were stable: the opposite of the
  lesson. Now a tiny push, and it runs away, slowly at first and then faster. The arrows on the ring were specks; now
  they are half as many, clear, and the other vectors leave room for them. The words follow what happens.
- **Generator:** the bulb was at its brightest from the first settings on, and a paused machine ignored the sliders.
  Now the light grows over the whole range, the peak values answer at once, and a small trace shows the EMF of the
  last seconds: faster water, a higher and quicker wave.
- **Projectile:** two launches could not be compared. Now the last path stays as a dotted line. Walls and ceiling can
  be seen. "e is what a bounce leaves of the speed" was wrong: it is the speed into the surface.
- **Matrix:** a turn around z could not be seen, as the ball is colored by z. Now a yellow patch can be followed. The
  camera steps back for large scales.
- **Sequence:** for a small ε it named an N from the 200 terms on the plot, which was false (1/√n < 0.01 needs 10001).
  Now N is the true one, "beyond these terms" when it is. Red always means outside the band. Every challenge has its
  answer on the plot.
- **Lego:** in the optimized code, a tap could turn it into raw code without a word, with the changed line out of
  sight. Now it says so, and every tap brings its own line into view.
- **Feynman:** blocks could not be taken out of the toy box; the wrong block came out; blocks lay on top of each other.
  The best lesson was missed: when a block had moved after counting, a right formula was called wrong. Now such a
  measurement is marked "old" and the game says to measure again. Typing 28 no longer wins.
