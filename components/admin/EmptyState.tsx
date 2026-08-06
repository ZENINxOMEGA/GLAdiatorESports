interface EmptyStateProps {
    message: string;
    hint?: string;
}

export default function EmptyState({ message, hint }: EmptyStateProps) {
    return (
        <div
            className="rounded-2xl p-16 text-center"
            style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
            }}
        >
            <p style={{ color: "rgba(255,255,255,0.35)" }}>{message}</p>
            {hint && (
                <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                    {hint}
                </p>
            )}
        </div>
    );
}
