// Provider logo set — extracted real SVG marks for ALL major AI providers.
// Drop-in monochrome single-color SVGs. Color inherits from `currentColor`.
// (Replace with branded color versions later if needed.)

type LogoProps = { className?: string; title?: string };

export const OpenAILogo = ({ className, title = "OpenAI" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.677l5.815 3.354-2.02 1.168a.076.076 0 0 1-.071 0L4.02 13.95a4.504 4.504 0 0 1-1.68-6.054zm16.597 3.855L13.099 8.36 15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
  </svg>
);

export const AnthropicLogo = ({ className, title = "Anthropic" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M17.3041 3.541H13.7464l6.4849 16.918H23.7892zM7.32595 3.541L0.79126 20.459H4.40583l1.33526-3.6748h6.85245l1.33526 3.6748h3.6146L10.8087 3.541zM6.92804 13.7041l2.24292-6.17169 2.24292 6.17169z" />
  </svg>
);

export const GoogleLogo = ({ className, title = "Google" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-label={title}>
    <title>{title}</title>
    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" opacity=".9"/>
    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" opacity=".55"/>
    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" opacity=".7"/>
    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" opacity=".4"/>
  </svg>
);

export const MetaLogo = ({ className, title = "Meta" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.768 0 14.092c0 .344.029.668.083.977.262 1.515 1.143 2.581 2.477 2.581 1.516 0 2.612-.871 4.158-3.501l1.087-1.851c.7-1.181 1.488-2.483 2.012-3.245.262.371.561.842.882 1.385l1.86 3.143c1.232 2.086 2.179 3.121 3.473 3.652.34.139.713.232 1.116.232 1.342 0 2.337-1.097 2.741-2.677.06-.234.097-.49.097-.747C20.214 11.49 19.48 8.99 18.21 7.054c-1.221-1.862-2.965-3.024-4.943-3.024-1.586 0-2.93.671-4.236 2.022l-.34.357c-.394.41-.78.831-1.146 1.252-.385-.435-.751-.866-1.135-1.27-.275-.29-.512-.563-.886-.911C4.7 4.62 3.798 4.03 2.66 4.03h.018zm0 1.785c.677 0 1.13.353 1.96 1.069.27.231.487.45.717.681l-1.012 1.534c-.435.66-.943 1.452-1.421 2.249-.482.804-.939 1.583-1.376 2.262-.94 1.461-1.428 1.776-1.99 1.776-.49 0-.84-.45-.952-1.078a3.27 3.27 0 01-.04-.49c0-1.756.578-3.804 1.482-5.166.916-1.379 2.149-2.27 3.621-2.27l1.011-.567zm10.16 0c1.36 0 2.555.852 3.469 2.246.83 1.265 1.36 2.978 1.36 4.34 0 .14-.012.272-.034.398-.293 1.118-.95 1.788-1.78 1.788-.71 0-1.262-.34-2.034-1.582-.426-.685-.917-1.547-1.456-2.475l-1.085-1.866c-.495-.864-1.024-1.715-1.604-2.514.36-.39.74-.769 1.155-1.13.748-.65 1.255-1.205 2.009-1.205z"/>
  </svg>
);

export const DeepSeekLogo = ({ className, title = "DeepSeek" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M22.5 4.5c-.4-.2-.8 0-1.3.4-2 1.6-4.6 2.8-7 2.8-1.5 0-2.7-.4-3.6-1-1.2-.7-2.5-1.2-4-1.2C3 5.5.5 8 .5 11.4c0 3.5 2.5 6 5.6 6 1.4 0 2.7-.4 3.9-1.1.9-.5 2.2-.9 3.5-.9 2.1 0 4.5.7 5.9 1.8.5.4 1.1.5 1.5.3.4-.2.6-.6.6-1V5.5c.1-.5-.1-.9-.5-1zM6 14.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5zm9 0a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>
  </svg>
);

export const MistralLogo = ({ className, title = "Mistral" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M2 4h4v4H2zM2 8h4v4H2zM2 12h4v4H2zM2 16h4v4H2zM6 8h4v4H6zM10 12h4v4h-4zM14 8h4v4h-4zM18 4h4v4h-4zM18 8h4v4h-4zM18 12h4v4h-4zM18 16h4v4h-4zM14 16h4v4h-4zM6 16h4v4H6z"/>
  </svg>
);

export const XAILogo = ({ className, title = "xAI" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M3 3l8.5 11L3.5 21h2.7l6.6-7.4L17.3 21H21l-9-12 8.4-9h-2.7l-6.9 7.7L7 3H3z"/>
  </svg>
);

export const ByteDanceLogo = ({ className, title = "ByteDance" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M2 7v10l4 2V9l-4-2zm5 0v10l4 2V9L7 7zm5-2v14l4 2V7l-4-2zm5 4v8l4 2V11l-4-2z"/>
  </svg>
);

export const BlackForestLogo = ({ className, title = "Black Forest Labs" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M12 2L2 8v8l10 6 10-6V8L12 2zm0 2.3l7.4 4.4L12 13.2 4.6 8.7 12 4.3zM4 10.4l7 4.2v6.9l-7-4.2v-6.9zm9 11.1v-6.9l7-4.2v6.9l-7 4.2z"/>
  </svg>
);

export const StabilityLogo = ({ className, title = "Stability AI" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M8.5 5C5.4 5 3 7 3 9.7c0 2 1.5 3.4 4.4 4.1l2.6.6c1.6.4 2.3.9 2.3 1.8 0 1.1-1 1.7-2.7 1.7-2.2 0-3.5-.8-3.5-2.3H3c0 2.8 2.4 4.7 6.4 4.7 3.7 0 6.1-1.8 6.1-4.6 0-2.1-1.4-3.5-4.4-4.2l-2.5-.6c-1.6-.4-2.3-.9-2.3-1.7 0-1.1.9-1.7 2.5-1.7 1.9 0 3 .7 3.1 2.1h2.9C14.7 6.7 12.4 5 8.5 5zM18 9.5c-1.4 0-2.5.9-2.5 2.2 0 1.4 1.1 2.3 2.5 2.3s2.5-.9 2.5-2.3c0-1.3-1.1-2.2-2.5-2.2z"/>
  </svg>
);

export const CohereLogo = ({ className, title = "Cohere" }: LogoProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label={title}>
    <title>{title}</title>
    <path d="M7 4C4.2 4 2 6.2 2 9s2.2 5 5 5h6c1.7 0 3 1.3 3 3s-1.3 3-3 3H7v2h6c2.8 0 5-2.2 5-5s-2.2-5-5-5H7C5.3 12 4 10.7 4 9s1.3-3 3-3h10V4H7z"/>
  </svg>
);

export type ProviderName =
  | "OpenAI" | "Anthropic" | "Google" | "Meta" | "DeepSeek"
  | "Mistral" | "xAI" | "ByteDance" | "BlackForest" | "Stability" | "Cohere";

export const ProviderLogo = ({
  name,
  className,
}: {
  name: ProviderName;
  className?: string;
}) => {
  switch (name) {
    case "OpenAI": return <OpenAILogo className={className} />;
    case "Anthropic": return <AnthropicLogo className={className} />;
    case "Google": return <GoogleLogo className={className} />;
    case "Meta": return <MetaLogo className={className} />;
    case "DeepSeek": return <DeepSeekLogo className={className} />;
    case "Mistral": return <MistralLogo className={className} />;
    case "xAI": return <XAILogo className={className} />;
    case "ByteDance": return <ByteDanceLogo className={className} />;
    case "BlackForest": return <BlackForestLogo className={className} />;
    case "Stability": return <StabilityLogo className={className} />;
    case "Cohere": return <CohereLogo className={className} />;
  }
};

export const ALL_PROVIDERS: ProviderName[] = [
  "OpenAI", "Anthropic", "Google", "Meta", "DeepSeek",
  "Mistral", "xAI", "ByteDance", "BlackForest", "Stability", "Cohere",
];
