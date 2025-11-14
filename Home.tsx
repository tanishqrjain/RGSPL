import { useRef, useMemo } from 'react';
import { Link } from "react-router-dom";
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  ArrowRight, 
  Recycle, 
  Leaf, 
  Zap, 
  Shield,
  Mail,
  MapPin,
  Phone // Imported in original Footer, kept for consistency
} from "lucide-react";

// --- 1. Particles Background Component (from ParticlesBackground.tsx) ---

function AnimatedParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particleCount = 2000;
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, [particleCount]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.075;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="hsl(180, 75%, 50%)"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

const ParticlesBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 75 }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.5} />
        <AnimatedParticles />
      </Canvas>
    </div>
  );
};

// --- 2. Navigation Component (from Navigation2.tsx) ---

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
            <img src="@/Images/Logo.png" alt="Girl in a jacket" width="20%" height="8%"></img>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Rephresh
            </span>
        </div>
      </div>
    </nav>
  );
};

// --- 3. Footer Component (from Footer2.tsx) ---

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                <img src="@/Images/Logo.png" alt="Girl in a jacket" width="20%" height="8%"></img>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Rephresh
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              Building a sustainable future through innovative e-waste solutions.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact Info</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>info@rephresh.co</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Coming Soon</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Rephresh Green Solutions Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// --- 4. Home Component (from Home2.tsx) ---

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        <ParticlesBackground />
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 animate-fade-in">
            <span className="text-primary font-medium text-sm">Coming Soon</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent leading-tight animate-fade-in delay-100">
            Redefining Waste.
            <br />
            Restoring Value.
          </h1>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Our Mission</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We reclaim, regenerate, and reimagine technology's lifecycle, turning sunset into sunrise for critical materials.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 hover:shadow-2xl transition-all duration-300 border-border/50 hover:-translate-y-2 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:animate-float">
                <Recycle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Advanced Recycling</h3>
              <p className="text-muted-foreground">
                State-of-the-art technology to recover valuable materials from e-waste.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-2xl transition-all duration-300 border-border/50 hover:-translate-y-2 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center mb-4 group-hover:animate-float">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Eco-Friendly</h3>
              <p className="text-muted-foreground">
                Zero-waste processes that minimize environmental impact at every step.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-2xl transition-all duration-300 border-border/50 hover:-translate-y-2 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center mb-4 group-hover:animate-float">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Efficient Process</h3>
              <p className="text-muted-foreground">
                Streamlined operations ensuring quick turnaround and maximum recovery rates.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-2xl transition-all duration-300 border-border/50 hover:-translate-y-2 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:animate-float">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Certified Safe</h3>
              <p className="text-muted-foreground">
                Meeting all environmental and safety standards with full compliance.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <Card className="p-12 text-center bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to Make a Difference?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join us in creating a sustainable future. Contact us today to learn more about our services.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                Contact Us Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;