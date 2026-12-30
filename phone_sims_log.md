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

### Round 2: Projectile held up, Sequence but for one thing; the other five not yet
- **Matrix:** the names of the axes were cut off on tall phones. The camera stepped back as the ball grew, so the ball
  seemed to stop growing: now it stands still while a slider moves. The angle has the whole width, and holds on at
  every 45°, where the numbers are easiest to read.
- **Projectile:** a flight stopped in the air no longer replaces the path to compare with. The constants name the 5%
  that the ground takes.
- **Generator:** the electrons hardly moved, or jumped: the drawing multiplies the current by the clock. On the phone
  they now go to and fro as the alternating current does. Real arrowheads, fainter where the field is weaker, and a
  needle that can be read. Small values are in mV and µW instead of 0.00.
- **Earnshaw:** between two charges is another point without a field, and there a released charge could hover under the
  words "it runs away". Now it follows the field everywhere, and gets a tiny push wherever there is none.
- **Sequence:** 0.100 < 0.100 was called true, a rounding error. In the challenge a guess is written with "?", and after
  the check with ✓ or "✗ false".
- **Lego:** a tap on a layer shows that layer's lines again after a change, and an extra tap after deleting no longer
  loads the example over the player's network.
- **Feynman:** blocks lie on a grid and don't cover each other, also after turning. A right count of only some places
  now says how many blocks are missing and asks where you have not looked.

### Round 3: Matrix, Projectile, Generator, Lego and Sequence held up; Earnshaw and Feynman not yet
- **Earnshaw:** after a tap on the picture, the next drag lost the charge. The browser reported that the mouse had left,
  and there is no mouse. A charge that was put onto a fixed one was said to have fallen.
- **Feynman:** the open toy box could hardly be closed: the browser moves a touch to the nearest button, and that was a
  block. Now Close has its own place. The ruler hid a counted block, so the floor is now above it. A thing can be
  dropped with the finger or with its middle over the place.
- **Sequence:** "144 terms from N on" was false: there are infinitely many. Now "From N on, all 144 shown are inside."
- **Matrix:** dots at the back are dimmer, so that front and back can be told apart; the names of the axes stay in sight.
- **Projectile:** when the ball only rolls, the next launch can be made.
- **All that move step by step:** at most 60 steps a second, so a phone with a faster screen doesn't play them faster.

### Round 4: Earnshaw held up; Feynman close
- **Feynman:** a sum with an old and a new water level was told that the old one was the mistake, but both are needed
  to find what one block adds. Now the old one is only blamed when nothing newer is in the sum. A message about the box,
  the window, the rug or the ruler changes when the thing does. While blocks lie in the open, only the title of the
  garden or the rug covers them again.

### Round 5: Feynman, two messages
- A learner who measures, adds one block, measures again and finds how many there *were* had thought well, and was told
  "Not right yet". Now: "8 was right before a block moved. How many are there now?"
- In a full tub one more block could not be tried, but the hint asked for it. Now it says what does help.
- Both were fixed and played again, without another judge.

### Round 6: Feynman, four judges, one after the other
- The calculator looked only at the number, so nonsense could win: 12 blocks + 16 oz = 28, or the 8 inches of water
  saved as the 8 blocks in the tub. Now it carries ounces and inches along (weight ÷ weight is a number of blocks, a
  weight isn't), and a right number has to come from the place it is about. For the total every place with blocks
  has to be in the sum. Numbers that the player typed count as the player's own responsibility.
- After a block has moved, the total shows "28?" until it is counted again. An earlier total or an old count is no
  proof of 28. An earlier total does help to find the toy box or the tub: 28 minus all the others is a sound way.
- The next judge found two things. A typed 22 beside the 6 blocks in sight still made 28: now a total with a typed number
  needs both doors open, the box weighed and the water measured. And a full tub said "Reset" where one more reading
  is enough: now it asks to save the height and how many blocks were added.
- A third judge: the calculator stayed on the last place, so a right sum for the tub was called wrong for the toy box, and
  took its ✅ away. Now it opens for what is not found yet, says "This fits 🛁 Bathtub" and keeps the sum, and a wrong
  sum doesn't replace a right answer. Dividing by the weight of two blocks gets its own hint.
- A fourth judge: 12 + 2 + (31 − 16) ÷ 3 + 4 is as good a count of the places so far as 12 + 2 + 5 + 4, and now gets the
  same answer, "5 blocks missing". Two water levels with several blocks between them get their own hint.
- A fifth judge, on the live site: held up, nothing that must be fixed. Two small things were taken over: forgetting the
  weight of the empty box, or the water without blocks, gets its own hint; and in the full tub it is Dennis who takes a
  block out.
