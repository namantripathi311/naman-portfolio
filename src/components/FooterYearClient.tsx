"use client";
import { useEffect, useState } from "react";

type FooterYearClientProps = {
  year: number;
};

export default function FooterYearClient({ year }: FooterYearClientProps) {
  // Client-side revalidation (optional)
  const [currentYear, setCurrentYear] = useState(year);
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);
  return <span>© {currentYear}</span>;
}