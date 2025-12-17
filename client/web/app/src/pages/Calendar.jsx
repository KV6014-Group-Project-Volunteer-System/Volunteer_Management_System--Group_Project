import { useNavigation } from "../contexts/NavigationContext";
import { useEffect } from "react";

export default function Calendar() {
  const { setNav } = useNavigation();

  useEffect(() => {
    setNav({
      showTop: true,
      showBottom: true,
      title: "Calendar", // Use Null to display org name / logo
      leftButton: "back",
      rightButton: null,
    });
  }, [setNav]);

  return (
    <div className="min-h-screen bg-white flex justify-center px-4 pt-8">

      {/* event list */}
      <div className="w-full max-w-md flex flex-col gap-3">

        {/* Event */}
        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-green-100 transition cursor-pointer">
          <div className="w-12 text-center">
            <p className="font-semibold">12</p>
            <p className="text-xs text-gray-500">DEC</p>
          </div>
          <div>
            <p className="font-medium">Community Clean-Up</p>
            <p className="text-sm text-gray-500">10:00 AM · City Park</p>
          </div>
        </div>

        {/* Event */}
        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-green-100 transition cursor-pointer">
          <div className="w-12 text-center">
            <p className="font-semibold">18</p>
            <p className="text-xs text-gray-500">DEC</p>
          </div>
          <div>
            <p className="font-medium">First Aid Training</p>
            <p className="text-sm text-gray-500">2:00 PM · Training Centre</p>
          </div>
        </div>

        {/* Event */}
        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-green-100 transition cursor-pointer">
          <div className="w-12 text-center">
            <p className="font-semibold">05</p>
            <p className="text-xs text-gray-500">JAN</p>
          </div>
          <div>
            <p className="font-medium">Volunteer Briefing</p>
            <p className="text-sm text-gray-500">6:30 PM · Online</p>
          </div>
        </div>

        {/* Event */}
        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-green-100 transition cursor-pointer">
          <div className="w-12 text-center">
            <p className="font-semibold">07</p>
            <p className="text-xs text-gray-500">JAN</p>
          </div>
          <div>
            <p className="font-medium">St John Social</p>
            <p className="text-sm text-gray-500">7:30 PM · Alfie's</p>
          </div>
        </div>

        {/* Event */}
        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-green-100 transition cursor-pointer">
          <div className="w-12 text-center">
            <p className="font-semibold">29</p>
            <p className="text-xs text-gray-500">JAN</p>
          </div>
          <div>
            <p className="font-medium">Tree Planting</p>
            <p className="text-sm text-gray-500">6:30 PM · Sherwood Forest</p>
          </div>
        </div>

        {/* Event */}
        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-green-100 transition cursor-pointer">
          <div className="w-12 text-center">
            <p className="font-semibold">7</p>
            <p className="text-xs text-gray-500">FEB</p>
          </div>
          <div>
            <p className="font-medium">River Cleanup</p>
            <p className="text-sm text-gray-500">12:00 PM · Leeds' Dock</p>
          </div>
        </div>

        {/* Event */}
        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-green-100 transition cursor-pointer">
          <div className="w-12 text-center">
            <p className="font-semibold">15</p>
            <p className="text-xs text-gray-500">FEB</p>
          </div>
          <div>
            <p className="font-medium">Volunteer Briefing</p>
            <p className="text-sm text-gray-500">6:30 PM · Online</p>
          </div>
        </div>

      </div>
    </div>
  );
}
