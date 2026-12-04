
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Leaf,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldDescription,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { signIn } from "@/lib/auth-client";


const LoginPage = () => {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);


    const handleLogin = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        const userData = Object.fromEntries(formData.entries())
        console.log('get login data', userData);

        const { data, error } = await signIn.email({
            email: userData.email,
            password: userData.password,
            callbackURL: '/'
        })

        console.log('login done ', data);
        if (data) {
            router.push('/')
            router.refresh()
        }
        if (error) {
            console.log('Login failed', error.message);
        }
    };


    return (
        <main className="flex min-h-screen items-center justify-center bg-[#FAFAF5] px-4 py-12">

            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-xl lg:grid-cols-2">

                {/* Left Side */}
                <div className="relative hidden flex-col justify-between overflow-hidden bg-emerald-900 p-12 text-white lg:flex">

                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-700/50 blur-2xl" />
                    <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-emerald-600/40 blur-2xl" />

                    <div className="relative z-10">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-800">
                                <Leaf size={27} />
                            </div>
                            <span className="text-3xl font-extrabold tracking-tight">
                                Uddog
                            </span>
                        </Link>

                        <div className="mt-24">
                            <p className="text-sm font-bold uppercase tracking-[4px] text-emerald-300">
                                Together We Make Impact
                            </p>

                            <h1 className="mt-5 text-5xl font-extrabold leading-tight">
                                Small Actions.
                                <br />
                                Big Changes.
                            </h1>

                            <p className="mt-6 max-w-sm text-lg leading-8 text-emerald-100">
                                Connect with people, join meaningful events,
                                and make your community a better place.
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 border-t border-emerald-700 pt-6">
                        <p className="text-sm text-emerald-200">
                            Be the reason someone believes in kindness.
                        </p>
                    </div>
                </div>

                {/* Right Side */}
                <div className="p-6 sm:p-10 lg:p-12">

                    <div className="mb-8 text-center lg:text-left">
                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 lg:hidden">
                            <Leaf size={30} />
                        </div>

                        <p className="text-sm font-bold uppercase tracking-[3px] text-emerald-700">
                            Welcome Back
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-emerald-950 sm:text-4xl">
                            Sign in to Uddog
                        </h2>

                        <p className="mt-3 text-stone-500">
                            Continue your journey of making an impact.
                        </p>
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        <Button
                            type="button"
                            variant="outline"
                            className="h-12 gap-3 rounded-xl border-stone-200 font-semibold text-stone-700 hover:bg-stone-50"
                        >
                            <FcGoogle size={21} />

                            Google
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            className="h-12 gap-3 rounded-xl border-stone-200 font-semibold text-stone-700 hover:bg-stone-50"
                        >
                            <FaGithub size={21} />

                            GitHub
                        </Button>

                    </div>

                    {/* Divider */}
                    <div className="my-7 flex items-center gap-4">
                        <div className="h-px flex-1 bg-stone-200" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                            Or continue with email
                        </span>
                        <div className="h-px flex-1 bg-stone-200" />
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleLogin}>
                        <FieldGroup className="gap-5">

                            <Field>
                                <FieldLabel htmlFor="email" className="font-bold text-emerald-950">
                                    Email Address
                                </FieldLabel>

                                <div className="relative">
                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                                    />

                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        required
                                        className="h-12 rounded-xl border-stone-200 pl-12 focus-visible:ring-emerald-600"
                                    />
                                </div>
                            </Field>

                            <Field>
                                <div className="flex items-center justify-between">
                                    <FieldLabel htmlFor="password" className="font-bold text-emerald-950">
                                        Password
                                    </FieldLabel>

                                    <Link
                                        href="/forgot-password"
                                        className="text-sm font-semibold text-emerald-700 hover:underline"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>

                                <div className="relative">
                                    <Lock
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                                    />

                                    <Input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        required
                                        className="h-12 rounded-xl border-stone-200 pl-12 pr-12 focus-visible:ring-emerald-600"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-emerald-700"
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>
                            </Field>

                            <div className="flex items-center gap-2">
                                <Checkbox id="remember" />
                                <label
                                    htmlFor="remember"
                                    className="cursor-pointer text-sm text-stone-600"
                                >
                                    Remember me
                                </label>
                            </div>

                            <Button
                                type="submit"
                                className="h-13 w-full rounded-xl bg-emerald-700 text-base font-bold text-white hover:bg-emerald-800"
                            >
                                Sign In
                                <ArrowRight size={19} className="ml-2" />
                            </Button>

                        </FieldGroup>
                    </form>

                    {/* Register Link */}
                    <p className="mt-8 text-center text-sm text-stone-500">
                        Dont have an account?{" "}
                        <Link
                            href="/sign-up"
                            className="font-bold text-emerald-700 hover:underline"
                        >
                            Create an account
                        </Link>
                    </p>

                </div>
            </div>
        </main>
    );
};

export default LoginPage;
