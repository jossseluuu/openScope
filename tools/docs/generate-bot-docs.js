/* eslint-disable no-console, global-require, import/no-extraneous-dependencies */ // development tool
/**
 * Generates the bot pages that depend on the code, in Spanish and English:
 * - docs/{es,en}/bots/matriz-comandos.md, from the action space (bot/actionSpace.js), the authority of the Bot C
 *   agents (bot/botC/agents.js) and the actions Bot A's code refers to;
 * - docs/{es,en}/bots/parametros.md, from bot/botA/botAParameters.js.
 *
 * Usage:
 *   node tools/docs/generate-bot-docs.js           write the pages
 *   node tools/docs/generate-bot-docs.js --check   exit 1 if a page is out of date (CI)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const CLIENT = path.join(ROOT, 'src', 'assets', 'scripts', 'client');

require('@babel/register')({
    cwd: ROOT,
    only: [path.join(ROOT, 'src')]
});

const { ACTIONS, ACTION_TYPE, ACTION_COUNT } = require('../../src/assets/scripts/client/bot/actionSpace');
const {
    AGENT, AGENT_LABEL, AGENT_AUTHORITY, TOWER_CEILING_AGL_FT
} = require('../../src/assets/scripts/client/bot/botC/agents');
const { BOT_A_PARAMETER_SPACE } = require('../../src/assets/scripts/client/bot/botA/botAParameters');

const isCheck = process.argv.includes('--check');

/**
 * What each kind of action means for a controller: the simulator command it becomes, the phraseology
 * (English as spoken in the sim, Spanish as used by Spanish ATC), when it is available (the action mask of
 * `getApplicableActions`) and what it is for, in both languages. The voice assistant reuses the phraseology.
 *
 * @property ACTION_DOCS
 */
