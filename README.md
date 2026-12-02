# Explainer Video Plugin

Generate 2D explainer videos with Manim, Remotion, or Motion Canvas directly from Claude Code.

## Features

- **Multiple Animation Libraries**: Support for Manim (Python), Remotion (React/TypeScript), and Motion Canvas (TypeScript)
- **Project Templates**: Pre-built templates for intros, code explanations, data visualizations, process flows, comparisons, and more
- **Slash Commands**: Full integration with Claude Code's command system
- **Project Initialization**: One-command setup with all configs and example scenes

## Installation

```bash
# From a marketplace (recommended)
/plugin install explainer-video --marketplace claude-code-user/explainer-video-marketplace

# Or from CLI
claude plugin install explainer-video --marketplace claude-code-user/explainer-video-marketplace

# Or for local development
claude --plugin-dir /path/to/explainer-video-plugin
```

## Usage

### Initialize a new video project

```bash
# Manim (Python mathematical animations)
/explainer-video init manim my-video

# Remotion (React-based video composition)
/explainer-video init remotion my-video

# Motion Canvas (TypeScript generative animations)
/explainer-video init motion-canvas my-video
```

### List available templates

```bash
/explainer-video template templates
```

Available templates:
- `educational-intro` - Standard intro with animated title/subtitle
- `code-explanation` - Code walkthrough with syntax highlighting
- `data-visualization` - Animated charts and graphs
- `process-flow` - Step-by-step process diagrams
- `comparison` - Side-by-side comparison layouts
- `kinetic-typography` - Text animations with kinetic effects
- `whiteboard` - Whiteboard-style drawing animations
- `lower-thirds` - Lower third graphics for names/titles

### Render a scene

```bash
/explainer-video render IntroScene
/explainer-video render MainScene
```

### Preview a scene

```bash
/explainer-video preview IntroScene
/explainer-video preview MainScene
```

## Libraries

### Manim
Python-based mathematical animation engine. Great for educational content, mathematical visualizations, and precise animations.

```bash
# Inside project directory
manim -pql src/scenes/intro.py IntroScene
```

### Remotion
React-based video composition framework. Perfect for developers familiar with React who want programmatic video creation.

```bash
# Inside project directory
npm run dev      # Preview in browser
npm run build    # Render to MP4
```

### Motion Canvas
TypeScript generative animation library with a timeline-based approach. Excellent for complex animations with precise timing control.

```bash
# Inside project directory
npm run dev      # Preview in browser
npm run build    # Render to MP4
```

## Project Structure

After initialization, your project will have:

```
my-video/
├── src/
│   ├── scenes/          # Individual scenes
│   ├── components/      # Reusable components (Remotion/Motion Canvas)
│   ├── assets/          # Images, audio, fonts
│   └── utils/           # Helper functions
├── output/              # Rendered videos
├── [config files]       # Library-specific configs
└── package.json / pyproject.toml
```

## Requirements

- **Manim**: Python 3.8+, `pip install manim`
- **Remotion**: Node.js 18+, `npm install @remotion/cli @remotion/renderer react react-dom`
- **Motion Canvas**: Node.js 18+, `npm install @motion-canvas/core @motion-canvas/2d @motion-canvas/web`

## License

MIT License - see LICENSE file for details.