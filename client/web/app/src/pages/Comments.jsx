import { useNavigate } from "react-router-dom";

export default function Comments() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* Header */}
      <div className="flex items-center p-4">

        <div className="text-2xl cursor-pointer p-1 mr-4 hover:text-green-500 transition" onClick={() => navigate(-1)}>
        ←
        </div>


        {/* title */}
        <div className="flex-1 text-center">
          <h1 className="text-lg font-semibold">Comments</h1>
        </div>

        {/* Spacer */}
        <div className="w-8"></div>
      </div>

      {/* Comment list */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">

        {/* Comment 1 */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-300"></div>
          <div>
            <p className="font-semibold text-sm">starryskies23</p>
            <p className="text-sm text-gray-700">
              Happy birthday!!! 🎉🎉
            </p>
            <p className="text-xs text-gray-400 mt-1">1d</p>
          </div>
        </div>

        {/* Comment 2 */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-300"></div>
          <div>
            <p className="font-semibold text-sm">nebula nomad</p>
            <p className="text-sm text-gray-700">
              This looks amazing!
            </p>
            <p className="text-xs text-gray-400 mt-1">1d</p>
          </div>
        </div>

        {/* Comment 3 */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-300"></div>
          <div>
            <p className="font-semibold text-sm">lunavoyager</p>
            <p className="text-sm text-gray-700">
              Can’t wait to see more like this ✨
            </p>
            <p className="text-xs text-gray-400 mt-1">2d</p>
          </div>
        </div>

      </div>

      {/* Comment input bar */}
      <div className="p-4 bg-white">
        <div className="w-full flex items-center bg-white border rounded-full px-4 py-2 shadow-sm">
          <input type="text" placeholder="Add a comment..." className="flex-1 outline-none text-gray-600"/>
          <button className="text-green-500 font-semibold ml-3">
            Post
          </button>
        </div>
      </div>

    </div>
  );
}