const ACTION_DOCS = {
    NOOP: {
        command: '—',
        en: '—',
        es: '—',
        mask: { es: 'siempre', en: 'always' },
        meaning: { es: 'no dar ninguna orden en este ciclo', en: 'give no instruction this cycle' }
    },
    HEADING: {
        command: 'fh l/r {rumbo}',
        en: 'turn left/right heading {hdg}',
        es: 'vire a la izquierda/derecha rumbo {rumbo}',
        mask: { es: 'en el aire', en: 'airborne' },
        meaning: { es: 'cambio de rumbo relativo al actual o al asignado', en: 'heading change relative to the current or assigned heading' }
    },
    ALTITUDE: {
        command: 'a {nivel} [ex]',
        en: 'climb/descend and maintain {alt} [expedite]',
        es: 'ascienda/descienda y mantenga {altitud} [expedito]',
        mask: {
            es: 'en el aire, hasta el techo de la aeronave; `ex` (expedito) solo en emergencia y bajando 1000 ft o más',
            en: 'airborne, up to the aircraft ceiling; `ex` (expedite) only in an emergency and when descending 1000 ft or more'
        },
        meaning: { es: 'altitud autorizada', en: 'cleared altitude' }
    },
    SPEED: {
        command: 'sp {kt}',
        en: 'reduce/increase speed {kt}',
        es: 'reduzca/aumente velocidad {nudos}',
        mask: {
            es: 'en el aire, entre la mínima + 10 kt y la máxima (250 kt por debajo de 10 000 ft)',
            en: 'airborne, between the minimum + 10 kt and the maximum (250 kt below 10,000 ft)'
        },
        meaning: { es: 'velocidad indicada', en: 'indicated airspeed' }
    },
    DIRECT_NEXT: {
        command: 'pd {fijo}',
        en: 'proceed direct {fix}',
        es: 'proceda directo a {fijo}',
        mask: { es: 'si tiene un siguiente fijo con posición', en: 'if it has a next fix with a position' },
        meaning: { es: 'directo al siguiente fijo de la ruta', en: 'direct to the next fix of the route' }
    },
    PROCEDURE: {
        command: 'dvs (llegadas) / cvs (salidas)',
        en: 'descend via STAR / climb via SID',
        es: 'descienda según la STAR / ascienda según la SID',
        mask: { es: 'si tiene un siguiente fijo y no es un sobrevuelo', en: 'if it has a next fix and is not an overflight' },
        meaning: { es: 'volver a seguir el perfil vertical del procedimiento', en: 'resume the vertical profile of the procedure' }
    },
    ILS: {
        command: 'i {pista}',
        en: 'cleared ILS runway {rwy} approach',
        es: 'autorizado aproximación ILS pista {pista}',
        mask: { es: 'llegadas a una pista con ILS', en: 'arrivals to a runway with an ILS' },
        meaning: { es: 'autorización de aproximación ILS', en: 'ILS approach clearance' }
    },
    PARALLEL_RUNWAY: {
        command: 'e {pista}',
        en: 'expect runway {rwy}',
        es: 'espere pista {pista}',
        mask: { es: 'llegadas aún no en aproximación, con una pista paralela', en: 'arrivals not yet on the approach, with a parallel runway' },
        meaning: { es: 'cambio a la pista paralela', en: 'change to the parallel runway' }
    },
    HOLD: {
        command: 'hold {fijo}',
        en: 'hold at {fix} as published',
        es: 'mantenga en espera sobre {fijo} según publicado',
        mask: {
            es: 'con un siguiente fijo, sin espera asignada y no en emergencia (los pilotos en emergencia la rechazan)',
            en: 'with a next fix, no hold assigned and not in an emergency (pilots in an emergency refuse it)'
        },
        meaning: { es: 'espera en el siguiente fijo', en: 'hold at the next fix' }
    },
    EXIT_HOLD: {
        command: 'xh',
        en: 'exit hold, proceed on course',
        es: 'abandone la espera, prosiga en ruta',
        mask: { es: 'con espera asignada', en: 'with a hold assigned' },
        meaning: { es: 'salir de la espera', en: 'leave the hold' }
    },
    GO_AROUND: {
        command: 'ga',
        en: 'go around',
        es: 'motor y al aire',
        mask: { es: 'llegadas en aproximación', en: 'arrivals on the approach' },
        meaning: { es: 'frustrada', en: 'go-around' }
    },
    TAXI: {
        command: 'caf taxi {pista} cvs',
        en: 'cleared as filed, taxi to runway {rwy}',
        es: 'autorizado según plan de vuelo, ruede a pista {pista}',
        mask: { es: 'salidas en plataforma (APRON)', en: 'departures on the apron (APRON)' },
        meaning: { es: 'autorización y rodaje a la pista de salida', en: 'clearance and taxi to the departure runway' }
    },
    TAKEOFF: {
        command: 'cto',
        en: 'runway {rwy}, cleared for takeoff',
        es: 'pista {pista}, autorizado a despegar',
        mask: {
            es: 'salidas en el punto de espera o alineadas, cuando ya pueden salir',
            en: 'departures at the holding point or lined up, once they are allowed to go'
        },
        meaning: { es: 'autorización de despegue', en: 'takeoff clearance' }
    },
    CANCEL_TAKEOFF: {
        command: 'abort',
        en: 'hold position, cancel takeoff clearance / stop immediately',
        es: 'mantenga posición, cancelo autorización de despegue / pare inmediatamente',
        mask: { es: 'en el punto de espera, alineada, o en la carrera por debajo de V1', en: 'at the holding point, lined up, or on the takeoff roll below V1' },
        meaning: { es: 'cancelar el despegue', en: 'cancel the takeoff' }
    },
    LINE_UP: {
        command: 'lineup',
        en: 'runway {rwy}, line up and wait',
        es: 'pista {pista}, alinee y espere',
        mask: { es: 'la siguiente en salir, en el punto de espera y lista', en: 'the next to depart, at the holding point and ready' },
        meaning: { es: 'alinear en pista', en: 'line up on the runway' }
    }
};

// English names of the Bot C agents (the code labels, AGENT_LABEL, are the Spanish ones shown in the game's audit)
const AGENT_LABEL_EN = {
    [AGENT.COORDINATOR]: 'Coordinator',
    [AGENT.ARRIVALS]: 'Inbound',
    [AGENT.ILS]: 'ILS',
    [AGENT.TOWER]: 'Tower',
    [AGENT.DEPARTURES]: 'Departures',
    [AGENT.SEPARATION]: 'Separation',
    [AGENT.SHIELD]: 'Shield'
};

