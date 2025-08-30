"use client";

import React, { useState, useEffect } from "react";

const stripCount = (s) => s.replace(/\s*\(\d+\)\s*$/, ""); // "Math (3110)" -> "Math"

export default function FilterPopup({ isOpen, onClose, defaults = {}, onApply }) {
  const [subjects, setSubjects] = useState([
    { id: 1, name: "Language art (1984)", checked: false },
    { id: 2, name: "Math (3110)", checked: false },
    { id: 3, name: "Science (944)", checked: false },
  ]);

  const [grades, setGrades] = useState([
    { id: 1, name: "Eighth grade (784)", checked: false },
    { id: 2, name: "Fifth grade (788)", checked: false },
    { id: 3, name: "First grade (556)", checked: false },
    { id: 4, name: "Fourth grade (807)", checked: false },
    { id: 5, name: "Kindergarten (537)", checked: false },
    { id: 6, name: "Pre-K (244)", checked: false },
    { id: 7, name: "Second grade (580)", checked: false },
    { id: 8, name: "Seventh grade (1023)", checked: false },
    { id: 9, name: "Sixth grade (857)", checked: false },
    { id: 10, name: "Third grade (825)", checked: false },
  ]);

  const [topics, setTopics] = useState([]);
  const [subTopics, setSubTopics] = useState([]);

  const [selectedTopic, setSelectedTopic] = useState("");
  const [selectedSubTopic, setSelectedSubTopic] = useState("");

  const [showTopics, setShowTopics] = useState(false);
  const [showSubTopics, setShowSubTopics] = useState(false);

  // Preselect from defaults (URL state)
  useEffect(() => {
    const defSubjects = new Set((defaults.subjects || []).map(String));
    setSubjects(prev => prev.map(it => ({
      ...it,
      checked: defSubjects.has(stripCount(it.name))
    })));

    const defGrades = new Set((defaults.grades || []).map(String));
    setGrades(prev => prev.map(it => ({
      ...it,
      checked: defGrades.has(stripCount(it.name))
    })));

    setSelectedTopic(defaults.topic || "");
    setSelectedSubTopic(defaults.subtopic || "");
  }, [defaults]);

  // BODY SCROLL LOCK (unchanged)
  useEffect(() => {
    const body = document.body;
    const lock = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      body.setAttribute("data-scroll-lock-y", String(scrollY));
      body.style.position = "fixed";
      body.style.top = `-${scrollY}px`;
      body.style.left = "0";
      body.style.right = "0";
      body.style.width = "100%";
      body.style.overflow = "hidden";
      const hasScrollbar = window.innerWidth > document.documentElement.clientWidth;
      if (hasScrollbar) {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        body.style.paddingRight = `${scrollbarWidth}px`;
      }
    };
    const unlock = () => {
      const y = Number(body.getAttribute("data-scroll-lock-y") || "0");
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      body.style.overflow = "";
      body.style.paddingRight = "";
      body.removeAttribute("data-scroll-lock-y");
      window.scrollTo(0, y);
    };
    if (isOpen) { lock(); return () => unlock(); }
    else {
      const t = setTimeout(() => { if (document.body.style.position === "fixed") unlock(); }, 0);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // topics
  useEffect(() => {
    setTopics(["Algebra", "Geometry", "Trigonometry", "Calculus", "Statistics", "Probability"]);
  }, []);
  const fetchSubTopics = (topic) => {
    if (topic === "Algebra") setSubTopics(["Basic Algebra", "Advanced Algebra"]);
    else if (topic === "Geometry") setSubTopics(["Euclidean Geometry", "Coordinate Geometry"]);
    else setSubTopics(["General Subtopic 1", "General Subtopic 2"]);
  };

  const toggleSubject = (id, type) => {
    if (type === "subject") {
      setSubjects(prev => prev.map(it => it.id === id ? { ...it, checked: !it.checked } : it));
    } else {
      setGrades(prev => prev.map(it => it.id === id ? { ...it, checked: !it.checked } : it));
    }
  };

  if (!isOpen) return null;

  const handleApply = () => {
    const selectedSubjects = subjects.filter(s => s.checked).map(s => stripCount(s.name));
    const selectedGrades = grades.filter(g => g.checked).map(g => stripCount(g.name));
    onApply?.({
      subjects: selectedSubjects,
      grades: selectedGrades,
      topic: selectedTopic,
      subtopic: selectedSubTopic
    });
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" aria-modal="true" role="dialog">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 bg-white w-[570px] h-[520px] rounded-lg shadow-xl border border-gray-200 flex flex-col overscroll-contain" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center bg-purple-700 px-4 py-2 rounded-t-lg">
          <h2 className="text-white text-sm font-semibold">Select Filter</h2>
          <button onClick={onClose} className="text-white text-lg font-bold hover:text-gray-200" aria-label="Close filter popup">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-4 text-xs">
          {/* Subjects */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Subjects</h3>
            <div className="grid grid-cols-3 gap-2">
              {subjects.map(subject => (
                <label key={subject.id} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={subject.checked}
                    onChange={() => toggleSubject(subject.id, "subject")}
                    className="hidden"
                  />
                  <span className={`w-4 h-4 flex items-center justify-center rounded-sm border text-[10px] ${subject.checked ? "bg-green-500 border-green-500 text-white" : "bg-white border-gray-400 text-transparent"}`}>
                    <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1.49512 4.5144L4.99512 8.0144L11.9951 1.0144" stroke="white" strokeWidth="1.5"/>
                    </svg>
                  </span>
                  <span className="text-gray-700">{subject.name}</span>
                </label>
              ))}
            </div>
          </div>

          <hr />

          {/* Grades */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Grades</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {grades.map(grade => (
                <label key={grade.id} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={grade.checked}
                    onChange={() => toggleSubject(grade.id, "grade")}
                    className="hidden"
                  />
                  <span className={`w-4 h-4 flex items-center justify-center rounded-sm border text-[10px] ${grade.checked ? "bg-green-500 border-green-500 text-white" : "bg-white border-gray-400"}`}>
                    {grade.checked && "✔"}
                  </span>
                  <span className="text-gray-700">{grade.name}</span>
                </label>
              ))}
            </div>
          </div>

          <hr />

          {/* Topics & Sub-Topics */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Topics & Sub-Topics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <button
                  onClick={() => { setShowTopics(s => !s); if (!showTopics) setShowSubTopics(false); }}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white text-left flex justify-between items-center hover:bg-gray-50"
                >
                  <span>{selectedTopic || "Select Topic"}</span>
                  <svg className={`w-4 h-4 transition-transform ${showTopics ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {showTopics && (
                  <div className="absolute left-0 right-0 mt-1 border border-gray-300 rounded-md max-h-40 overflow-y-auto bg-white shadow-md z-20">
                    {topics.map((t, i) => (
                      <div key={i} onClick={() => { setSelectedTopic(t); setShowTopics(false); setShowSubTopics(false); fetchSubTopics(t); }} className="p-2 cursor-pointer hover:bg-purple-100">
                        {t}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  onClick={() => { setShowSubTopics(s => !s); if (!showSubTopics) setShowTopics(false); }}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white text-left flex justify-between items-center hover:bg-gray-50"
                >
                  <span>{selectedSubTopic || "Select Sub-Topic"}</span>
                  <svg className={`w-4 h-4 transition-transform ${showSubTopics ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {showSubTopics && (
                  <div className="absolute left-0 right-0 mt-1 border border-gray-300 rounded-md max-h-40 overflow-y-auto bg-white shadow-md z-20">
                    {subTopics.map((sub, i) => (
                      <div key={i} onClick={() => { setSelectedSubTopic(sub); setShowSubTopics(false); }} className="p-2 cursor-pointer hover:bg-purple-100">
                        {sub}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 flex justify-center bg-gray-50 rounded-b-lg">
          <button onClick={handleApply} className="px-5 py-2 rounded-full bg-gradient-to-r from-purple-700 to-purple-500 text-white text-sm font-medium hover:opacity-90">
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
