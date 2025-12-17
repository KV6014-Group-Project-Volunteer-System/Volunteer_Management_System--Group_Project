import { useNavigate } from "react-router-dom";
import { useNavigation } from "../contexts/NavigationContext";
import { useEffect } from "react";

export default function CreatePost() {
  const navigate = useNavigate();

    const { setNav } = useNavigation();
  
    useEffect(() => {
      setNav({
        showTop: true,
        showBottom: true,
        title: "Create Post", // Use Null to display org name / logo
        leftButton: "back",
        rightButton: null,
      });
    }, [setNav]);

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* Header */}
      <div className="flex items-center p-4">
        {/* Back arrow */}
        <div className="text-2xl cursor-pointer p-1 mr-4 hover:text-green-400 transition" onClick={() => navigate(-1)}>
          ←
        </div>

        {/* Title centered */}
        <div className="flex-1 text-center">
          <h1 className="text-lg font-semibold">Create Post</h1>
        </div>

        {/* Spacer */}
        <div className="w-8"></div>
      </div>

      {/* PAGE CONTENT */}
      <div className="p-4 flex flex-col gap-5">

        {/* IMAGE SECTION */}
        <div className="flex flex-col items-center gap-3 w-full">

          {/* Image placeholder */}
          <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
            Image placeholder
          </div>

          {/* Add Image button */}
        <button className="text-gray-500 font-medium underline cursor-pointer hover:text-green-500 transition">
            Add image
        </button>
        </div>

        {/* DESCRIPTION SECTION */}
        <div>
          <p className="text-gray-600 mb-1 font-medium">Description</p>
          <textarea className="w-full h-32 border rounded-lg p-3 text-gray-700 resize-none" placeholder="Write a description..."/>        
        </div>

        {/* Post button */}
        <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-full font-medium transition">
          Post
        </button>
      </div>
    </div>
  );
}
