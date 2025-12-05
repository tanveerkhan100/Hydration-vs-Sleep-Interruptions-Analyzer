import React, { useState } from "react";
import "./App.css";

export default function HydrationSleepAnalyzer() {
  const [inputs, setInputs] = useState({
    waterIntake: "",
    eveningIntake: "",
    caffeineAfter3: "no",
    nocturiaCount: "0",
    lastDrinkTime: "",
  });

  const [result, setResult] = useState(null);

  const inputBase =
    "w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm";

  const handleChange = (field, value) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const analyze = () => {
    const water = Number(inputs.waterIntake);
    const evening = Number(inputs.eveningIntake);
    const nocturia = Number(inputs.nocturiaCount);

    if (!water || water < 200) return alert("Enter total daily water (min 200 ml).");

    let score = 0;

    // Hydration level
    if (water < 1500) score += 2;
    else if (water > 3500) score += 1;

    // Evening intake
    if (evening > 500) score += 4;
    else if (evening > 250) score += 2;

    // Caffeine after 3 PM
    if (inputs.caffeineAfter3 === "yes") score += 3;

    // Late drinking
    if (inputs.lastDrinkTime) {
      const hour = Number(inputs.lastDrinkTime.split(":")[0]);
      if (hour >= 8) score += 3;
      else if (hour >= 6) score += 2;
    }

    // Nocturia
    if (nocturia === 1) score += 2;
    else if (nocturia >= 2) score += 5;

    const zone = classify(score);
    const summary = buildSummary(inputs);
    const tips = buildTips(inputs, zone);

    setResult({ score, zone, summary, tips });
  };

  const classify = (score) => {
    if (score <= 4)
      return {
        label: "Low Disruption Risk",
        level: "low",
        desc: "Your hydration pattern is unlikely to interfere with sleep.",
      };
    if (score <= 9)
      return {
        label: "Moderate Disruption Risk",
        level: "moderate",
        desc: "Some habits may be causing mild sleep interruptions.",
      };
    if (score <= 14)
      return {
        label: "High Disruption Risk",
        level: "high",
        desc: "Your hydration timing is likely affecting sleep quality.",
      };
    return {
        label: "Very High Disruption Risk",
        level: "veryHigh",
        desc: "You have multiple strong triggers for nighttime awakenings.",
    };
  };

  const buildSummary = (i) => {
    const parts = [];

    if (i.waterIntake < 1500) parts.push("Your overall hydration seems low.");
    if (i.waterIntake > 3500) parts.push("You drink a high volume of fluids daily.");

    if (i.eveningIntake > 500)
      parts.push("You drink a large amount of fluid in the evening.");

    if (i.caffeineAfter3 === "yes")
      parts.push("Caffeine after 3 PM may increase both wakefulness and urination.");

    if (Number(i.nocturiaCount) >= 2)
      parts.push("Multiple nightly bathroom trips indicate strong disruption.");

    if (i.lastDrinkTime)
      parts.push(`Your last drink was at ${i.lastDrinkTime}, which may be too close to bedtime.`);

    return parts.join(" ");
  };

  const buildTips = (i, zone) => {
    const tips = [];

    if (i.eveningIntake > 250)
      tips.push("Try limiting fluids 2–3 hours before bed.");

    if (i.lastDrinkTime) {
      const hour = Number(i.lastDrinkTime.split(":")[0]);
      if (hour >= 8)
        tips.push("Shift final hydration earlier (before 7:30 PM ideally).");
    }

    if (i.caffeineAfter3 === "yes")
      tips.push("Avoid caffeine after 3 PM to reduce nighttime awakenings.");

    if (Number(i.nocturiaCount) >= 2)
      tips.push("Check for extra salty meals or high evening fluid intake.");

    if (i.waterIntake < 1500)
      tips.push("Aim for at least 1.5–2 L of water earlier in the day.");

    if (zone.level === "low")
      tips.push("Your patterns look good—continue consistent daytime hydration.");

    tips.push("If nighttime urination persists, consider discussing with a doctor.");

    return tips;
  };

  const badgeClass = (level) => {
    return {
      low: "bg-emerald-100 text-emerald-700",
      moderate: "bg-yellow-100 text-yellow-700",
      high: "bg-orange-100 text-orange-700",
      veryHigh: "bg-red-100 text-red-700",
    }[level];
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold text-center mb-2">
          Hydration vs Sleep Interruptions Analyzer
        </h2>
        <p className="text-gray-500 text-xs text-center mb-5">
          Understand whether your hydration habits are disrupting your sleep.
        </p>

        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium block">
              Total Daily Water Intake (ml)
            </label>
            <input
              type="number"
              className={inputBase}
              placeholder="e.g. 2500"
              value={inputs.waterIntake}
              onChange={(e) => handleChange("waterIntake", e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium block">
              Evening Fluid Intake (after 6 PM, ml)
            </label>
            <input
              type="number"
              className={inputBase}
              placeholder="e.g. 400"
              value={inputs.eveningIntake}
              onChange={(e) => handleChange("eveningIntake", e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium block">Caffeine After 3 PM?</label>
            <select
              className={inputBase}
              value={inputs.caffeineAfter3}
              onChange={(e) => handleChange("caffeineAfter3", e.target.value)}
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium block">
              Nighttime Bathroom Trips (per night)
            </label>
            <select
              className={inputBase}
              value={inputs.nocturiaCount}
              onChange={(e) => handleChange("nocturiaCount", e.target.value)}
            >
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2+</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium block">Last Drink Time</label>
            <input
              type="time"
              className={inputBase}
              value={inputs.lastDrinkTime}
              onChange={(e) => handleChange("lastDrinkTime", e.target.value)}
            />
          </div>

          <button
            onClick={analyze}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm transition"
          >
            Analyze Sleep Disruption Risk
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="bg-gray-50 p-4 rounded-lg shadow-inner mt-6">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-medium">Your Analysis</h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-semibold ${badgeClass(
                  result.zone.level
                )}`}
              >
                {result.zone.label}
              </span>
            </div>

            <p className="text-sm text-gray-700 mb-3">
              {result.zone.desc}
            </p>

            <h4 className="text-sm font-semibold mb-1">Key Patterns:</h4>
            <p className="text-sm text-gray-700 mb-3">{result.summary}</p>

            <h4 className="text-sm font-semibold mb-1">Tips to Improve:</h4>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {result.tips.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>

            <p className="text-[11px] text-gray-400 mt-3">
              Frequent nighttime urination may relate to hydration timing,
              caffeine, salt intake, or health conditions. This tool is not
              diagnostic.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
