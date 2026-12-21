export default function Spinner() {
    return (
        <div className="flex items-center justify-center py-20">
            <div
                className="w-8 h-8 rounded-full border-2 border-transparent animate-spin"
                style={{ borderTopColor: "#ff775d", borderRightColor: "rgba(255,119,93,0.3)" }}
            />
        </div>
    );
}
