"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    User,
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
import { Input } from "@/components/ui/input";
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldDescription,
} from "@/components/ui/field";
import { signUp } from "@/lib/auth-client";
import { router } from "better-auth/api";


const RegisterPage = () => {
    const router = useRouter()


    const handleRegister = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        const userData = Object.fromEntries(formData.entries())
        console.log('get user data from user', userData);
        const {data, error} = await signUp.email({
            email: userData.email,
            password: userData.password,
            name: userData.name,
            image: userData.photoURL,
            callbackURL: '/'
        })
        if(data){
            alert('Account create successful')
            router.push('/')
            router.refresh()
        }
        if(error){
            console.log('Registration failed', error.message);
        }
        console.log('submit Data', data);
    };

    const loginWithGoogle = ()=> {

    }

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

                            <span className="text-3xl font-extrabold">
                                Uddog
                            </span>
                        </Link>

                        <div className="mt-24">
                            <p className="text-sm font-bold uppercase tracking-[4px] text-emerald-300">
                                Together We Make Impact
                            </p>

                            <h1 className="mt-5 text-5xl font-extrabold leading-tight">
                                Be Part of
                                <br />
                                Something Bigger.
                            </h1>

                            <p className="mt-6 max-w-sm text-lg leading-8 text-emerald-100">
                                Create meaningful connections, discover
                                community events, and turn small actions
                                into big changes.
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 border-t border-emerald-700 pt-6">
                        <p className="text-sm text-emerald-200">
                            Every great change starts with one person.
                        </p>
                    </div>
                </div>

                {/* Right Side */}
                <div className="p-6 sm:p-10 lg:p-12">

                    <div className="mb-7 text-center lg:text-left">
                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 lg:hidden">
                            <Leaf size={30} />
                        </div>

                        <p className="text-sm font-bold uppercase tracking-[3px] text-emerald-700">
                            Join Our Community
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-emerald-950 sm:text-4xl">
                            Create Account
                        </h2>

                        <p className="mt-3 text-stone-500">
                            Start making a difference with Uddog.
                        </p>
                    </div>

                    {/* Social Signup */}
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
                    <div className="my-6 flex items-center gap-4">
                        <div className="h-px flex-1 bg-stone-200" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                            Or register with email
                        </span>
                        <div className="h-px flex-1 bg-stone-200" />
                    </div>

                    {/* Signup Form */}
                    <form onSubmit={handleRegister}>
                        <FieldGroup className="gap-4">

                            {/* Name */}
                            <Field>
                                <FieldLabel htmlFor="name" className="font-bold text-emerald-950">
                                    Full Name
                                </FieldLabel>

                                <div className="relative">
                                    <User
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                                    />

                                    <Input
                                        id="name"
                                        name="name"
                                        placeholder="Your full name"
                                        required
                                        className="h-12 rounded-xl border-stone-200 pl-12 focus-visible:ring-emerald-600"
                                    />
                                </div>
                            </Field>

                            {/* Email */}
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

                            {/* Photo URL */}
                            <Field>
                                <FieldLabel htmlFor="photoURL" className="font-bold text-emerald-950">
                                    Profile Photo URL
                                </FieldLabel>

                                <Input
                                    id="photoURL"
                                    name="photoURL"
                                    type="url"
                                    placeholder="https://example.com/photo.jpg"
                                    className="h-12 rounded-xl border-stone-200 focus-visible:ring-emerald-600"
                                />

                                <FieldDescription>
                                    Optional. You can add your profile picture later.
                                </FieldDescription>
                            </Field>

                            {/* Password */}
                            <Field>
                                <FieldLabel htmlFor="password" className="font-bold text-emerald-950">
                                    Password
                                </FieldLabel>

                                <div className="relative">
                                    <Lock
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                                    />

                                    <Input
                                        id="password"
                                        name="password"
                                        placeholder="Create a password"
                                        required
                                        minLength={6}
                                        className="h-12 rounded-xl border-stone-200 pl-12 pr-12 focus-visible:ring-emerald-600"
                                    />
                                </div>

                                <FieldDescription>
                                    At least 6 characters, including uppercase and lowercase letters.
                                </FieldDescription>
                            </Field>

                            {/* Submit */}
                            <Button
                                type="submit"
                                className="mt-2 h-13 w-full rounded-xl bg-emerald-700 text-base font-bold text-white hover:bg-emerald-800"
                            >
                                Create Account

                                <ArrowRight size={19} className="ml-2" />

                            </Button>

                        </FieldGroup>
                    </form>

                    {/* Login Link */}
                    <p className="mt-7 text-center text-sm text-stone-500">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="font-bold text-emerald-700 hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>

                </div>
            </div>
        </main>
    );
};

export default RegisterPage;