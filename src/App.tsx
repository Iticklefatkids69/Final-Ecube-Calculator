/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';
import DesignPreferences from './pages/DesignPreferences';
import PackageSelection from './pages/PackageSelection';
import ContactDetails from './pages/ContactDetails';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="project-details" element={<ProjectDetails />} />
          <Route path="design-preferences" element={<DesignPreferences />} />
          <Route path="package-selection" element={<PackageSelection />} />
          <Route path="contact-details" element={<ContactDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
