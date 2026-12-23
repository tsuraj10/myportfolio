/* The project uses simple JavaScript props instead of runtime prop validation. */
/* eslint-disable react/prop-types */

import Navbar from "./Navbar";

const PageLayout = ({ children, className = "" }) => (
  <div className={`flex flex-col min-h-screen ${className}`}>
    <Navbar />
    <div className="flex-grow">{children}</div>
  </div>
);

export default PageLayout;
