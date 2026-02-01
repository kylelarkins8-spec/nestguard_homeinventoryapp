import React from 'react';

const Hero = () => {
    return (
        <section className="bg-blue-600 text-white">
            <div className="container mx-auto p-6">
                <h1 className="text-3xl font-bold">Welcome to NestGuard</h1>
                <p className="mt-2">Your go-to solution for home inventory management.</p>
                <button className="mt-4 bg-white text-blue-600 px-4 py-2 rounded">Get Started</button>
            </div>
        </section>
    );
};

export default Hero;