import { useEffect } from "react";

export default function About() {
  useEffect(() => {
    console.log("About page loaded!");

    return () => console.log("About page left!");
  }, []);

  return (
    <div>
      <h1>About Page</h1>
      <p>This page demonstrates useEffect.</p>
    </div>
  );
}