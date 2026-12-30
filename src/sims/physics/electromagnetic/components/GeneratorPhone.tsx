import { Stage, Slide, Chip } from '../../../../components/phone/PhoneParts';
import { SimulationScene2D } from './SimulationScene2D';
import { SimulationState } from '../hooks/useSimulationState';
import { MagneticDipole2D } from '../lib/dipoleField';
import { CircularCoil2D, calculateInducedCurrent, calculatePower } from '../lib/flux';
import { PHYSICS_CONSTANTS } from '../lib/constants';
import './GeneratorPhone.css';

interface GeneratorPhoneProps {
  state: SimulationState;
  magneticDipole: MagneticDipole2D;
  circularCoil: CircularCoil2D;
  onUpdateState: (updates: Partial<SimulationState>) => void;
}

// The generator on a phone. The point is the chain from the water to the light: the whole machine, the values of
// EMF, current and power, and everything that feeds the chain are on the screen together.
export function GeneratorPhone({ state: given, magneticDipole, circularCoil, onUpdateState }: GeneratorPhoneProps) {
  const set = (key: keyof SimulationState) => (value: number | boolean) => onUpdateState({ [key]: value });

  // The peak of each value follows from the settings (the same formula as in useSimulationState), so it answers a
  // slider at once, also while paused, and can be read. How it swings in between is seen on the bulb and the EMF trace.
  const distance = Math.hypot(magneticDipole.position.x - circularCoil.center.x, magneticDipole.position.y - circularCoil.center.y);
  const field = (PHYSICS_CONSTANTS.MAX_FIELD_STRENGTH * magneticDipole.strength) / distance ** 2;
  const peakEMF = circularCoil.turns * field * circularCoil.area * ((given.rpm * 2 * Math.PI) / 60);
  const at = (emf: number) => {
    const current = calculateInducedCurrent(emf, PHYSICS_CONSTANTS.COIL_RESISTANCE);
    return { inducedEMF: emf, inducedCurrent: current, power: calculatePower(current, PHYSICS_CONSTANTS.COIL_RESISTANCE) };
  };
  const peak = at(peakEMF);
  const state = { ...given, ...at(peakEMF * Math.sin(given.magnetRotation)) };
  // Three digits with the prefix that fits, so that a small value is not shown as zero
  const written = (value: number, unit: string) => {
    const [factor, prefix] = value >= 1 || value === 0 ? [1, ''] : value >= 1e-3 ? [1e3, 'm'] : [1e6, 'µ'];
    const shown = value * factor;
    return `${shown.toFixed(shown >= 100 || shown === 0 ? 0 : shown >= 10 ? 1 : 2)} ${prefix}${unit}`;
  };
  const values = [
    ['Peak EMF', written(peak.inducedEMF, 'V')], ['Peak current', written(peak.inducedCurrent, 'A')], ['Peak power', written(peak.power, 'W')],
  ];
  const view = <SimulationScene2D state={state} magneticDipole={magneticDipole} circularCoil={circularCoil} onUpdateState={onUpdateState} />;
  const panel = (
    <>
      <div className="gn-values ph-num">
        {values.map(([name, value]) => <span key={name}>{name}<b>{value}</b></span>)}
      </div>
      <Slide label="💧 Water" show={`${state.rpm} RPM`} color="#7dd3fc" min="0" max="120" value={state.rpm} onChange={set('rpm')} />
      <Slide label="🧲 Magnet" show={`${state.magnetStrength}%`} color="#f87171" min="0" max="100" value={state.magnetStrength} onChange={set('magnetStrength')} />
      <Slide label="Loop area" show={`${state.loopArea}%`} color="#fb923c" min="20" max="100" value={state.loopArea} onChange={set('loopArea')} />
      <div className="ph-row gn-last">
        <div className="gn-loops">
          <button aria-label="Fewer loops" disabled={state.loopCount <= 1} onClick={() => onUpdateState({ loopCount: state.loopCount - 1 })}>−</button>
          <span><b>{state.loopCount}</b> loop{state.loopCount > 1 ? 's' : ''}</span>
          <button aria-label="More loops" disabled={state.loopCount >= 10} onClick={() => onUpdateState({ loopCount: state.loopCount + 1 })}>+</button>
        </div>
        <button className={state.isPlaying ? '' : 'ph-go'} onClick={() => onUpdateState({ isPlaying: !state.isPlaying })}>
          {state.isPlaying ? '❚❚ Pause' : '▶ Play'}
        </button>
      </div>
      <div className="ph-row">
        <Chip on={state.showMagneticField} onChange={set('showMagneticField')} color="#93c5fd">Field</Chip>
        <Chip on={state.showElectrons} onChange={set('showElectrons')} color="#fde047">Electrons</Chip>
        <Chip on={state.showCompass} onChange={set('showCompass')} color="#fca5a5">Compass</Chip>
      </div>
    </>
  );
  return (
    <Stage name="generator" view={view} panel={panel}>
      <div className="ph-card">
        <h3>Faraday's Law</h3>
        <p>The water turns the magnet, and the turning magnet changes the magnetic flux through the coil. That drives a current, and the current lights the bulb. Shut the water off and the light goes out.</p>
        <p>Drag the compass to explore the magnetic field.</p>
      </div>
    </Stage>
  );
}