const STRINGS = {
    es: {
        generatedNote: '<!-- Página generada por tools/docs/generate-bot-docs.js desde el código. No la edites a mano. -->',
        agentLabel: AGENT_LABEL,
        matrixTitle: 'Matriz de comandos de los bots',
        matrixIntro: `Las ${ACTION_COUNT} acciones que puede elegir un bot en cada ciclo para cada aeronave (\`bot/actionSpace.js\`), ` +
            'qué comando del simulador dan, cuándo están disponibles (máscara de acciones) y quién puede usarlas. Los bots ' +
            'no tienen atajos: cada acción es un comando normal, como el que teclearía el jugador.',
        summary: 'Resumen por tipo de acción',
        summaryHeader: '| Acción | Nº | Comando | Fraseología (EN) | Fraseología (ES) | Bot A | Escudo | Bot B | Agentes del Bot C |',
        all: 'todos',
        notes: [
            '- **Bot A:** acciones que usa su planificador (detectado en `bot/botA/`). No usa `LINE_UP` ni `CANCEL_TAKEOFF`; ' +
            'eso lo hace la Torre del Bot C.',
            '- **Escudo:** acciones que el escudo de seguridad puede imponer a cualquier bot (`safetyShield.getRequiredActions`): ' +
            'frustrada o viraje de separación en final y ascenso ante un suelo de espacio aéreo más alto.',
            '- **Bot B:** la red puede elegir cualquier acción que la máscara permita; el escudo filtra y corrige.',
            '- **Bot C:** cada aeronave tiene un agente dueño; un agente solo puede dar las acciones de su competencia ' +
            '(`bot/botC/agents.js`, `AGENT_AUTHORITY`). La Torre es dueña de todo lo que está en tierra o a menos de ' +
            `${TOWER_CEILING_AGL_FT} ft sobre el aeropuerto.`
        ],
        availability: 'Disponibilidad (máscara de acciones)',
        availabilityHeader: '| Acción | Disponible cuando | Para qué sirve |',
        groundNote: 'En tierra solo hay acciones de salida (`TAXI`, `TAKEOFF`, `LINE_UP`, `CANCEL_TAKEOFF`); una aeronave no ' +
            'controlable solo admite `NOOP`.',
        discrete: 'Valores discretos',
        heading: 'Rumbo** (grados respecto al rumbo de referencia; negativo = izquierda)',
        altitude: 'Altitud** (ft)',
        speed: 'Velocidad** (kt IAS)',
        authority: 'Competencias de los agentes del Bot C',
        agent: 'Agente',
        shieldNote: (label) => `El ${label} (escudo) puede imponer cualquier acción por seguridad. ` +
            'Ver [Bot C](bot-c.md) y [niveles de automatización](automatizacion.md).',
        parametersTitle: 'Parámetros del Bot A',
        parametersIntro: 'Valores por defecto y rango que explora el ajuste automático (CMA-ES, `bots/python/openscope_bots/tune_bot_a.py`). ' +
            'Fuente: `bot/botA/botAParameters.js`. Distancias en NM, velocidades en kt, tiempos en s, altitudes en ft.',
        parametersHeader: '| Parámetro | Valor | Mínimo | Máximo | Descripción |',
        integer: ' (entero)',
        parametersOutro: 'Los parámetros ajustados se guardan en `bots/params/botA_tuned.json` y se usan con ' +
            '`run-bot.js --params`. El ajuste guardado es anterior a los cambios de ILS y separación de noviembre de 2026: ' +
            'hay que repetirlo antes de usarlo.'
    },
    en: {
        generatedNote: '<!-- Page generated by tools/docs/generate-bot-docs.js from the code. Do not edit it by hand. -->',
        agentLabel: AGENT_LABEL_EN,
        matrixTitle: 'Bot command matrix',
        matrixIntro: `The ${ACTION_COUNT} actions a bot can choose each cycle for each aircraft (\`bot/actionSpace.js\`), ` +
            'which simulator command they give, when they are available (action mask) and who can use them. The bots ' +
            'have no shortcuts: every action is a normal command, like the one the player would type.',
        summary: 'Summary by action type',
        summaryHeader: '| Action | No. | Command | Phraseology (EN) | Phraseology (ES) | Bot A | Shield | Bot B | Bot C agents |',
        all: 'all',
        notes: [
            '- **Bot A:** actions its planner uses (detected in `bot/botA/`). It does not use `LINE_UP` or `CANCEL_TAKEOFF`; ' +
            'Bot C\'s Tower does that.',
            '- **Shield:** actions the safety shield can impose on any bot (`safetyShield.getRequiredActions`): ' +
            'go-around or separation turn on final, and climb when facing a higher airspace floor.',
            '- **Bot B:** the network can choose any action the mask allows; the shield filters and corrects.',
            '- **Bot C:** each aircraft has an owner agent; an agent can only give the actions within its authority ' +
            '(`bot/botC/agents.js`, `AGENT_AUTHORITY`). The Tower owns everything on the ground or less than ' +
            `${TOWER_CEILING_AGL_FT} ft above the airport.`
        ],
        availability: 'Availability (action mask)',
        availabilityHeader: '| Action | Available when | What it is for |',
        groundNote: 'On the ground there are only departure actions (`TAXI`, `TAKEOFF`, `LINE_UP`, `CANCEL_TAKEOFF`); an ' +
            'uncontrollable aircraft only allows `NOOP`.',
        discrete: 'Discrete values',
        heading: 'Heading** (degrees relative to the reference heading; negative = left)',
        altitude: 'Altitude** (ft)',
        speed: 'Speed** (kt IAS)',
        authority: 'Bot C agents\' authority',
        agent: 'Agent',
        shieldNote: (label) => `The ${label} can impose any action for safety. ` +
            'See [Bot C](bot-c.md) and [automation levels](automatizacion.md).',
        parametersTitle: 'Bot A parameters',
        parametersIntro: 'Default values and the range explored by the automatic tuning (CMA-ES, `bots/python/openscope_bots/tune_bot_a.py`). ' +
            'Source: `bot/botA/botAParameters.js`. Distances in NM, speeds in kt, times in s, altitudes in ft.',
        parametersHeader: '| Parameter | Value | Minimum | Maximum | Description |',
        integer: ' (integer)',
        parametersOutro: 'The tuned parameters are saved in `bots/params/botA_tuned.json` and used with ' +
            '`run-bot.js --params`. The saved tuning predates the ILS and separation changes of November 2026: ' +
            'it must be repeated before using it.'
    }
};

