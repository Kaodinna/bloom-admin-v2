"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminLogin, saveToken } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await adminLogin(email, pass);
      if (data.response?.token) {
        saveToken(data.response.token);
        router.push("/dashboard");
      } else {
        setError("Invalid credentials or insufficient permissions.");
      }
    } catch {
      setError("Connection failed. Check NEXT_PUBLIC_BUBBLE_BASE_URL.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    router.push("/dashboard");
  }, []);
  return (
    <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center">
      <div className="bg-ivory rounded-[16px] border border-cream-dark p-10 w-[400px] shadow-md">
        <div className="font-serif text-[1.8rem] text-ink mb-1">
          Bloom Admin
        </div>
        <p className="text-[.78rem] text-ink-soft mb-8">
          Sign in with your admin account
        </p>

        {error && (
          <div className="bg-[#FDF0EE] border border-[#E8C8C0] rounded-[9px] px-4 py-3 text-[.76rem] text-rust mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="text-[.68rem] font-bold uppercase tracking-[.8px] text-ink-soft block mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-cream border border-cream-dark rounded-[9px] px-4 py-3 text-[.82rem] text-ink outline-none focus:border-gold font-sans transition-colors"
              placeholder="admin@bloomapp.com"
            />
          </div>
          <div>
            <label className="text-[.68rem] font-bold uppercase tracking-[.8px] text-ink-soft block mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
              className="w-full bg-cream border border-cream-dark rounded-[9px] px-4 py-3 text-[.82rem] text-ink outline-none focus:border-gold font-sans transition-colors"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-gold text-white font-semibold text-[.85rem] rounded-[9px] py-3 mt-2 border-none cursor-pointer hover:opacity-85 transition-opacity font-sans disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Sign In →"}
          </button>
        </form>

        <p className="text-[.68rem] text-ink-xs mt-6 text-center">
          Requires admin role on Bubble User record
        </p>
      </div>
    </div>
  );
}
