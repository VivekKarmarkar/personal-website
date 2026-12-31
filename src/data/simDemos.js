// The demo video of each simulation, by the simulation's id in simulations.js.
// Without a youtubeId, no Demo Video button is shown and the demo page leads back to the simulation.
// width and height are the video's own, so that its player gets no black bars.
export const simDemos = {
  'earnshaw-theorem': {
    youtubeId: 'j_lmaA_LS6s',
    width: 1312,
    height: 872,
    about: 'Three negative charges sit at the corners of a triangle, and you place a positive charge anywhere between them. At the center the forces cancel, but the smallest push sends the charge away. That is Earnshaw’s theorem: electrostatic forces from fixed charges alone can never hold another charge in stable equilibrium.',
    shows: 'Claude releases the charge at the center and it falls onto a corner. Then Claude drags it to other places, changes the Gaussian surface, switches the field vectors off and on, and releases the charge twice more.',
  },
  'projectile-motion': {
    youtubeId: 'mNYL8XoU0gU',
    width: 900,
    height: 1200,
    about: 'Launch a ball at an angle and speed you choose, and watch it bounce off the ground and the walls. Every bounce takes away some of its speed. You can add air resistance and wind, and see how the path changes.',
    shows: 'Claude launches the ball at 45°, then steeper and faster, then with air resistance, and finally into a headwind that blows it back past where it started. At the end Claude collects the data of a flight and downloads it.',
  },
  'matrix-transforms': {
    youtubeId: 'y3W0TOIS8VM',
    width: 1920,
    height: 1080,
    about: 'A ball made of points shows what a 3×3 matrix does to space. Choose a rotation, a uniform scale or a non-uniform scale, move the sliders, and watch the points and the numbers in the matrix change together.',
    shows: 'Claude rotates the ball about two axes, makes it smaller and larger, stretches it into an ellipsoid with a different scale on each axis, and turns the camera to look at it from other sides.',
  },
  'neural-net-lego': {
    youtubeId: 'LkeZatdYHJY',
    width: 1920,
    height: 1200,
    about: 'Build a neural network like Lego: add layers, add neurons and pick the activation functions. The code for your network appears beside it, in JAX, PyTorch, TensorFlow or Julia.',
    shows: 'Claude builds a network with two hidden layers, changes their activation functions, and goes through the code in all four frameworks. Then Claude moves the input, watches the output change, gives the network new random weights and deletes a layer.',
  },
  'electromagnetic-generator': {
    youtubeId: 'X1lfD2Ibh88',
    width: 1900,
    height: 1132,
    about: 'Water turns a wheel with a magnet on it, the turning magnet changes the magnetic flux through a coil, and the coil lights a bulb. This is Faraday’s law at work. You control the magnet, the coil and the water.',
    shows: 'Claude makes the magnet stronger, gives the coil more and larger loops, and opens the faucet to spin the wheel faster. Then Claude moves the compass around the coil, and shuts the water off to show the bulb going dark.',
  },
  'sequence-convergence': {
    youtubeId: '-mVpP5zjVU4',
    width: 1320,
    height: 1200,
    isGame: true,
    about: 'A sequence converges when, for any tolerance ε, all its terms from some N onward stay within ε of the limit. Here you shrink ε and watch N move to the right. In Challenge Mode you get an ε and have to find the smallest N that works.',
    shows: 'Claude tries a smooth and an oscillating sequence, then plays Challenge Mode on the noisy one. With ε = 0.273, Claude clicks points to check them, sees that n = 46 is still outside, answers N = 47, and wins.',
  },
  'feynman-conservation': {
    youtubeId: 'pbjst-4dAPk',
    width: 1728,
    height: 1080,
    isGame: true,
    about: 'In the Feynman Lectures, a child has 28 indestructible blocks and hides them all over the house. Some are in a toy box you may not open, others under the bathwater. You find their number by weighing the box and measuring the water, just as physicists keep track of energy they can’t see.',
    shows: 'Claude plays the Game: opens the doors, finds the blocks in the garden and under the rug, weighs the toy box, measures the water, and uses the calculator to account for all 28 blocks.',
    howExtra: 'Claude read the page’s code to learn where to drop a block, and the video is sped up by 12%.',
  },
}

export const demoUrl = (simId) => `/sims/${simId}/demo`
