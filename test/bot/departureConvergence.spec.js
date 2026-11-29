import ava from 'ava';

import {
    airborneDepartureState,
    convergingDeparture,
    plannedDepartureState
} from '../../src/assets/scripts/client/bot/botA/departureConvergence';
import { RunwayIndex } from '../../src/assets/scripts/client/bot/botRules';
import { createAircraft, createObservation, createRunway } from './_observationFixture';

const fix = (name, x, y) => ({
    name, x, y, vectorHeading: null, altitudeMinimum: null, altitudeMaximum: null
});

// two parallel runways 36L/36R, 1.5 nm apart, thresholds at y = 0
const airportWithParallels = (observation) => ({
    ...observation.airport,
    elevation: 0,
    departureRunway: '36L',
    runways: [
        [createRunway('36L', 0, -0.75, 0), createRunway('18R', 180, -0.75, 2)],
        [createRunway('36R', 0, 0.75, 0), createRunway('18L', 180, 0.75, 2)]
    ]
});

const holdingShort = (waypoints) => createAircraft({
    callsign: 'NEXT1',
    category: 'departure',
    flightPhase: 'WAITING',
    isOnGround: true,
    x: -0.75,
    y: 0,
    altitude: 0,
    groundSpeed: 0,
    departureRunway: '36L',
    arrivalRunway: null,
    waypoints
});

const airborne = (waypoints, overrides = {}) => createAircraft({
    callsign: 'GONE1',
    category: 'departure',
    flightPhase: 'CLIMB',
    x: 0.75,
    y: 2,
    altitude: 1000,
    heading: 0,
    groundTrack: 0,
    groundSpeed: 180,
    departureRunway: '36R',
    arrivalRunway: null,
    waypoints,
    clearance: {
        altitudeMode: 'HOLD', altitude: 5000, headingMode: 'LNAV', heading: null, speedMode: 'HOLD', speed: 250
    },
    ...overrides
});

ava('plannedDepartureState() starts on the runway and climbs once airborne', (t) => {
    const runway = createRunway('36L', 0, 0, 0);
    const departure = holdingShort([fix('ONE', 0, 20)]);

    const rolling = plannedDepartureState(departure, runway, 0, 30);
    const climbing = plannedDepartureState(departure, runway, 0, 100);

    t.is(rolling.altitude, 0);
    t.true(climbing.altitude > 1500);
    t.true(climbing.y > 2);
});

ava('airborneDepartureState() follows the route in LNAV and stops at the cleared altitude', (t) => {
    const aircraft = airborne([fix('EAST', 10.75, 2)]);
    const later = airborneDepartureState(aircraft, 120);

    // heading north, but its route turns it east
    t.true(later.x > 5);
    t.is(later.altitude, 5000);
});

ava('convergingDeparture() finds the airborne departure whose route the new one would meet', (t) => {
    const observation = createObservation();

    observation.airport = airportWithParallels(observation);

    const runwayIndex = new RunwayIndex(observation.airport);
    // both SIDs lead to the same point 8 nm north, at the same height: they meet there
    const merge = fix('MERGE', 0, 8);
    const leader = airborne([merge], { altitude: 400, groundSpeed: 160 });
    const departure = holdingShort([merge]);

    observation.aircraft = [leader, departure];

    t.is(convergingDeparture(departure, observation, runwayIndex, 3.5), leader);
});

ava('convergingDeparture() lets diverging routes go', (t) => {
    const observation = createObservation();

    observation.airport = airportWithParallels(observation);

    const runwayIndex = new RunwayIndex(observation.airport);
    const leader = airborne([fix('EAST', 20, 10)], { altitude: 400, groundSpeed: 160 });
    const departure = holdingShort([fix('WEST', -20, 10)]);

    observation.aircraft = [leader, departure];

    t.is(convergingDeparture(departure, observation, runwayIndex, 3.5), null);
});
