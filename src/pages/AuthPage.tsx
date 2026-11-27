import { LockKeyhole, Mail, User } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useApp } from "../context/AppContext";
import { Button } from "../components/ui";

export function AuthPage() {
  const { login, notify } = useApp();
  const [signup, setSignup] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if ((signup && values.name.trim().length < 2) || !values.email.includes("@") || values.password.length < 6) {
      setError("Please enter valid details and a password of at least 6 characters.");
      return;
    }
    login();
    notify(signup ? "Account created — welcome to Collabspace" : "Welcome back");
  };
  return <main className="min-h-dvh bg-[#f6f8fa] px-6 py-8">
    <div className="flex items-center justify-between"><h1 className="font-medium">Collabspace</h1><select aria-label="Language" className="rounded-full border bg-transparent px-3 py-2 text-xs"><option>English</option><option>Arabic</option></select></div>
    <div className="mx-auto mt-[clamp(50px,11vh,116px)] w-full max-w-[600px] rounded-3xl bg-white p-[clamp(28px,5vw,64px)] shadow-[0_8px_30px_rgba(15,23,42,.14)]">
      <h2 className="text-center text-4xl font-bold text-slate-800">{signup ? "Sign Up" : "Sign In"}</h2>
      <p className="mt-3 text-center text-slate-500">{signup ? "Connect with every application!" : "Welcome back, you’ve been missed!"}</p>
      <button onClick={() => notify("Google sign-in connected")} className="mt-6 w-full rounded-lg border border-slate-300 py-3 text-sm text-slate-500 hover:bg-slate-50">G&nbsp;&nbsp; Sign With Google</button>
      <div className="my-7 flex items-center gap-5 text-xs text-slate-500 before:h-px before:flex-1 before:bg-slate-200 after:h-px after:flex-1 after:bg-slate-200">OR</div>
      <form onSubmit={submit} className="space-y-4">
        {signup && <label className="auth-field"><User size={18} /><input aria-label="Full Name" placeholder="Full Name" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} /></label>}
        <label className="auth-field"><Mail size={18} /><input aria-label="Email" type="email" placeholder="Your Email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} /></label>
        <label className="auth-field"><LockKeyhole size={18} /><input aria-label="Password" type="password" placeholder="Password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} /></label>
        {error && <p role="alert" className="text-xs text-red-500">{error}</p>}
        <div className="flex items-center justify-between text-sm text-slate-500"><label><input type="checkbox" defaultChecked className="mr-2 accent-blue-600" />Remember Me</label>{!signup && <button type="button" onClick={() => notify("Password reset link sent")} className="text-blue-600">Forget Password?</button>}</div>
        <Button className="w-full" type="submit">{signup ? "Sign up" : "Log in"}</Button>
      </form>
      <p className="mt-7 text-center text-sm text-slate-500">{signup ? "Already have an account? " : "Don’t have an account yet? "}<button onClick={() => { setSignup(!signup); setError(""); }} className="font-semibold text-blue-600">{signup ? "Sign In" : "Sign Up"}</button></p>
    </div>
  </main>;
}
