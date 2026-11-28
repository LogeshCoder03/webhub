<<<<<<< HEAD
"use client";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import { FieldErrors, useForm, UseFormRegister } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerUser, userLogin } from "@/actions/authActions";
import { userProfessions } from "@/lib/constants";
import { UserProfession } from "@/lib/generated/prisma/enums";
import { Spinner } from "@/components/ui/spinner";
import { useState, useTransition } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { SignUpSchema, SignUpType } from "@/validations/auth";
import { toast } from "@/components/ui/toast";
import { AnimatePresence, motion } from "motion/react";
import { IconBrandGoogle, IconBrandGoogleFilled } from "@tabler/icons-react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";

const transition = {
  duration: 0.35,
  ease: [0.22, 1, 0.36, 1],
};

interface AuthProps {
  label: string;
  type?: string;
  placeholder: string;
  name: string;
  register?: UseFormRegister<any>;
  error?: string;
}

function AuthInput({
  label,
  type = "text",
  placeholder,
  name,
  register,
  error,
}: AuthProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <Field className="space-y-2">
      <FieldLabel htmlFor={name}>{label}</FieldLabel>

      <div className="relative">
        <Input
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          {...register?.(name)}
          required
          name={name}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2
              -translate-y-1/2 text-xs
              text-zinc-500 hover:text-white"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
      <FieldError>{error}</FieldError>
    </Field>
  );
}

