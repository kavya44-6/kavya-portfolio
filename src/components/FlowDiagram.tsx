type FlowDiagramProps = {
  steps: { label: string; detail: string }[];
};

export function FlowDiagram({ steps }: FlowDiagramProps) {
  return (
    <div className="relative flex flex-col gap-0">
      {steps.map((step, i) => (
        <div key={step.label} className="relative flex gap-4 sm:gap-6 group">
          <div className="flex flex-col items-center">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald2-500/40 bg-forest-600
                font-mono text-xs font-semibold text-emerald2-400 transition-all duration-300
                group-hover:border-emerald2-500 group-hover:glow-emerald"
            >
              {String(i + 1).padStart(2, '0')}
            </div>
            {i < steps.length - 1 && (
              <div className="relative w-px flex-1 my-1 bg-gradient-to-b from-emerald2-500/50 to-emerald2-500/10">
                <div className="absolute inset-x-[-2px] h-3 w-[5px] rounded-full bg-emerald2-400/80 animate-[dash-flow_1.6s_linear_infinite] opacity-70" style={{ top: '10%' }} />
              </div>
            )}
          </div>
          <div className="pb-8 pt-1.5">
            <p className="font-semibold text-ink group-hover:text-emerald2-300 transition-colors">{step.label}</p>
            <p className="mt-1 text-sm text-ink-soft leading-relaxed">{step.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
