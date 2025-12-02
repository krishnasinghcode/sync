import { useState, ChangeEvent, FormEvent } from 'react';
import axios from 'axios';

export default function Login() {
    interface LoginFormData {
        email: string;
        password: string;
    }

    interface SignupFormData {
        firstName: string;
        lastName: string;
        email: string;
        password: string;
    }

    const [isLogin, setIsLogin] = useState<boolean>(true);
    const [loginFormData, setLoginFormData] = useState<LoginFormData>({ 
        email: "", 
        password: "" 
    });
    const [signupFormData, setSignupFormData] = useState<SignupFormData>({ 
        firstName: "",
        lastName: "",
        email: "", 
        password: "" 
    });
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");
    const [success, setSuccess] = useState<string>("");

    const handleLoginChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setLoginFormData((prev) => ({ ...prev, [name]: value }));
        if (error) setError("");
    };

    const handleSignupChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSignupFormData((prev) => ({ ...prev, [name]: value }));
        if (error) setError("");
    };

    const handleLoginSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const response = await axios.post(
                "http://localhost:3000/api/user/login", 
                loginFormData,
                { withCredentials: true }
            );
            
            console.log("Login successful:", response.data);
            
            if (response.data.accessToken) {
                localStorage.setItem('accessToken', response.data.accessToken);
            }
            
            // Redirect to dashboard
            window.location.href = '/';
            
        } catch (err: any) {
            console.error("Login failed:", err);
            setError(
                err.response?.data?.message || 
                err.response?.data?.error || 
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleSignupSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const response = await axios.post(
                "http://localhost:3000/api/user/signup", 
                signupFormData
            );
            
            console.log("Signup successful:", response.data);
            setSuccess("Account created successfully! You can now login.");
            
            // Switch to login form after successful signup
            setTimeout(() => {
                setIsLogin(true);
                setSuccess("");
                // Clear signup form
                setSignupFormData({ firstName: "", lastName: "", email: "", password: "" });
            }, 2000);
            
        } catch (err: any) {
            console.error("Signup failed:", err);
            setError(
                err.response?.data?.message || 
                err.response?.data?.error || 
                "Signup failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError("");
        setSuccess("");
        // Clear forms when switching
        setLoginFormData({ email: "", password: "" });
        setSignupFormData({ firstName: "", lastName: "", email: "", password: "" });
    };

    const isLoginValid = loginFormData.email && loginFormData.password;
    const isSignupValid = signupFormData.firstName && signupFormData.lastName && 
                         signupFormData.email && signupFormData.password;

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body">
                    <div className="text-center mb-6">
                        <h1 className="text-2xl font-bold">
                            {isLogin ? "Login" : "Create Account"}
                        </h1>
                        <p className="text-base-content/70 mt-2">
                            {isLogin ? "Welcome back! Please sign in to continue." : "Join us today! Create your account."}
                        </p>
                    </div>
                    
                    {error && (
                        <div className="alert alert-error">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{error}</span>
                        </div>
                    )}
                    
                    {success && (
                        <div className="alert alert-success">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{success}</span>
                        </div>
                    )}
                    
                    {isLogin ? (
                        // Login Form
                        <form onSubmit={handleLoginSubmit} className="space-y-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Email</span>
                                </label>
                                <input
                                    name="email"
                                    type="email"
                                    placeholder="example@mail.com"
                                    autoComplete="email"
                                    value={loginFormData.email}
                                    onChange={handleLoginChange}
                                    required
                                    className="input input-bordered"
                                    disabled={loading}
                                />
                            </div>
                            
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Password</span>
                                </label>
                                <input
                                    name="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    value={loginFormData.password}
                                    onChange={handleLoginChange}
                                    required
                                    className="input input-bordered"
                                    disabled={loading}
                                />
                            </div>
                            
                            <div className="form-control mt-6">
                                <button
                                    type="submit"
                                    className={`btn btn-primary ${loading ? 'loading' : ''}`}
                                    disabled={loading || !isLoginValid}
                                >
                                    {loading ? "Signing in..." : "Sign In"}
                                </button>
                            </div>
                        </form>
                    ) : (
                        // Signup Form
                        <form onSubmit={handleSignupSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">First Name</span>
                                    </label>
                                    <input
                                        name="firstName"
                                        type="text"
                                        placeholder="John"
                                        autoComplete="given-name"
                                        value={signupFormData.firstName}
                                        onChange={handleSignupChange}
                                        required
                                        className="input input-bordered"
                                        disabled={loading}
                                    />
                                </div>
                                
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Last Name</span>
                                    </label>
                                    <input
                                        name="lastName"
                                        type="text"
                                        placeholder="Doe"
                                        autoComplete="family-name"
                                        value={signupFormData.lastName}
                                        onChange={handleSignupChange}
                                        required
                                        className="input input-bordered"
                                        disabled={loading}
                                    />
                                </div>
                            </div>
                            
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Email</span>
                                </label>
                                <input
                                    name="email"
                                    type="email"
                                    placeholder="example@mail.com"
                                    autoComplete="email"
                                    value={signupFormData.email}
                                    onChange={handleSignupChange}
                                    required
                                    className="input input-bordered"
                                    disabled={loading}
                                />
                            </div>
                            
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Password</span>
                                </label>
                                <input
                                    name="password"
                                    type="password"
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    value={signupFormData.password}
                                    onChange={handleSignupChange}
                                    required
                                    className="input input-bordered"
                                    disabled={loading}
                                />
                                <label className="label">
                                    <span className="label-text-alt text-base-content/60">
                                        Use 8+ characters with a mix of letters, numbers & symbols
                                    </span>
                                </label>
                            </div>
                            
                            <div className="form-control mt-6">
                                <button
                                    type="submit"
                                    className={`btn btn-primary ${loading ? 'loading' : ''}`}
                                    disabled={loading || !isSignupValid}
                                >
                                    {loading ? "Creating Account..." : "Create Account"}
                                </button>
                            </div>
                        </form>
                    )}
                    
                    <div className="divider">OR</div>
                    
                    <div className="text-center">
                        <p className="text-sm text-base-content/70">
                            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                            <button 
                                onClick={toggleMode}
                                className="link link-primary"
                                disabled={loading}
                            >
                                {isLogin ? "Sign up" : "Sign in"}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}