// client/src/pages/Login.jsx
/**
 * Login Page - Authentication for Bodhi Trail
 * @module pages/Login
 */

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaArrowRight } from 'react-icons/fa';
import { GiLotus } from 'react-icons/gi';
import { gsap } from 'gsap';
import PilgrimPathBackground from '../components/common/PilgrimPathBackground';
import PrayerFlagBunting from '../components/common/PrayerFlagBunting';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});

  const containerRef = useRef(null);
  const formRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    // Entrance animations
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.fromTo(containerRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.8 }
    )
    .fromTo(titleRef.current,
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.4'
    )
    .fromTo(formRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
      '-=0.3'
    );

    return () => {
      tl.kill();
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 1500);
  };

  const togglePassword = () => setShowPassword(!showPassword);

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center px-4 py-12 bg-linear-to-br from-bodhi-navy-deep via-[#1C2541] to-bodhi-navy-deep relative overflow-hidden"
    >
      <PilgrimPathBackground />

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-md">
        <div 
          ref={formRef}
          className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 md:p-10 border border-white/10 shadow-2xl"
        >
          {/* Header */}
          <div ref={titleRef} className="text-center mb-8">
            <Link to="/" className="inline-block mb-4">
              <div className="flex items-center justify-center gap-2">
                <div className="w-12 h-12 bg-bodhi-gold rounded-full flex items-center justify-center">
                  <GiLotus className="text-bodhi-navy-deep text-xl" />
                </div>
              </div>
            </Link>
            <PrayerFlagBunting />
            <h1 className="text-3xl md:text-4xl font-serif text-white mb-2">
              Welcome Back
            </h1>
            <p className="text-white/60 text-sm">
              Sign in to continue your pilgrimage journey
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={`w-full pl-12 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.email 
                      ? 'border-red-500 focus:ring-red-500/30' 
                      : 'border-white/10 focus:ring-bodhi-gold/30 focus:border-bodhi-gold'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className={`w-full pl-12 pr-12 py-3 bg-white/5 border rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.password 
                      ? 'border-red-500 focus:ring-red-500/30' 
                      : 'border-white/10 focus:ring-bodhi-gold/30 focus:border-bodhi-gold'
                  }`}
                />
                <button
                  type="button"
                  onClick={togglePassword}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-white/60 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 checked:bg-bodhi-gold checked:border-bodhi-gold focus:ring-bodhi-gold/30"
                />
                Remember me
              </label>
              <Link 
                to="/forgot-password" 
                className="text-bodhi-gold text-sm hover:text-white transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-bodhi-gold text-bodhi-navy-deep rounded-xl font-semibold hover:bg-white transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-bodhi-gold/30 flex items-center justify-center gap-2 group"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-bodhi-navy-deep border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            {/* Sign up link */}
            <p className="text-center text-white/60 text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="text-bodhi-gold hover:text-white transition-colors font-medium">
                Create Account
              </Link>
            </p>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-white/30 text-xs mt-6">
          By signing in, you agree to our{' '}
          <Link to="/terms" className="text-white/40 hover:text-white/60 transition-colors">Terms of Service</Link>
          {' '}and{' '}
          <Link to="/privacy" className="text-white/40 hover:text-white/60 transition-colors">Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
