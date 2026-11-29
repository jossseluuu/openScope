import { headingVector } from '../botGeometry';

/**
 * Converging SIDs (Bot A): before a takeoff, the planned departure is followed along its SID for a
 * few minutes against the departures already airborne from other runways. The safety shield only
 * checks that simultaneous departures from parallel runways start on diverging tracks (ICAO Doc 4444
 * 6.7.3.2.3); routes that diverge first and converge later are the controller's problem, and the
 * short-term conflict prediction, which extrapolates straight ahead, sees them too late.
 */

const STEP_SECONDS = 10;
const HORIZON_SECONDS = 240;
// from brake release until airborne
const TAKEOFF_ROLL_SECONDS = 40;
const LIFTOFF_SPEED_KT = 160;
// acceleration after liftoff, kt per second, up to the speed limit below 10 000 ft
const ACCELERATION_KT_PER_SECOND = 1;
const DEPARTURE_SPEED_LIMIT_KT = 250;
const CLIMB_FEET_PER_SECOND = 2000 / 60;
// only departures still climbing out near the airport are checked
const CHECK_RADIUS_NM = 30;
const CHECK_CEILING_FT = 12000;

/**
 * Point `distanceNm` along a path that starts at `start` heading `direction` and then goes through
 * `points`; past the last point it goes on along the last leg
 */
function alongPath(start, direction, points, distanceNm) {
    let { x, y } = start;
    let unit = direction;
    let remaining = distanceNm;

    for (const point of points) {
        const leg = Math.hypot(point.x - x, point.y - y);

        if (leg < 1e-6) {
            continue;
        }

        if (remaining <= leg) {
            return { x: x + (point.x - x) / leg * remaining, y: y + (point.y - y) / leg * remaining };
        }

        unit = { x: (point.x - x) / leg, y: (point.y - y) / leg };
        remaining -= leg;
        ({ x, y } = point);
    }

    return { x: x + unit.x * remaining, y: y + unit.y * remaining };
}

const positionedWaypoints = (aircraft) => (aircraft.waypoints || []).filter((waypoint) => waypoint.x !== null &&
    waypoint.y !== null);

/**
 * Distance flown `airborneSeconds` after liftoff, accelerating from the liftoff speed, in nm
 */
function distanceAfterLiftoff(airborneSeconds) {
    const accelerationSeconds = (DEPARTURE_SPEED_LIMIT_KT - LIFTOFF_SPEED_KT) / ACCELERATION_KT_PER_SECOND;
    const accelerating = Math.min(airborneSeconds, accelerationSeconds);
    const cruising = Math.max(0, airborneSeconds - accelerationSeconds);

    return (LIFTOFF_SPEED_KT * accelerating + ACCELERATION_KT_PER_SECOND * accelerating * accelerating / 2 +
        DEPARTURE_SPEED_LIMIT_KT * cruising) / 3600;
}

/**
 * Predicted state of a departure holding short of `runway`, `seconds` after it is cleared for takeoff
 *
 * @function plannedDepartureState
 * @param departure {object}
 * @param runway {object}  `{ threshold, heading }`
 * @param elevation {number}
 * @param seconds {number}
 * @return {object} `{ x, y, altitude }`
 */
export function plannedDepartureState(departure, runway, elevation, seconds) {
    const airborne = Math.max(0, seconds - TAKEOFF_ROLL_SECONDS);
    const position = alongPath(runway.threshold, headingVector(runway.heading), positionedWaypoints(departure),
        distanceAfterLiftoff(airborne));

    return { ...position, altitude: elevation + CLIMB_FEET_PER_SECOND * airborne };
}

/**
 * Predicted state of an airborne departure `seconds` from now: along its route while it navigates by
 * it, straight ahead on a heading; climbing toward its cleared altitude
 *
 * @function airborneDepartureState
 * @param aircraft {object}
 * @param seconds {number}
 * @return {object} `{ x, y, altitude }`
 */
export function airborneDepartureState(aircraft, seconds) {
    const distanceNm = Math.max(aircraft.groundSpeed, LIFTOFF_SPEED_KT) * seconds / 3600;
    const straight = headingVector(aircraft.groundTrack);
    const points = aircraft.clearance.headingMode === 'LNAV' ? positionedWaypoints(aircraft) : [];
    const position = alongPath(aircraft, straight, points, distanceNm);
    const target = Number.isFinite(aircraft.clearance.altitude) ? aircraft.clearance.altitude : aircraft.altitude;
    const altitude = target > aircraft.altitude ?
        Math.min(target, aircraft.altitude + CLIMB_FEET_PER_SECOND * seconds) :
        aircraft.altitude;

    return { ...position, altitude };
}

/**
 * The airborne departure from another runway whose route the planned departure would meet within a
 * few minutes of its takeoff, or null
 *
 * @function convergingDeparture
 * @param departure {object}        holding short, with its SID in `waypoints`
 * @param observation {object}
 * @param runwayIndex {RunwayIndex}
 * @param thresholdNm {number}      horizontal minimum with margin
 * @return {object|null} the other aircraft
 */
export function convergingDeparture(departure, observation, runwayIndex, thresholdNm) {
    const runwayName = departure.departureRunway || observation.airport.departureRunway;
    const runway = runwayIndex.runways[runwayName];
    const { elevation } = observation.airport;
    const { verticalFt } = observation.realism.separationMinima;

    if (!runway || positionedWaypoints(departure).length === 0) {
        return null;
    }

    const others = observation.aircraft.filter((other) => other.category === 'departure' && !other.isOnGround &&
        other.callsign !== departure.callsign && other.altitude < CHECK_CEILING_FT &&
        Math.hypot(other.x, other.y) < CHECK_RADIUS_NM &&
        runwayIndex.physicalName[other.departureRunway] !== runwayIndex.physicalName[runwayName]);

    return others.find((other) => {
        for (let t = TAKEOFF_ROLL_SECONDS; t <= HORIZON_SECONDS; t += STEP_SECONDS) {
            const planned = plannedDepartureState(departure, runway, elevation, t);
            const predicted = airborneDepartureState(other, t);

            if (Math.hypot(planned.x - predicted.x, planned.y - predicted.y) < thresholdNm &&
                Math.abs(planned.altitude - predicted.altitude) < verticalFt) {
                return true;
            }
        }

        return false;
    }) || null;
}
