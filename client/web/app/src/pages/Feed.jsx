import { useNavigate } from "react-router-dom";
import { useNavigation } from "../contexts/NavigationContext";
import { useEffect } from "react";
import feedImage from "../assets/image.png";

export default function Feed() {
  const navigate = useNavigate();

  const { setNav } = useNavigation();

  useEffect(() => {
    setNav({
      showTop: true,
      showBottom: true,
      title: "Feed", // Use Null to display org name / logo
      leftButton: "back",
      rightButton: null,
    });
  }, [setNav]);

  return (
    <div className="min-h-screen bg-white flex flex-col">

      <div className="py-3 px-6 flex items-center">

        {/* + button */}
        <button className="text-2xl cursor-pointer p-1 mr-4 hover:text-green-400 transition" onClick={() => navigate("/createpost")}>
          +
        </button>

        {/* Following */}
        <div className="flex-1 flex flex-col items-center">
          <p className="text-gray-500 font-medium">Following</p>
          <div className="w-10 h-[2px] bg-gray-400 mt-1"></div>
        </div>

        {/* Spacer */}
        <div className="w-[40px]"></div>
      </div>

      {/* FEED SCROLL AREA */}
      <div className="flex-1 overflow-y-auto">

        {/* POST 1 */}
        <div className="pb-6">
          
          {/* Post header */}
          <div className="flex items-center justify-between px-4 pt-4">
            <div className="flex items-center">
              <img
                alt=""
                src={"https://api.dicebear.com/9.x/dylan/svg?radius=0&seed=" + "Shona Dunn"}
                className="w-10 h-10 mr-3 rounded-full outline-1 -outline-offset-1 outline-black/5"
            />
              <div>
                <p className="text-sm">
                  <span className="font-semibold">Shona Dunn</span>{" "}
                  <span className="text-gray-500">in All Company</span>
                </p>
                <p className="text-xs text-gray-400">3 min ago</p>
              </div>
            </div>
            <span className="text-xl text-gray-500">⋯</span>
          </div>

          {/* Post image */}
          <div className="mt-3 mx-4 rounded-lg overflow-hidden">
            <img src={feedImage} alt="Post" className="w-full object-cover"/>
          </div>

          {/* Description */}
          <div className="mt-3 px-4">
            <h2 className="font-semibold mb-2">2025 reflections and our vision for 2026</h2>
            <p className="text-sm text-gray-800">Dear all,

With the end of 2025 fast approaching, I want to take a moment to thank every one of you for your dedication and resilience over the last 12 months.

Change is never easy, and this year has continued to hold more than its fair share of challenges and uncertainty. However, through it all, your commitment and care for ...</p>
          </div>

          {/* Likes + Comments */}
          <div className="mt-3 px-4 flex items-center gap-6 text-sm text-gray-800">

            {/* Like */}
            <div className="flex items-center gap-1 cursor-pointer hover:text-green-500 transition">
                <span className>♡</span>
                <span className>21 likes</span>
            </div>

            {/* Comments */}
            <div className="flex items-center gap-1 cursor-pointer hover:text-green-500 transition" onClick={() => navigate("/comments")}>
              <span>💬</span>
              <span>4 comments</span>
            </div>

          </div>
        </div>

        {/* POST 2 */}
        <div className="pb-6 pt-4">

          {/* Post header */}
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center">
              <img
                alt=""
                src={"https://api.dicebear.com/9.x/dylan/svg?radius=0&seed=" + "Daniel"}
                className="w-10 h-10 mr-3 rounded-full outline-1 -outline-offset-1 outline-black/5"
            />
              <div>
                <p className="text-sm">
                  <span className="font-semibold">Daniel</span>{" "}
                  <span className="text-gray-500">in Group Name</span>
                </p>
                <p className="text-xs text-gray-400">2 hrs ago</p>
              </div>
            </div>
            <span className="text-xl text-gray-500">⋯</span>
          </div>

          {/* Body text */}
          <div className="mt-3 px-4">
            <p className="text-sm text-gray-800 leading-snug">
              Body text for a post. Since it’s a social app, sometimes it’s a
              hot take, and sometimes it’s a question.
            </p>
          </div>

          {/* Likes + Comments */}
          <div className="mt-3 px-4 flex items-center gap-6 text-sm text-gray-800">

            {/* Like */}
            <div className="flex items-center gap-1 cursor-pointer hover:text-green-500 transition">
                <span className>♡</span>
                <span className>21 likes</span>
            </div>

            {/* Comments*/}
            <div className="flex items-center gap-1 cursor-pointer hover:text-green-500 transition" onClick={() => navigate("/comments")}>
              <span>💬</span>
              <span>4 comments</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
