import { useNavigate } from "react-router-dom";

export default function Feed() {
  const navigate = useNavigate();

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
              <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
              <div>
                <p className="text-sm">
                  <span className="font-semibold">Helena</span>{" "}
                  <span className="text-gray-500">in Group name</span>
                </p>
                <p className="text-xs text-gray-400">3 min ago</p>
              </div>
            </div>
            <span className="text-xl text-gray-500">⋯</span>
          </div>

          {/* Post image */}
          <div className="mt-3 mx-4 rounded-lg overflow-hidden">
            <div className="w-full h-64 bg-gray-200"></div>
          </div>

          {/* Description */}
          <div className="mt-3 px-4">
            <p className="text-sm text-gray-800">Post description</p>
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
              <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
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
