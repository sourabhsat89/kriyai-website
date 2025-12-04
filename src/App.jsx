import React, { useState, useEffect } from 'react';
import { ShoppingBag, Instagram, Check, Download, Star, Shield, Zap, ChevronRight, Menu, X, Loader, Triangle } from 'lucide-react';

// --- Mock Data & Config ---
const PRODUCT = {
  name: "The KRIYAI Viral Pack",
  description: "200+ Premium AI Prompts to skyrocket your Instagram engagement. Edit photos, write captions, and generate ideas instantly with KRIYAI.",
  price: 49, // INR
  originalPrice: 1999,
  features: [
    "100+ Cinematic Color Grading Prompts",
    "50+ Viral Caption Generators",
    "Reels Script Writer Prompts",
    "Influencer Bio Optimizer",
    "Lifetime Updates Included"
  ]
};

// --- Components ---

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
  const baseStyle = "px-6 py-3 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 shadow-lg";
  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 via-blue-500 to-pink-500 text-white hover:shadow-cyan-500/50 border border-transparent",
    secondary: "bg-white text-gray-900 hover:bg-gray-50 border border-gray-200",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white/10"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
    </button>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }) => (
  <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-cyan-500/30 transition-colors">
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-pink-600 flex items-center justify-center mb-4">
      <Icon className="text-white w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const TestimonialCard = ({ name, handle, text, image }) => (
  <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-400 to-pink-500 p-[2px]">
        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} alt={name} className="w-full h-full rounded-full bg-gray-900" />
      </div>
      <div>
        <h4 className="font-bold text-white">{name}</h4>
        <p className="text-xs text-pink-400">{handle}</p>
      </div>
    </div>
    <div className="flex gap-1 mb-3 text-yellow-400">
      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
    </div>
    <p className="text-gray-300 text-sm italic">"{text}"</p>
  </div>
);

// --- Main Application ---