// actions the safety shield can impose (getRequiredActions): go-around or turn off final, climb to a higher floor
const SHIELD_TYPES = new Set([ACTION_TYPE.GO_AROUND, ACTION_TYPE.HEADING, ACTION_TYPE.ALTITUDE]);

function readSources(directory) {
    return fs.readdirSync(directory)
        .filter((file) => file.endsWith('.js'))
        .map((file) => fs.readFileSync(path.join(directory, file), 'utf8'))
        .join('\n');
}

/**
 * Action types Bot A's planner refers to (directly or through the heading/altitude/speed helpers)
 *
 * @function botATypes
 */
function botATypes() {
    const source = readSources(path.join(CLIENT, 'bot', 'botA'));
    const types = new Set();

    Object.keys(ACTION_TYPE).forEach((type) => {
        if (new RegExp(`ACTION_(INDEX|TYPE)\\.${type}\\b`).test(source)) {
            types.add(type);
        }
    });

    [['headingAction(', 'HEADING'], ['altitudeAction(', 'ALTITUDE'], ['speedAction(', 'SPEED']].forEach(([helper, type]) => {
        if (source.includes(helper)) {
            types.add(type);
        }
    });

    return types;
}

function valuesOfType(type) {
    return ACTIONS.filter((action) => action.type === type && action.value !== undefined).map((action) => action.value);
}

