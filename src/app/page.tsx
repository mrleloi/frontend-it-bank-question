// src/app/page.tsx
import React from "react";
import Link from "next/link";
import { Header } from "../presentation/components/common/Layout/Header";
import { Button } from "../presentation/components/common/Button/Button";
import { Card } from "../presentation/components/common/Card/Card";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Master Programming with
            <span className="text-blue-600"> Spaced Repetition</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Learn efficiently with our adaptive learning platform that uses
            proven spaced repetition techniques to help you retain programming
            knowledge long-term.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="min-w-[150px]">
                Get Started
              </Button>
            </Link>
            <Link href="/explore">
              <Button variant="outline" size="lg" className="min-w-[150px]">
                Explore Content
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Our Platform?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card variant="outlined" padding="lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🧠</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Spaced Repetition
                </h3>
                <p className="text-gray-600">
                  Our SM-2 algorithm optimally schedules reviews to maximize
                  retention and minimize study time.
                </p>
              </div>
            </Card>

            <Card variant="outlined" padding="lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Progress Tracking
                </h3>
                <p className="text-gray-600">
                  Detailed analytics and progress visualization help you
                  understand your learning journey.
                </p>
              </div>
            </Card>

            <Card variant="outlined" padding="lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Adaptive Learning
                </h3>
                <p className="text-gray-600">
                  Questions adapt to your skill level, ensuring optimal
                  challenge and engagement.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
