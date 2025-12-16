import { useEffect } from "react";
import { useNavigation } from "../contexts/NavigationContext";

export default function NotificationPreferences() {
  const { setNav } = useNavigation();

  useEffect(() => {
    setNav({
      showTop: true,
      showBottom: true,
      title: "Notification Preferences",
      leftButton: "back",
      rightButton: null,
    });
  }, [setNav]);

  const SectionTitle = ({ children }) => (
    <h2 className="text-sm font-semibold text-gray-700 mt-6">{children}</h2>
  );

  const Checkbox = ({ label }) => (
    <label className="flex items-center space-x-3 py-1">
      <input type="checkbox" className="notif-checkbox h-5 w-5 border-gray-400 rounded" />
      <span className="text-gray-800 text-sm">{label}</span>
    </label>
  );

  return (
    <div className="p-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Notifications</h1>
          <p className="text-gray-500 text-sm">Turn on/off all notifications</p>
        </div>

        {/* Toggle Switch */}
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            onChange={(e) => {
              const checked = e.target.checked;
              document
                .querySelectorAll('.notif-checkbox')
                .forEach((box) => (box.checked = checked));
            }}
          />
          <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-black transition"></div>
          <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full peer-checked:translate-x-[22px] transition"></div>
        </label>
      </div>

      <SectionTitle>Social Notifications</SectionTitle>
      <Checkbox label="Posts comments" />
      <Checkbox label="Post likes" />
      <Checkbox label="Post replies..." />

      <SectionTitle>Event Notifications</SectionTitle>
      <Checkbox label="New event from followed organisation" />
      <Checkbox label="Event changes" />
      <Checkbox label="Stand in/reserve..." />

      <SectionTitle>Marketing Notifications</SectionTitle>
      <Checkbox label="Email" />
      <Checkbox label="Text SMS" />
    </div>
  );
}
