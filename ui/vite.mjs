import { run } from './check.mjs';

/** Runs fleet-ui-check inside `vite build`, so there is no way to build the pages around it. */
export default function fleetUi() {
  let root = process.cwd();
  return {
    name: 'fleet-ui-check',
    apply: 'build',
    configResolved(config) {
      root = config.root;
    },
    buildStart() {
      if (run(root) !== 0) this.error('界面检查没过（见上面列出的几处）');
    },
  };
}
