interface EmptyStateProps {
    message: string;
    hint?: string;
}

export default function EmptyState({ message, hint }: EmptyStateProps) {
    return (
        <div
            className="rounded-sm p-16 text-center"
            style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
            }}
        >
            <p style={{ color: "rgba(255,255,255,0.68)" }}>{message}</p>
            {hint && (
                <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.62)" }}>
                    {hint}
                </p>
            )}
        </div>
    );
}
