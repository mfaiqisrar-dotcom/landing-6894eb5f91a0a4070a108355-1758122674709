import React from 'react';

function LandingPage() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Influencer Marketplace for Startups - Your Gateway to Effective User Acquisition Through Influencer Marketing</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-white">
    <!-- Navigation -->
    <nav class="bg-white shadow-md border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <h1 class="text-xl font-bold text-orange-600">Influencer Marketplace for Startups</h1>
                    </div>
                </div>
                <div class="flex items-center space-x-6">
                    <a href="#products" class="text-gray-600 hover:text-gray-900">Products</a>
                    <a href="#features" class="text-gray-600 hover:text-gray-900">Features</a>
                    <a href="#reviews" class="text-gray-600 hover:text-gray-900">Reviews</a>
                    <button class="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600">
                        Join Our Marketplace Today and Revolutionize Your User Acquisition Strategy
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-orange-400 to-pink-500 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 class="text-4xl md:text-5xl font-bold mb-6">
                        Unleash the Power of Influencer Marketing with our Curated Marketplace
                    </h1>
                    <p class="text-xl mb-8 text-orange-100">
                        Discover, Vet, Collaborate, and Track Performance of Relevant Influencers to Boost Your Startups Growth
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4">
                        <button class="bg-white text-orange-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100">
                            Join Our Marketplace Today and Revolutionize Your User Acquisition Strategy
                        </button>
                        <button class="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-orange-500">
                            View Demo
                        </button>
                    </div>
                </div>
                <div class="bg-white/20 h-80 rounded-2xl flex items-center justify-center">
                    <i class="fas fa-shopping-cart text-6xl text-white/60"></i>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Product?</h2>
                <p class="text-lg text-gray-600">Features that make us stand out</p>
            </div>
            <div class="grid md:grid-cols-3 gap-8">
                
                <div class="text-center p-6 bg-gradient-to-b from-orange-50 to-pink-50 rounded-xl">
                    <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-star text-orange-500 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold mb-3 text-gray-900">Influencer Discovery and Vetting Tools</h3>
                    <p class="text-gray-600">Shortlist the right influencers for your startup with our robust discovery and vetting tools, saving you time and ensuring quality collaborations.</p>
                </div>
                
                <div class="text-center p-6 bg-gradient-to-b from-orange-50 to-pink-50 rounded-xl">
                    <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-star text-orange-500 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold mb-3 text-gray-900">Campaign Management and Collaboration Features</h3>
                    <p class="text-gray-600">Coordinate and manage your influencer marketing campaigns with ease using our user-friendly collaboration features.</p>
                </div>
                
                <div class="text-center p-6 bg-gradient-to-b from-orange-50 to-pink-50 rounded-xl">
                    <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-star text-orange-500 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold mb-3 text-gray-900">Performance Tracking and Attribution Analytics</h3>
                    <p class="text-gray-600">Stay on top of your campaign’s performance and measure your ROI effectively with our advanced tracking and attribution analytics.</p>
                </div>
                
            </div>
        </div>
    </section>

    <!-- Problem/Solution -->
    <section class="bg-gray-50 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-gray-900 mb-4">Transform Your Experience</h2>
            </div>
            <div class="grid md:grid-cols-2 gap-12">
                <div class="bg-white p-8 rounded-xl shadow-md">
                    <h3 class="text-2xl font-bold text-red-600 mb-6">Before</h3>
                    <div class="space-y-4">
                        
                        <div class="flex items-start">
                            <i class="fas fa-times text-red-500 mt-1 mr-3"></i>
                            <p class="text-gray-700">Eliminate the need to hire an expensive influencer marketing team with our all-in-one, affordable platform.</p>
                        </div>
                        
                    </div>
                </div>
                <div class="bg-white p-8 rounded-xl shadow-md">
                    <h3 class="text-2xl font-bold text-green-600 mb-6">After</h3>
                    <div class="space-y-4">
                        
                        <div class="flex items-start">
                            <i class="fas fa-check text-green-500 mt-1 mr-3"></i>
                            <p class="text-gray-700">Experience exponential growth like the fintech app founder who saw a 25% increase in new user signups within the first month of using our platform.</p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonial -->
    <section class="py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div class="bg-gradient-to-r from-orange-500 to-pink-500 p-8 rounded-2xl text-white">
                <div class="flex justify-center mb-6">
                    <div class="flex space-x-1">
                        <i class="fas fa-star text-yellow-300"></i>
                        <i class="fas fa-star text-yellow-300"></i>
                        <i class="fas fa-star text-yellow-300"></i>
                        <i class="fas fa-star text-yellow-300"></i>
                        <i class="fas fa-star text-yellow-300"></i>
                    </div>
                </div>
                <blockquote class="text-xl mb-6">
                    "As a founder myself, I understand the challenges in acquiring new users especially when you're on a tight budget. I created this platform to empower startups like yours to leverage the power of influencer marketing without the need for huge capital. Let's grow together!"
                </blockquote>
                <p class="text-orange-100">- Product Creator</p>
            </div>
        </div>
    </section>

    <!-- Final CTA -->
    <section class="bg-gray-900 text-white py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-3xl font-bold mb-4">Don't Wait - Get Started Today!</h2>
            <p class="text-xl mb-8 text-gray-300">Join thousands of happy customers</p>
            <div class="flex justify-center">
                <button class="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-pink-600 transform hover:scale-105 transition duration-300">
                    Join Our Marketplace Today and Revolutionize Your User Acquisition Strategy
                </button>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2024 Influencer Marketplace for Startups. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>` }} />
  );
}

export default LandingPage;