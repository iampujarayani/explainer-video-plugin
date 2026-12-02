import type { Register } from 'claude-code'

export const register: Register = (on, options) => {
  // Register the /explainer-video slash command
  on('command.run', { command: 'explainer-video' }, async ($, e, next) => {
    const args = e.args ?? '';

    // Parse command and arguments
    const parts = args.trim().split(/\s+/).filter(Boolean);
    const subcommand = parts[0] ?? 'help';
    const subArgs = parts.slice(1);

    try {
      const result = await runExplainerVideoCommand($, subcommand, subArgs);
      return { text: result };
    } catch (error) {
      return {
        text: `❌ Error: ${error instanceof Error ? error.message : String(error)}`
      };
    }
  });

  // Command description for help
  on('command.describe', { command: 'explainer-video' }, ($, e, next) => {
    return {
      description: 'Generate 2D explainer videos with Manim, Remotion, or Motion Canvas',
      usage: '/explainer-video <command> [args...]',
      examples: [
        '/explainer-video init manim my-video',
        '/explainer-video init remotion my-video',
        '/explainer-video template templates',
        '/explainer-video render IntroScene',
        '/explainer-video preview MainScene',
      ],
      isHidden: false,
    };
  });
};

async function runExplainerVideoCommand($: any, subcommand: string, args: string[]): Promise<string> {
  const skillDir = '/root/.claude/skills/explainer-video';
  const initScript = `${skillDir}/init-project.sh`;
  const mainScript = `${skillDir}/explainer-video`;

  switch (subcommand) {
    case 'init': {
      const library = args[0] ?? 'manim';
      const name = args[1] ?? 'explainer-video';
      const template = args[2] ?? '';

      if (!['manim', 'remotion', 'motion-canvas'].includes(library)) {
        throw new Error(`Unknown library: ${library}. Supported: manim, remotion, motion-canvas`);
      }

      const result = await runCommand($, initScript, [library, name, template]);
      return `🎬 Initialized ${library} project: ${name}\n${result}`;
    }

    case 'template': {
      const templateName = args[0] ?? 'templates';
      const result = await runCommand($, mainScript, ['template', templateName]);
      return result;
    }

    case 'render': {
      const scene = args[0];
      if (!scene) {
        throw new Error('Please specify a scene to render. Example: /explainer-video render IntroScene');
      }
      const result = await runCommand($, mainScript, ['render', scene]);
      return `🎬 Rendering ${scene}...\n${result}`;
    }

    case 'preview': {
      const scene = args[0] ?? '';
      const result = await runCommand($, mainScript, ['preview', scene]);
      return `👁️  Preview starting...\n${result}`;
    }

    case 'help':
    default: {
      const result = await runCommand($, mainScript, ['help']);
      return result;
    }
  }
}

async function runCommand($: any, command: string, args: string[]): Promise<string> {
  const cwd = await $.fs.cwd();
  const result = await $.process.run({
    argv: [command, ...args],
    cwd,
  });

  if (result.exitCode === 0) {
    return result.stdout.trim() || 'Command completed successfully';
  } else {
    throw new Error(result.stderr.trim() || result.stdout.trim() || `Command exited with code ${result.exitCode}`);
  }
}