const SignUp = () => {
  const [error, setError] = useState<string | undefined>();
  const [isPending, startTransition] = useTransition();
  const [mode, setMode] = useState("login");
  const isSignup = mode === "signup";

  const {
    formState: { errors },
    register,
    handleSubmit,
    setValue,
  } = useForm({
    mode: "onChange",
    defaultValues: {},
    resolver: zodResolver(SignUpSchema),
  });
  const session = useSession();
  const router = useRouter();
  if (session.status === "authenticated") {
    router.replace("/");
    return
  }
  const handleSingup = async (payload: SignUpType) => {
    startTransition(async () => {
      const response = await registerUser(payload);
      toast.add({
        title: response.message,
        type: response.isSuccess ? "success" : "error",
      });
    });
  };
  const handleLogin = async (data: FormData) => {
    console.log(data.get("email"));
    
    startTransition(async () => {
      const response = await userLogin(data);
      setError(response?.message);
    });
  };
  return (
    <main className="min-h-screen p-3 sm:p-6 lg:p-8">
      <div
        className="mx-auto grid min-h-[calc(100vh-3rem)]
        max-w-7xl overflow-hidden rounded-3xl
        border border-white/8 bg-[#202018]
        dark:bg-[#101018] shadow-2xl
        lg:grid-cols-2"
      >
        {/* LEFT VISUAL PANEL */}
        <section
          className="relative hidden overflow-hidden
          bg-[#171126] p-12 lg:flex lg:flex-col
          lg:justify-between xl:p-16"
        >
          <div
            className="absolute inset-0
            bg-[radial-gradient(ellipse_at_20%_20%,rgba(139,92,246,0.25),transparent_50%)]"
          />
          <div
            className="absolute -right-32 top-24
            size-112.5 rounded-full
            border border-violet-300/10
            bg-violet-500/4
            shadow-[0_0_120px_rgba(139,92,246,0.15)]"
          />
          <div
            className="absolute -right-20 top-40
            size-80 rounded-full
            border border-violet-300/10"
          />
          <div className="relative z-10 flex items-center gap-3">
            <div
              className="grid size-10 place-items-center
              rounded-xl bg-violet-500
              font-bold shadow-lg shadow-violet-500/30"
            >
              W
            </div>

            <span className="text-lg font-semibold tracking-tight">WebHub</span>
          </div>
          <div className="relative z-10 max-w-lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition}
            >
              <span
                className="mb-6 inline-flex items-center
                gap-2 rounded-full border
                border-violet-300/20
                bg-violet-400/10 px-3 py-1.5
                text-xs font-medium text-violet-200"
              >
                <span
                  className="size-1.5 rounded-full
                  bg-violet-400"
                />
                Your next chapter starts here
              </span>
              <h1
                className="text-5xl font-semibold
                leading-[1.15] tracking-tight xl:text-6xl"
              >
                Build something
                <span
                  className="block bg-linear-to-r
                  from-violet-300 to-fuchsia-300
                  bg-clip-text text-transparent"
                >
                  extraordinary.
                </span>
              </h1>
              <p
                className="mt-6 max-w-md text-base
                leading-7 text-zinc-400"
              >
                A better place to bring your ideas, your creativity, and your
                ambition together.
              </p>
            </motion.div>
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {["A", "J", "M", "S"].map((item, i) => (
                  <div
                    key={item}
                    className="grid size-10 place-items-center
                      rounded-full border-2 border-[#171126]
                      bg-linear-to-br from-violet-400
                      to-indigo-600 text-xs font-bold"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm font-medium">Join the community</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Create. Connect. Grow.
                </p>
              </div>
            </div>
          </div>
          <div
            className="relative z-10 flex justify-between
            text-xs text-zinc-500"
          >
            <span>© 2026 Nexora</span>
            <span>Made for your next big idea</span>
          </div>
        </section>
        <section
          className="flex min-w-0 flex-col
          justify-center px-6 py-10
          sm:px-12 lg:px-14 xl:px-20"
        >
          <div className="mx-auto w-full max-w-md">
            {/* Mobile brand */}
            {error&&!isSignup && (
              <Alert className="max-w-md w-full p-5 my-4 border-rose-400">
                <AlertCircleIcon className="text-red-800" />
                <AlertTitle>{error}</AlertTitle>
              </Alert>
            )}
            <div className="mb-10 flex items-center gap-3 lg:hidden">
              <div
                className="grid size-10 place-items-center
                rounded-xl bg-violet-500 font-bold"
              >
                N
              </div>
              <span className="text-lg font-semibold">Nexora</span>
            </div>

            <div className="mb-8">
              <h2
                className="text-3xl font-semibold
                tracking-tight sm:text-4xl"
              >
                {isSignup ? "Create your account" : "Welcome back"}
              </h2>

              <p
                className="mt-3 text-sm leading-6
                text-zinc-400"
              >
                {isSignup
                  ? "Start your journey with us today."
                  : "Enter your details to access your account."}
              </p>
            </div>

            {/* Form switcher */}

            <div
              className="mb-8 grid grid-cols-2
              rounded-xl border border-white/7
              bg-white/3 p-1"
            >
              {["login", "signup"].map((item) => (
                <button
                  key={item}
                  onClick={() => setMode(item)}
                  className="relative rounded-lg py-2.5
                    text-sm font-medium capitalize
                    text-zinc-400 transition-colors
                    hover:text-white"
                >
                  {mode === item && (
                    <motion.span
                      layoutId="auth-tab"
                      className="absolute inset-0
                        rounded-lg bg-white/8
                        shadow-sm"
                      transition={transition}
                    />
                  )}

                  <span className="relative z-10">
                    {item === "login" ? "Sign in" : "Sign up"}
                  </span>
                </button>
              ))}
            </div>

            {/* Animated form */}

            <AnimatePresence mode="wait">
              {isSignup ? (
                <motion.form
                  key={mode}
                  action={handleSubmit(handleSingup)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={transition}
                  className="space-y-5"
                >
                  <AuthInput
                    label="Full name"
                    placeholder="John Doe"
                    name="username"
                    register={register}
                    error={errors?.username?.message!}
                  />
                  <AuthInput
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    name="email"
                    register={register}
                    error={errors?.email?.message!}
                  />
                  <AuthInput
                    label="Password"
                    type="password"
                    placeholder="Enter your password"
                    name="password"
                    register={register}
                    error={errors?.password?.message!}
                  />
                  <Field>
                    <FieldLabel>Profession</FieldLabel>
                    <Select
                      {...register("profession")}
                      onValueChange={(data) =>
                        setValue("profession", data as UserProfession)
                      }
                    >
                      <SelectTrigger className="w-45">
                        <SelectValue placeholder="Select a profession" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Profession</SelectLabel>
                          {userProfessions.map((profession, idx) => (
                            <SelectItem key={idx} value={profession}>
                              {profession}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FieldError>{errors.profession?.message}</FieldError>
                    <FieldError />
                  </Field>

                  <AuthInput
                    placeholder="************"
                    type="password"
                    register={register}
                    error={errors?.confirmPassword?.message!}
                    label="Confirm Password"
                    name="confirmPassword"
                  />

                    <label
                      className="flex items-start gap-3
                    text-xs leading-5 text-zinc-400"
                    >
                      <input
                        type="checkbox"
                        required
                        className="mt-1 size-4
                        shrink-0 accent-violet-500"
                      />
                      I agree to the Terms of Service and Privacy Policy.
                    </label>

                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex h-12 w-full
                    items-center justify-center
                    rounded-xl bg-violet-500
                    text-sm font-semibold
                    shadow-lg shadow-violet-500/20
                    transition-colors
                    hover:bg-violet-400"
                  >
                    {isPending?<><Spinner/> Creating</>:"Create account"}
                  </motion.button>
                </motion.form>
              ) : (
                <motion.form
                  key={mode}
                  action={handleLogin}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={transition}
                  className="space-y-5"
                >
                      <AuthInput
                        label="Email address"
                        type="email"
                        placeholder="you@example.com"
                        name="email"
                      />
                      <AuthInput
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        name="password"

                      />

                    <div
                      className="flex items-center
                    justify-between text-sm"
                    >
                      <label
                        className="flex items-center
                      gap-2 text-zinc-400"
                      >
                        <input
                          type="checkbox"
                          className="size-4 accent-violet-500"
                        />
                        Remember me
                      </label>

                      <button
                        type="button"
                        className="font-medium
                        text-violet-300 hover:text-violet-200"
                      >
                        Forgot password?
                      </button>
                    </div>


                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex h-12 w-full
                    items-center justify-center
                    rounded-xl bg-violet-500
                    text-sm font-semibold
                    shadow-lg shadow-violet-500/20
                    transition-colors
                    hover:bg-violet-400"
                  >
                    {isPending?<><Spinner/> Signing</>:"Sign in"}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Divider */}

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/8" />
              <span className="text-xs text-zinc-500">OR CONTINUE WITH</span>
              <div className="h-px flex-1 bg-white/8" />
            </div>

            {/* Social login */}

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex h-12 w-full
                items-center justify-center gap-3
                rounded-xl border border-white/10
                bg-white/3 text-sm font-medium
                transition-colors hover:bg-white/[0.07]"
            >
              <IconBrandGoogleFilled />
              Continue with Google
            </motion.button>

            <p
              className="mt-8 text-center text-sm
              text-zinc-500"
            >
              {isSignup ? "Already have an account?" : "Don't have an account?"}

              <button
                onClick={() => setMode(isSignup ? "login" : "signup")}
                className="ml-1.5 font-semibold
                  text-violet-300 hover:text-violet-200"
              >
                {isSignup ? "Sign in" : "Sign up"}
              </button>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default SignUp;
=======
'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet, FieldTitle } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import Link from 'next/link'
import { toast } from 'sonner'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpSchema, SignUpType } from '@/lib/types'
import { registerUser } from '@/actions/authActions'
import { userProfessions } from '@/lib/constants'
import { UserProfession } from '@/lib/generated/prisma/enums'
import { Spinner } from '@/components/ui/spinner'
import { useTransition } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

const SignUp = () => {
    const [isPending,startTransition]=useTransition()
    const {formState:{errors},register,handleSubmit,setValue}=useForm({
        mode:"onChange",
        defaultValues:{},
        resolver:zodResolver(SignUpSchema),
    })
    const session=useSession()
    const router=useRouter()
    if (session.status==="authenticated") {
        router.replace('/')
    }
    const handleClick=async(data:SignUpType)=>{
        startTransition(async()=>{
            const response=await registerUser(data)
            response.isSuccess?toast.success(response.message):toast.error(response.message)
        })
    }
    return(
        <div className="flex items-center justify-center h-[120vh] md:h-[135vh] lg:h-[135vh]">
            <form className="w-full max-w-md p-4 lg:p-0 md:p-0" action={handleSubmit(handleClick)}>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend className='text-center'>
                            <FieldTitle className='text-md lg:text-[18px] font-semibold'>Create WebHub Account</FieldTitle>
                        </FieldLegend>
                        <FieldSeparator/>
                        <FieldContent>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor='email'>Email</FieldLabel>
                                    <Input type='email' className='focus-visible:ring-blue-600/75' {...register("email")}/>
                                    <FieldError>{errors.email?.message}</FieldError>
                                </Field>
                                <FieldGroup>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Field>
                                            <FieldLabel htmlFor='username'>Username</FieldLabel>
                                            <Input type='text' className='focus-visible:ring-blue-600/75' {...register("username")}/>
                                            <FieldError>{errors.username?.message}</FieldError>
                                        </Field>
                                        <Field>
                                            <FieldLabel>Profession</FieldLabel>
                                                <Select {...register("profession")} onValueChange={(data)=>setValue("profession",data as UserProfession)}>
                                                    <SelectTrigger className="w-[180px]">
                                                        <SelectValue placeholder="Select a profession" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectGroup>
                                                            <SelectLabel>Profession</SelectLabel>
                                                            {userProfessions.map((profession,idx)=><SelectItem key={idx} value={profession}>{profession}</SelectItem>)}
                                                        </SelectGroup>
                                                    </SelectContent>
                                                </Select>
                                                <FieldError>{errors.profession?.message}</FieldError>
                                            <FieldError/>
                                        </Field>
                                    </div>
                                </FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor='password'>Password</FieldLabel>
                                    <Input type='password' className='focus-visible:ring-blue-600/75' {...register("password")}/>
                                    <FieldError>{errors.password?.message}</FieldError>
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor='confirmPassword'>Confirm Password</FieldLabel>
                                    <Input type='password' {...register("confirmPassword")} className='focus-visible:ring-blue-600/75' />
                                    <FieldError>{errors.confirmPassword?.message}</FieldError>
                                </Field>
                            </FieldGroup>
                        </FieldContent>
                    </FieldSet>
                    <FieldGroup>
                        <Field>
                            {isPending?<Button disabled><Spinner/>Registering....</Button>:<Button>SignUp</Button>}
                        </Field>
                    </FieldGroup>
                    <FieldSeparator/>
                    <FieldGroup className='text-center'>
                        <h2 className='font-semibold'>Do you have an account ?<Link href="/login" className='text-blue-500 pl-2'>Login</Link></h2>
                    </FieldGroup>
                </FieldGroup>
            </form>
        </div>
    )
}

export default SignUp
>>>>>>> 25b314652a4d9629051bf7224ce873397eeebc37