export default function App() {
  const [view, setView] = useState('landing'); // landing, checkout, success
  const [isLoading, setIsLoading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // AUTOMATICALLY LOAD RAZORPAY SCRIPT
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // REAL Razorpay Payment Handler
  const handlePayment = () => {
    // 1. Check if Razorpay script is loaded
    if (!window.Razorpay) {
      alert("Razorpay SDK failed to load. Please check your internet connection.");
      return;
    }

    setIsLoading(true);

    // 2. Configure options
    const options = {
      key: "rzp_live_RnZnJaFgD4wKZ5", // <--- PASTE YOUR KEY ID HERE (e.g., rzp_live_...)
      amount: PRODUCT.price * 100, // Amount in paise (49 INR = 4900 paise)
      currency: "INR",
      name: "KRIYAI",
      description: "Premium Prompt Pack",
      image: "https://placehold.co/512x512?text=KRIYAI", // Optional: Replace with your logo URL
      
      // 3. Handle Success
      handler: function (response) {
        // In a real production app, you would send:
        // response.razorpay_payment_id, response.razorpay_order_id, and response.razorpay_signature
        // to your backend to verify the payment authenticity.
        
        console.log("Payment Successful!", response);
        setIsLoading(false);
        setView('success');
        window.scrollTo(0, 0);
      },

      // 4. User Information for Checkout Form
      prefill: {
        name: "", // Leave empty to let user type, or pre-fill if you have data
        email: "",
        contact: ""
      },

      // 5. Customize the Popup Color
      theme: {
        color: "#06b6d4" // Cyan color to match your KRIYAI brand
      }
    };

    // 6. Open Razorpay
    try {
      const rzp1 = new window.Razorpay(options);
      rzp1.on('payment.failed', function (response){
        setIsLoading(false);
        alert(`Payment Failed: ${response.error.description}`);
      });
      rzp1.open();
    } catch (error) {
      setIsLoading(false);
      console.error("Razorpay Error:", error);
    }
  };

  // Mock Download Handler
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob(
      ["Welcome to KRIYAI!\n\nHere are your prompts:\n1. Cinematic Portrait: 'Act as a professional colorist...'\n2. Viral Reel Script: 'Write a 30s script about...'"], 
      {type: 'text/plain'}
    );
    element.href = URL.createObjectURL(file);
    element.download = "KRIYAI_Prompts_Pack.txt"; // In real app, this would be a .zip link
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // --- Views ---

  const SuccessView = () => (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Confetti Background Effect (CSS only for simplicity) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-500/40 via-gray-900 to-gray-900"></div>

      <div className="bg-gray-800/80 backdrop-blur-xl p-8 rounded-3xl border border-green-500/30 shadow-2xl max-w-md w-full z-10 animate-fade-in-up">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-green-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Payment Successful!</h2>
        <p className="text-gray-400 mb-8">Your order #KRI-{Math.floor(Math.random() * 10000)} has been confirmed. You're ready to create.</p>
        
        <div className="bg-gray-900/50 rounded-xl p-4 mb-8 border border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="bg-cyan-500/20 p-2 rounded-lg">
              <Zap className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">KRIYAI Master Pack.zip</p>
              <p className="text-gray-500 text-xs">2.4 MB • PDF & Txt</p>
            </div>
          </div>
        </div>

        <Button onClick={handleDownload} className="w-full animate-pulse">
          <Download className="w-5 h-5" /> Download Now
        </Button>
        
        <button onClick={() => setView('landing')} className="mt-6 text-gray-500 text-sm hover:text-white transition-colors">
          Return to Home
        </button>
      </div>
    </div>
  );

  const CheckoutModal = () => {
    if (view !== 'checkout') return null;
    
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="bg-gray-900 w-full max-w-lg rounded-3xl border border-gray-700 shadow-2xl overflow-hidden relative">
          <button 
            onClick={() => setView('landing')}
            className="absolute top-4 right-4 text-gray-400 hover:text-white p-2"
          >
            <X size={20} />
          </button>

          <div className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <ShoppingBag className="text-cyan-500" />
              <h2 className="text-2xl font-bold text-white">Checkout</h2>
            </div>

            {/* Product Summary */}
            <div className="bg-gray-800 rounded-xl p-4 mb-6 flex justify-between items-center">
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Item</p>
                <p className="text-white font-medium">{PRODUCT.name}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Total</p>
                <p className="text-cyan-400 font-bold text-xl">₹{PRODUCT.price}</p>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-gray-400 text-sm mb-2 ml-1">Email Address (for delivery)</label>
                <input 
                  type="email" 
                  placeholder="you@example.com" 
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2 ml-1">Phone Number (optional)</label>
                <input 
                  type="tel" 
                  placeholder="+91 98765 43210" 
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            {/* Payment Methods Mockup */}
            <div className="mb-8">
               <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold mb-3">Secure Payment via</p>
               <div className="flex gap-3 opacity-70">
                  <div className="h-8 bg-white rounded px-2 flex items-center"><img src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg" alt="Razorpay" className="h-4" /></div>
                  <div className="h-8 bg-white rounded px-2 flex items-center font-bold text-blue-800 text-xs">UPI / Cards / NetBanking</div>
               </div>
            </div>

            <Button onClick={handlePayment} disabled={isLoading} className="w-full">
              {isLoading ? <><Loader className="animate-spin" /> Processing...</> : `Pay ₹${PRODUCT.price} Securely`}
            </Button>
            
            <p className="text-center text-gray-500 text-xs mt-4 flex items-center justify-center gap-1">
              <Shield size={12} /> 100% Secure SSL Encrypted Payment
            </p>
          </div>
        </div>
      </div>
    );
  };

  if (view === 'success') return <SuccessView />;

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans selection:bg-cyan-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 bg-gray-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center font-bold text-2xl tracking-widest uppercase">
            <span className="text-white z-20">KRIY</span>
            
            {/* Logo 'A' with Prism Rays */}
            <div className="relative flex items-center justify-center w-12 h-10 mx-1">
               {/* Left Blue Ray - Spotlight Effect */}
               <div 
                 className="absolute right-1/2 top-1/2 -translate-y-1/2 w-48 h-12 z-0 origin-right"
                 style={{
                   background: 'linear-gradient(90deg, rgba(6,182,212,0) 0%, rgba(6,182,212,0.1) 40%, rgba(6,182,212,0.8) 100%)',
                   clipPath: 'polygon(0% 0%, 100% 40%, 100% 60%, 0% 100%)',
                   transform: 'translateY(-50%)'
                 }}
               ></div>
               
               {/* Right Pink Ray - Spotlight Effect */}
               <div 
                 className="absolute left-1/2 top-1/2 -translate-y-1/2 w-48 h-12 z-0 origin-left"
                 style={{
                    background: 'linear-gradient(90deg, rgba(236,72,153,0.8) 0%, rgba(236,72,153,0.1) 60%, rgba(236,72,153,0) 100%)',
                    clipPath: 'polygon(0% 40%, 100% 0%, 100% 100%, 0% 60%)',
                    transform: 'translateY(-50%)'
                 }}
               ></div>

               {/* Central Glowing Triangle A */}
               <div className="relative z-10">
                 {/* Glow behind A */}
                 <div className="absolute inset-0 bg-white blur-md opacity-70"></div>
                 <Triangle className="text-white fill-white relative z-20 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" size={28} strokeWidth={0} />
               </div>
            </div>

            <span className="text-white z-20">I</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#samples" className="hover:text-white transition-colors">Samples</a>
            <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
            <Button onClick={() => setView('checkout')} variant="primary" className="!py-2 !px-4 !text-xs">
              Get Access
            </Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-30 bg-gray-950 pt-20 px-6 md:hidden">
           <div className="flex flex-col gap-6 text-xl font-bold text-gray-300">
            <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
            <a href="#samples" onClick={() => setIsMenuOpen(false)}>Samples</a>
            <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
            <Button onClick={() => {setIsMenuOpen(false); setView('checkout');}} className="w-full">Get Access Now</Button>
           </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Ambient Background Glow - adjusted for new brand colors */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[100px] -z-10"></div>

        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-sm font-medium text-gray-300">Updated for 2024 Trends</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Edit Instagram Photos<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500">
              Like a Pro with KRIYAI
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop guessing. Copy & paste our engineered KRIYAI prompts to generate stunning captions, color grading ideas, and viral reel scripts instantly.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button onClick={() => setView('checkout')} className="w-full sm:w-auto text-lg px-8 py-4">
              Unlock 200+ Prompts <ChevronRight size={20} />
            </Button>
            <p className="text-sm text-gray-500 mt-2 sm:mt-0">
              <span className="line-through mr-2">₹{PRODUCT.originalPrice}</span> 
              <span className="text-white font-bold">₹{PRODUCT.price}</span> Only today
            </p>
          </div>
        </div>
      </section>

      {/* Value Proposition Grid */}
      <section id="features" className="py-20 bg-gray-900/50 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Creators Love KRIYAI</h2>
            <p className="text-gray-400">We've spent 100+ hours engineering the perfect prompts so you don't have to.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={Zap}
              title="Instant Color Grading"
              desc="Paste our prompt into Gemini/GPT, describe your photo, and get exact Lightroom settings (Exposure, Contrast, HSL) for a cinematic look."
            />
            <FeatureCard 
              icon={ShoppingBag}
              title="Viral Caption Writer"
              desc="Generate witty, engaging, or professional captions that match your brand voice. Includes hashtag research prompts."
            />
            <FeatureCard 
              icon={Instagram}
              title="Reel Script Generator"
              desc="Never run out of content ideas. Get second-by-second scripts for Reels that hook viewers in the first 3 seconds."
            />
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section id="reviews" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Trusted by 1,200+ Indian Creators</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TestimonialCard 
              name="Priya Sharma" 
              handle="@priyatravels" 
              text="The color grading prompts are a game changer. My travel photos look like they were edited by a professional now." 
            />
            <TestimonialCard 
              name="Rahul Verma" 
              handle="@techwithrahul" 
              text="I used to struggle with captions. Now I generate a week's worth of content in 10 minutes. Best ₹49 spent." 
            />
            <TestimonialCard 
              name="Ananya Singh" 
              handle="@ananyastyle" 
              text="The KRIYAI scripts are actually funny and relatable. Engagement on my last 3 videos went up by 200%." 
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-pink-900/20 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-2xl">
          
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Instagram size={200} />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Blow Up Your Instagram?</h2>
          <p className="text-gray-400 mb-8 text-lg">Get immediate access to the Master Collection. One-time payment, lifetime access.</p>
          
          <div className="bg-black/30 rounded-xl p-6 mb-8 max-w-md mx-auto backdrop-blur-sm border border-white/5">
            <div className="flex justify-between items-end mb-2">
              <span className="text-gray-400">Standard Price</span>
              <span className="text-gray-400 line-through">₹{PRODUCT.originalPrice}</span>
            </div>
            <div className="flex justify-between items-end border-t border-white/10 pt-2">
              <span className="text-white font-bold text-lg">Your Price</span>
              <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">₹{PRODUCT.price}</span>
            </div>
          </div>

          <Button onClick={() => setView('checkout')} className="w-full md:w-auto text-lg px-12 shadow-cyan-500/20">
            Get Instant Access Now
          </Button>
          <p className="mt-4 text-sm text-gray-500">Instant Digital Download via Email</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-white/10 text-center text-gray-500 text-sm">
        <p>&copy; 2024 KRIYAI. Made for Creators.</p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Contact Support</a>
        </div>
      </footer>

      {/* Overlay for Checkout */}
      <CheckoutModal />
    </div>
  );
}