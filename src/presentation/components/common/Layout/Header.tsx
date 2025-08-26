// src/presentation/components/common/Layout/Header.tsx
import React from "react";
import Link from "next/link";
import { useAuth } from "../../../hooks/api/useAuth";
import { Button } from "../Button/Button";
import { useAppSelector } from "../../../../infrastructure/store/hooks";

export const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme } = useAppSelector((state) => state.ui);

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-sm">LP</span>
          </div>
          <span className="text-xl font-semibold text-gray-900">
            Learning Platform
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/explore"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            Explore
          </Link>
          {isAuthenticated && (
            <>
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="/learn"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Learn
              </Link>
              <Link
                href="/review"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Review
              </Link>
              <Link
                href="/progress"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Progress
              </Link>
            </>
          )}
        </nav>

        {/* User Actions */}
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.username}!
              </span>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
