import { useEffect } from "react";
import { useNavigation } from "../contexts/NavigationContext";

import { useState } from "react";

export default function Accessibility() {
  const { setNav } = useNavigation();

  useEffect(() => {
    setNav({
      showTop: true,
      showBottom: true,
      title: "Accessibility",
      leftButton: "back",
      rightButton: null,
    });
  }, [setNav]);

  const Section = ({ title, children }) => (
    <div className="mt-6">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <div className="mt-2 space-y-3 text-gray-700 text-sm">{children}</div>
    
    </div>
  );

  const Toggle = ({ label, description, checked, onChange }) => (
    <label className="block">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-gray-800">{label}</p>
          {description && (
            <p className="text-gray-500 text-xs">{description}</p>
          )}
        </div>
        <input type="checkbox" className="w-5 h-5" checked={checked} onChange={onChange} />
      </div>
    </label>
  );

  // Default settings
  const defaultSettings = {
    increaseText: false,
    highContrast: false,
    reduceTransparency: false,
    reduceMotion: false,
    buttonShape: false,
    haptics: false,
    audioDescriptions: false,
    voiceControl: false,
    screenReader: false,
  };

  const [settings, setSettings] = useState(defaultSettings);

  const updateSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetSettings = () => setSettings(defaultSettings);
  const saveSettings = () => console.log("Saved settings:", settings);

  return (
    <div className="p-4 pb-24">
      <p className="text-gray-600 text-sm">
        These settings help improve usability and accessibility of the app based on your needs.
      </p>

      <Section title="Text & Display">
        <Toggle 
          label="Increase Text Size"
          description="Enhances readability by enlarging the interface text."
          checked={settings.increaseText}
          onChange={() => updateSetting("increaseText")}
        />
        <Toggle 
          label="High Contrast Mode"
          description="Improves visibility by using stronger contrast between elements."
          checked={settings.highContrast}
          onChange={() => updateSetting("highContrast")}
        />
        <Toggle 
          label="Reduce Transparency"
          description="Removes blurry/translucent backgrounds for clearer visuals."
          checked={settings.reduceTransparency}
          onChange={() => updateSetting("reduceTransparency")}
        />
      </Section>

      <Section title="Motion & Interaction">
        <Toggle 
          label="Reduce Motion"
          description="Limits animations and transitions to reduce motion sensitivity."
          checked={settings.reduceMotion}
          onChange={() => updateSetting("reduceMotion")}
        />
        <Toggle 
          label="Button Shape"
          description="Adds outlines or shapes to tap targets to make them easier to identify."
          checked={settings.buttonShape}
          onChange={() => updateSetting("buttonShape")}
        />
      </Section>

      <Section title="Audio & Feedback">
        <Toggle 
          label="Haptic Feedback"
          description="Enable or disable vibration responses during interactions."
          checked={settings.haptics}
          onChange={() => updateSetting("haptics")}
        />
        <Toggle 
          label="Audio Descriptions"
          description="Provides spoken explanations for visual content where available."
          checked={settings.audioDescriptions}
          onChange={() => updateSetting("audioDescriptions")}
        />
      </Section>

      <Section title="Accessibility Assistance">
        <Toggle 
          label="Voice Control"
          description="Allows interaction with the app using voice commands."
          checked={settings.voiceControl}
          onChange={() => updateSetting("voiceControl")}
        />
        <Toggle
          label="Screen Reader Support"
          description="Ensures all UI elements are properly labeled for assistive technologies."
          checked={settings.screenReader}
          onChange={() => updateSetting("screenReader")}
        />
      </Section>

      <div className="mt-10 space-y-3 pb-10">
          <button onClick={saveSettings} className="w-full py-3 bg-black text-white rounded-xl text-sm font-semibold transition active:scale-95 hover:bg-gray-900">Save Changes</button>
          <button onClick={resetSettings} className="w-full py-3 border border-gray-400 text-gray-800 rounded-xl text-sm font-medium transition active:scale-95 hover:bg-gray-100">Reset to Default</button>
      </div>
    </div>
  );
}
