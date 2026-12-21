"use client";
import Image from "next/image";
import toast from "react-hot-toast";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default function NewGalleryPage() {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (!selected) return;
        setFile(selected);
        setPreview(URL.createObjectURL(selected));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return toast.error("Please select an image.");
        setLoading(true);

        // Upload image to Supabase Storage
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
            .from("gallery")
            .upload(fileName, file);

        if (uploadError) {
            toast.error("Upload failed: " + uploadError.message);
            setLoading(false);
            return;
        }

        // Get public URL
        const { data: urlData } = supabase.storage
            .from("gallery")
            .getPublicUrl(fileName);

        const publicUrl = urlData.publicUrl;

        // Save to gallery table
        const { error: dbError } = await supabase.from("gallery").insert([
            {
                title: formData.title,
                description: formData.description,
                url: publicUrl,
                type: "photo",
            },
        ]);

        if (dbError) {
            toast.error("Error saving to database: " + dbError.message);
            setLoading(false);
            return;
        }

        router.push("/admin/gallery");
    };

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>Upload <span className="admin-accent">Photo</span></>}
                subtitle="Add a new photo to the gallery"
                backHref="/admin/gallery"
            />

            <div
                className="rounded-sm p-6 md:p-8"
                style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Image Upload */}
                    <div>
                        <label className="form-label">Photo</label>
                        <div
                            className="rounded-sm p-6 text-center cursor-pointer transition-all duration-200 hover:border-[#ff775d]"
                            style={{
                                background: "rgba(255,255,255,0.02)",
                                border: "1px dashed rgba(255,255,255,0.12)",
                            }}
                            onClick={() => document.getElementById("file-input")?.click()}
                        >
                            <input
                                id="file-input"
                                type="file"
                                accept="image/*"
                                required
                                onChange={handleFileChange}
                                className="hidden"
                            />
                            <svg className="w-8 h-8 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="rgba(255,255,255,0.25)" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                            <p className="text-sm" style={{ color: "rgba(255,255,255,0.68)" }}>
                                {file ? file.name : "Click to select an image"}
                            </p>
                        </div>
                    </div>

                    {/* Preview */}
                    {preview && (
                        <div
                            className="rounded-sm overflow-hidden"
                            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                        >
                            <Image unoptimized width={1200} height={800} src={preview} alt="Preview" className="w-full max-h-64 object-cover" />
                        </div>
                    )}

                    {/* Title */}
                    <div>
                        <label htmlFor="title" className="form-label">Title</label>
                        <input id="title" type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="input-field" placeholder="e.g. Valorant Open 2025 Finals" />
                    </div>

                    {/* Description */}
                    <div>
                        <label htmlFor="description" className="form-label">Description</label>
                        <textarea id="description" rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field resize-none" placeholder="Describe what's happening in this photo..." />
                    </div>

                    <div className="pt-2">
                        <button type="submit" disabled={loading} className="btn-primary w-full justify-center" style={{ padding: "13px 28px", fontSize: "14px", letterSpacing: "0.06em" }}>
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 rounded-full border-2 animate-spin" style={{ borderColor: "transparent", borderTopColor: "#050507" }} />
                                    Uploading...
                                </span>
                            ) : "Upload Photo"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}