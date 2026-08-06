"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Option {
    label: string;
    value: string;
}

interface SelectProps {
    options: Option[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    required?: boolean;
}

export default function CustomSelect({ options, value, onChange, placeholder = "Select an option...", required }: SelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find((opt) => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative w-full" ref={containerRef}>
            {/* The trigger button replacing native select */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="input-field flex items-center justify-between w-full text-left"
                style={{
                    color: selectedOption ? "#ffffff" : "rgba(255,255,255,0.25)",
                    borderColor: isOpen ? "rgba(0, 229, 255, 0.5)" : "rgba(255, 255, 255, 0.10)",
                    boxShadow: isOpen ? "0 0 0 3px rgba(0, 229, 255, 0.10)" : "none",
                }}
            >
                <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
                <svg
                    className={`w-4 h-4 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180" : ""}`}
                    style={{ color: isOpen ? "#00e5ff" : "rgba(255,255,255,0.4)" }}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Render hidden native input for form validation if required */}
            <input 
                type="text" 
                className="sr-only" 
                required={required} 
                value={value} 
                onChange={() => {}} 
                tabIndex={-1} 
            />

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute z-50 w-full mt-2 rounded-xl border overflow-hidden"
                        style={{
                            background: "rgba(13, 13, 20, 0.95)",
                            borderColor: "rgba(0, 229, 255, 0.2)",
                            backdropFilter: "blur(20px)",
                            WebkitBackdropFilter: "blur(20px)",
                            boxShadow: "0 10px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,229,255,0.05)",
                        }}
                    >
                        <div className="max-h-60 overflow-y-auto py-1">
                            {options.map((opt) => {
                                const isSelected = opt.value === value;
                                return (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => {
                                            onChange(opt.value);
                                            setIsOpen(false);
                                        }}
                                        className="w-full text-left px-4 py-2.5 text-sm transition-colors duration-150 flex items-center justify-between"
                                        style={{
                                            color: isSelected ? "#00e5ff" : "rgba(255,255,255,0.7)",
                                            background: isSelected ? "rgba(0, 229, 255, 0.08)" : "transparent",
                                        }}
                                        onMouseEnter={(e) => {
                                            if (!isSelected) {
                                                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                                                e.currentTarget.style.color = "#ffffff";
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (!isSelected) {
                                                e.currentTarget.style.background = "transparent";
                                                e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                                            }
                                        }}
                                    >
                                        <span className="truncate">{opt.label}</span>
                                        {isSelected && (
                                            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="#00e5ff" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
