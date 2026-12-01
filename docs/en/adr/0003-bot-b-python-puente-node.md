# 0003. Bot B in Python with a bridge to the Node simulator

- **Status:** accepted (2026-10-26)

## Context

Reinforcement learning has its best tools in Python (PyTorch, Gymnasium), but the simulator is
JavaScript. Rewriting the engine in Python would duplicate the code and make it diverge.

## Decision

Training runs in Python (`bots/python/`) and controls Node `HeadlessSimulator` processes through
a bridge (`openscope_sim`). The trained model is exported to ONNX and the browser runs it with
`onnxruntime-web` (`bot/rl/BotBRuntime.js`). The observation encoding (`featureEncoder.js`) is the
same on both sides.

## Consequences

- Any change to the observation or the actions requires bumping the features version and retraining.
- Several simulators in parallel use a lot of memory (15 GB with 8 + 7 processes ended up failing).
- Bot A serves as the teacher for imitation and as the reference for comparison.
