

"use client";
import React, { useState } from "react";
import { useAddress } from "@chopinframework/react";

const darkTheme = {
  main: "min-h-screen flex flex-col items-center justify-start p-8 bg-gradient-to-br from-[#232526] via-[#373b44] to-[#4286f4]",
  card: "w-full max-w-2xl bg-[#23272f]/95 rounded-3xl shadow-2xl p-8 mt-4 border border-blue-900/30",
  title: "text-4xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 drop-shadow-xl tracking-tight"
};
const lightTheme = {
  main: "min-h-screen flex flex-col items-center justify-start p-8 bg-gradient-to-br from-[#e0eafc] via-[#cfdef3] to-[#a1c4fd]",
  card: "w-full max-w-2xl bg-white/90 rounded-3xl shadow-2xl p-8 mt-4 border border-blue-200/40 backdrop-blur-sm",
  title: "text-4xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-cyan-500 to-purple-600 drop-shadow-xl tracking-tight"
};

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}


export default function CalendarApp() {
  const { address, isLoginError, isLoading, login, logout } = useAddress();
  const [darkMode, setDarkMode] = useState(false);
  const theme = darkMode ? darkTheme : lightTheme;
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [events, setEvents] = useState<Record<string, string[]>>({});
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [newEvent, setNewEvent] = useState("");

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  function handleAddEvent() {
    if (!selectedDate || !newEvent.trim()) return;
    setEvents((prev: Record<string, string[]>) => ({
      ...prev,
      [selectedDate]: [...(prev[selectedDate] || []), newEvent.trim()]
    }));
    setNewEvent("");
  }

  function handlePrevMonth() {
    if (currentMonth === 0) {