function matrixPage(lang) {
    const t = STRINGS[lang];
    const typesInOrder = [...new Set(ACTIONS.map((action) => action.type))];
    const usedByBotA = botATypes();
    const agents = Object.keys(AGENT_AUTHORITY);
    const agentsOf = (type) => agents.filter((agent) => AGENT_AUTHORITY[agent].includes(type)).map((agent) => t.agentLabel[agent]);
    const check = (condition) => (condition ? '✔' : '—');
    const nonNoop = typesInOrder.filter((type) => type !== ACTION_TYPE.NOOP);
    const lines = [
        t.generatedNote,
        '',
        `# ${t.matrixTitle}`,
        '',
        t.matrixIntro,
        '',
        `## ${t.summary}`,
        '',
        t.summaryHeader,
        '|---|---:|---|---|---|:-:|:-:|:-:|---|'
    ];

    typesInOrder.forEach((type) => {
        const doc = ACTION_DOCS[type] || {};
        const count = ACTIONS.filter((action) => action.type === type).length;
        const agentLabels = type === ACTION_TYPE.NOOP ? t.all : agentsOf(type).join(', ') || '—';

        lines.push(`| \`${type}\` | ${count} | \`${doc.command}\` | ${doc.en} | ${doc.es} | ` +
            `${check(type === ACTION_TYPE.NOOP || usedByBotA.has(type))} | ${check(SHIELD_TYPES.has(type))} | ✔ | ${agentLabels} |`);
    });

    lines.push('', ...t.notes, '', `## ${t.availability}`, '', t.availabilityHeader, '|---|---|---|');

    typesInOrder.forEach((type) => {
        const doc = ACTION_DOCS[type] || {};

        lines.push(`| \`${type}\` | ${doc.mask ? doc.mask[lang] : ''} | ${doc.meaning ? doc.meaning[lang] : ''} |`);
    });

    lines.push(
        '',
        t.groundNote,
        '',
        `## ${t.discrete}`,
        '',
        `- **${t.heading}: ${valuesOfType(ACTION_TYPE.HEADING).join(', ')}.`,
        `- **${t.altitude}: ${valuesOfType(ACTION_TYPE.ALTITUDE).join(', ')}.`,
        `- **${t.speed}: ${valuesOfType(ACTION_TYPE.SPEED).join(', ')}.`,
        '',
        `## ${t.authority}`,
        '',
        `| ${t.agent} | ${nonNoop.map((type) => `\`${type}\``).join(' | ')} |`,
        `|---|${nonNoop.map(() => ':-:').join('|')}|`
    );

    agents.forEach((agent) => {
        lines.push(`| ${t.agentLabel[agent]} | ${nonNoop.map((type) => check(AGENT_AUTHORITY[agent].includes(type))).join(' | ')} |`);
    });

    lines.push('', t.shieldNote(t.agentLabel[AGENT.SHIELD]), '');

    return lines.join('\n');
}

function parametersPage(lang) {
    const t = STRINGS[lang];
    const lines = [
        t.generatedNote,
        '',
        `# ${t.parametersTitle}`,
        '',
        t.parametersIntro,
        '',
        t.parametersHeader,
        '|---|---:|---:|---:|---|'
    ];

    Object.entries(BOT_A_PARAMETER_SPACE).forEach(([name, parameter]) => {
        lines.push(`| \`${name}\` | ${parameter.value} | ${parameter.min} | ${parameter.max} | ` +
            `${parameter.description || ''}${parameter.integer ? t.integer : ''} |`);
    });

    lines.push('', t.parametersOutro, '');

    return lines.join('\n');
}

function main() {
    const outdated = [];

    Object.keys(STRINGS).forEach((lang) => {
        const pages = {
            'matriz-comandos.md': matrixPage(lang),
            'parametros.md': parametersPage(lang)
        };

        Object.entries(pages).forEach(([file, content]) => {
            const target = path.join(ROOT, 'docs', lang, 'bots', file);
            const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') : null;

            if (current === content) {
                return;
            }

            if (isCheck) {
                outdated.push(`${lang}/${file}`);
            } else {
                fs.mkdirSync(path.dirname(target), { recursive: true });
                fs.writeFileSync(target, content);
                console.log(`written docs/${lang}/bots/${file}`);
            }
        });
    });

    if (isCheck && outdated.length > 0) {
        console.error(`out of date: ${outdated.join(', ')}. Run node tools/docs/generate-bot-docs.js`);
        process.exitCode = 1;
    }
}

main();
