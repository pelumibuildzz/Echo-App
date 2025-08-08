"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useAuthStore";
import { createPetition } from "@/utils/api";
import { PetitionCategory } from "@/types/petition";
import Image from 'next/image';

const categories = [
  { id: "general", name: "General", emoji: "📢" },
  { id: "academic", name: "Academic", emoji: "📚" },
  { id: "chapel", name: "Chapel", emoji: "⛪" },
  { id: "college", name: "College", emoji: "🏛️" },
  { id: "hall", name: "Hall", emoji: "🏠" },
];

export default function CreateWavePage() {
  const router = useRouter();
  const { user, initialize, loading } = useAuthStore();
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<PetitionCategory | "">("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user && !loading) {
      router.replace("/login");
    }
    if (!user) {
      initialize();
    }
  }, [user, loading, initialize, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!title || !category || !description) {
      setError("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      await createPetition({ 
        title, 
        category: category as PetitionCategory, 
        description 
      });
      setStep(2);
    } catch (err: any) {
      setError(err.message || "Failed to create wave");
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <main className="min-h-screen w-full bg-background flex flex-col items-center justify-center py-8">
        <div className="w-full max-w-2xl p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">Create Wave</h2>
            <p className="text-center text-gray-500 mb-6">Create the wave with this guided process</p>
            <div className="flex justify-center mb-8 gap-24">
            <button className={`px-4 py-2 rounded-full border-2 flex gap-1 ${step === 1 ? "border-primary  text-black" : "border-black/20 text-black"}`}>
                <span className={`h-[25px] block w-[25px] rounded-full border-2 ${step === 1 ? "border-primary  text-black" : "border-black/20 text-black"}`}>1</span> General Info
            </button>
            <button className={`px-4 py-2 rounded-full border-2 flex gap-1 ${step === 2 ? "border-primary  text-black" : "border-black/20 text-black"}`}>
                <span className={`h-[25px] block w-[25px] rounded-full border-2 ${step === 2 ? "border-primary  text-black" : "border-black/20 text-black"}`}>2</span> Submit & Share
            </button>
            </div>
            {step === 1 && (
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                <label className="block font-semibold mb-1">Title :</label>
                <input
                    type="text"
                    className="w-full border rounded-md px-3 py-2 bg-background outline-none focus:ring-2 focus:ring-primary"
                    placeholder="name, header..."
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                />
                </div>
                <div className="mb-4">
                <label className="block font-semibold mb-1">Category :</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {categories.map(cat => (
                    <button
                        type="button"
                        key={cat.id}
                        className={`flex items-center gap-2 border rounded-md px-4 py-2 font-medium transition-colors ${category === cat.id ? "bg-primary text-white border-primary" : "bg-background border-black/60 hover:bg-primary-light/60"}`}
                        onClick={() => setCategory(cat.id as PetitionCategory)}
                    >
                        <span className="text-xl">{cat.emoji}</span> {cat.name}
                    </button>
                    ))}
                </div>
                </div>
                <div className="mb-4">
                <label className="block font-semibold mb-1">Description :</label>
                <textarea
                    className="w-full border rounded-md box-border resize-none field-sizing-content px-3 py-2 bg-background outline-none focus:ring-2 focus:ring-primary min-h-[120px]"
                    placeholder="What's the issue?"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    required
                />
                </div>
                {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}
                <div className="flex justify-end">
                <button
                    type="submit"
                    className="bg-primary hover:bg-primary-light text-white py-2 px-6 rounded-md font-semibold transition-colors"
                    disabled={submitting}
                >
                    {submitting ? "Submitting..." : "Next"}
                </button>
                </div>
            </form>
            )}
            {step === 2 && (
            <div className="flex flex-col items-center justify-around h-[50vh] py-10">
                <Image
                    src={'/completed.png'}
                    alt={`Completed`}
                    width={90}
                    height={150}
                    className="rounded-md object-cover"
                />
                <h3 className="text-xl font-bold mb-2 text-center">We've received your wave</h3>
                <button
                className="mt-6 px-8 py-2 rounded-full border border-primary text-primary hover:bg-primary-light transition-colors font-semibold"
                onClick={() => router.push("/")}
                >
                Share
                </button>
            </div>
            )}
        </div>
    </main>
  );
} 