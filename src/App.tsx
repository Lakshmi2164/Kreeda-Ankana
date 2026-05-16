/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-brand-dark overflow-hidden">
      {isLoggedIn ? (
        <Dashboard />
      ) : (
        <Auth onAuthSuccess={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}
