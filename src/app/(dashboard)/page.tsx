// src/app/(dashboard)/page.tsx
"use client";
import React from "react";
import { useAuth } from "../../presentation/hooks/api/useAuth";
import { Card } from "../../presentation/components/common/Card/Card";
import { Button } from "../../presentation/components/common/Button/Button";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.username}!
        </h1>
        <p className="text-gray-600 mt-2">
          Ready to continue your learning journey?
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card variant="outlined" padding="lg">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="text-lg font-semibold mb-3">Start Learning</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Begin a new learning session
            </p>
            <Link href="/learn">
              <Button variant="primary" size="sm" fullWidth>
                Start Session
              </Button>
            </Link>
          </div>
        </Card>

        <Card variant="outlined" padding="lg">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔄</span>
            </div>
            <h3 className="text-lg font-semibold mb-3">Review Cards</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Practice with spaced repetition
            </p>
            <Link href="/review">
              <Button variant="secondary" size="sm" fullWidth>
                Review Now
              </Button>
            </Link>
          </div>
        </Card>

        <Card variant="outlined" padding="lg">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold mb-3">View Progress</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Track your learning analytics
            </p>
            <Link href="/progress">
              <Button variant="outline" size="sm" fullWidth>
                View Stats
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card variant="outlined">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="text-center py-8 text-gray-500">
          <p>No recent activity to show.</p>
          <p className="text-sm mt-2">
            Start learning to see your progress here!
          </p>
        </div>
      </Card>
    </div>
  );
}
