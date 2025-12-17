import { Link } from "react-router-dom";
import { useNavigation } from "../contexts/NavigationContext";
import { useEffect } from "react";

export default function Messages() {
  const { setNav } = useNavigation();

  useEffect(() => {
    setNav({
      showTop: true,
      showBottom: true,
      title: "Messages", // Use Null to display org name / logo
      leftButton: "back",
      rightButton: null,
    });
  }, [setNav]);

  return (
    <div className="min-h-screen bg-white p-4">

      {/* Title */}
      <h1 className="text-xl font-bold mb-4">Messages</h1>

      {/* Row 1 */}
    <Link to="/Chat" className="flex items-center mb-4 hover:bg-green-100 p-2 rounded-lg cursor-pointer">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
        <div>
          <p className="font-semibold">Name</p>
          <p className="text-gray-500 text-sm">Text</p>
        </div>
      </div>
    </Link>

      {/* Row 2 */}
    <Link to="/Chat" className="flex items-center mb-4 hover:bg-green-100 p-2 rounded-lg cursor-pointer">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
        <div>
          <p className="font-semibold">Name</p>
          <p className="text-gray-500 text-sm">Text</p>
        </div>
      </div>
    </Link>

      {/* Row 3 */}
    <Link to="/Chat" className="flex items-center mb-4 hover:bg-green-100 p-2 rounded-lg cursor-pointer">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
        <div>
          <p className="font-semibold">Name</p>
          <p className="text-gray-500 text-sm">Text</p>
        </div>
      </div>
    </Link>

      {/* Row 4 */}
    <Link to="/Chat" className="flex items-center mb-4 hover:bg-green-100 p-2 rounded-lg cursor-pointer">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
        <div>
          <p className="font-semibold">Name</p>
          <p className="text-gray-500 text-sm">Text</p>
        </div>
      </div>
    </Link>

      {/* Row 5 */}
    <Link to="/Chat" className="flex items-center mb-4 hover:bg-green-100 p-2 rounded-lg cursor-pointer">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
        <div>
          <p className="font-semibold">Name</p>
          <p className="text-gray-500 text-sm">Text</p>
        </div>
      </div>
    </Link>

      {/* Row 6 */}
    <Link to="/Chat" className="flex items-center mb-4 hover:bg-green-100 p-2 rounded-lg cursor-pointer">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
        <div>
          <p className="font-semibold">Name</p>
          <p className="text-gray-500 text-sm">Text</p>
        </div>
      </div>
    </Link>

      {/* Row 7 */}
    <Link to="/Chat" className="flex items-center mb-4 hover:bg-green-100 p-2 rounded-lg cursor-pointer">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
        <div>
          <p className="font-semibold">Name</p>
          <p className="text-gray-500 text-sm">Text</p>
        </div>
      </div>
    </Link>

    </div>
  );
}
