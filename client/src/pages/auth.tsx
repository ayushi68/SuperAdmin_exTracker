import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLogin, useForgotPassword, useVerifyOtp, useResetPassword } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Loader2, ArrowLeft, Mail, Lock, ShieldCheck, KeyRound } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Login Schema
const loginSchema = z.object({
  username: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

// Forgot Password Schemas
const emailSchema = z.object({ email: z.string().email() });
const otpSchema = z.object({ otp: z.string().length(6, "OTP must be 6 digits") });
const resetSchema = z.object({ 
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string()
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

type AuthView = "login" | "forgot-email" | "forgot-otp" | "forgot-reset";

export default function AuthPage() {
  const [view, setView] = useState<AuthView>("login");
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");

  const loginMutation = useLogin();
  const forgotPasswordMutation = useForgotPassword();
  const verifyOtpMutation = useVerifyOtp();
  const resetPasswordMutation = useResetPassword();

  // Forms
  const loginForm = useForm<z.infer<typeof loginSchema>>({ resolver: zodResolver(loginSchema) });
  const emailForm = useForm<z.infer<typeof emailSchema>>({ resolver: zodResolver(emailSchema) });
  const otpForm = useForm<z.infer<typeof otpSchema>>({ resolver: zodResolver(otpSchema) });
  const resetForm = useForm<z.infer<typeof resetSchema>>({ resolver: zodResolver(resetSchema) });

  const onLogin = (data: z.infer<typeof loginSchema>) => loginMutation.mutate(data);

  const onSendOtp = (data: z.infer<typeof emailSchema>) => {
    forgotPasswordMutation.mutate(data, {
      onSuccess: () => {
        setResetEmail(data.email);
        setView("forgot-otp");
      }
    });
  };

  const onVerifyOtp = (data: z.infer<typeof otpSchema>) => {
    verifyOtpMutation.mutate({ email: resetEmail, otp: data.otp }, {
      onSuccess: () => {
        setResetOtp(data.otp);
        setView("forgot-reset");
      }
    });
  };

  const onResetPassword = (data: z.infer<typeof resetSchema>) => {
    resetPasswordMutation.mutate({ 
      email: resetEmail, 
      otp: resetOtp, 
      newPassword: data.newPassword 
    }, {
      onSuccess: () => {
        setView("login");
        // Reset forms
        loginForm.reset();
        emailForm.reset();
        otpForm.reset();
        resetForm.reset();
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <Card className="border-none shadow-2xl shadow-purple-900/10">
          <CardHeader className="space-y-1 text-center pb-8 pt-8">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 text-primary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <CardTitle className="text-2xl font-display font-bold">Admin Portal</CardTitle>
            <CardDescription>
              {view === "login" && "Enter your credentials to access the dashboard"}
              {view === "forgot-email" && "We'll send you an OTP to reset your password"}
              {view === "forgot-otp" && `Enter the OTP sent to ${resetEmail}`}
              {view === "forgot-reset" && "Create a new strong password"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <AnimatePresence mode="wait">
              {/* LOGIN VIEW */}
              {view === "login" && (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <Form {...loginForm}>
                    <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                      <FormField
                        control={loginForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="admin@example.com" className="pl-9 h-11" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={loginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <div className="flex items-center justify-between">
                              <FormLabel>Password</FormLabel>
                              <Button 
                                type="button" 
                                // variant="link" 
                                className="px-0 font-normal h-auto text-xs text-primary"
                                onClick={() => setView("forgot-email")}
                              >
                                Forgot password?
                              </Button>
                            </div>
                            <FormControl>
                              <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input type="password" placeholder="••••••••" className="pl-9 h-11" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full h-11 text-md font-medium mt-2 bg-gradient-to-r from-primary to-purple-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-primary/20"
                        disabled={loginMutation.isPending}
                      >
                        {loginMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
                      </Button>
                    </form>
                  </Form>
                </motion.div>
              )}

              {/* FORGOT EMAIL VIEW */}
              {view === "forgot-email" && (
                <motion.div
                  key="forgot-email"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Form {...emailForm}>
                    <form onSubmit={emailForm.handleSubmit(onSendOtp)} className="space-y-4">
                      <FormField
                        control={emailForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="admin@example.com" className="pl-9 h-11" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex flex-col gap-2 mt-4">
                        <Button type="submit" className="w-full h-11" disabled={forgotPasswordMutation.isPending}>
                          {forgotPasswordMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Send OTP"}
                        </Button>
                        <Button type="button" variant="ghost" className="w-full" onClick={() => setView("login")}>
                          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Login
                        </Button>
                      </div>
                    </form>
                  </Form>
                </motion.div>
              )}

              {/* FORGOT OTP VIEW */}
              {view === "forgot-otp" && (
                <motion.div
                  key="forgot-otp"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Form {...otpForm}>
                    <form onSubmit={otpForm.handleSubmit(onVerifyOtp)} className="space-y-4">
                      <FormField
                        control={otpForm.control}
                        name="otp"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Enter 6-digit OTP</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <KeyRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="123456" className="pl-9 h-11 tracking-widest text-center text-lg font-mono" maxLength={6} {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex flex-col gap-2 mt-4">
                        <Button type="submit" className="w-full h-11" disabled={verifyOtpMutation.isPending}>
                          {verifyOtpMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Verify OTP"}
                        </Button>
                        <Button type="button" variant="ghost" className="w-full" onClick={() => setView("forgot-email")}>
                          <ArrowLeft className="mr-2 h-4 w-4" /> Change Email
                        </Button>
                      </div>
                    </form>
                  </Form>
                </motion.div>
              )}

              {/* RESET PASSWORD VIEW */}
              {view === "forgot-reset" && (
                <motion.div
                  key="forgot-reset"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Form {...resetForm}>
                    <form onSubmit={resetForm.handleSubmit(onResetPassword)} className="space-y-4">
                      <FormField
                        control={resetForm.control}
                        name="newPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>New Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input type="password" placeholder="••••••••" className="pl-9 h-11" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={resetForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Confirm Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input type="password" placeholder="••••••••" className="pl-9 h-11" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex flex-col gap-2 mt-4">
                        <Button type="submit" className="w-full h-11" disabled={resetPasswordMutation.isPending}>
                          {resetPasswordMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Reset Password"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
          <CardFooter className="flex justify-center text-xs text-muted-foreground pb-6">
            Protected by enterprise-grade security
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
