import { useNavigate } from "react-router-dom";

export default function Chat() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* Header */}
      <div className="p-4 flex items-center">

        {/* Back arrow */}
    <div className="text-2xl cursor-pointer p-1 mr-4 hover:text-green-500 transition" onClick={() => navigate(-1)}>
    ←
    </div>

        {/* Username */}
        <div className="flex-1 flex flex-col items-center -ml-6">
          <p className="font-semibold text-gray-700">Name</p>
          <div className="w-8 h-[2px] bg-gray-400 mt-1"></div>
        </div>

      </div>

      {/* Message area */}
      <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">

        {/* Left bubble */}
        <div className="flex justify-start">
          <div className="bg-gray-200 text-black px-4 py-2 rounded-2xl rounded-bl-none max-w-[75%]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </div>
        </div>

        {/* Right bubble */}
        <div className="flex justify-end">
          <div className="bg-black text-white px-4 py-2 rounded-2xl rounded-br-none max-w-[75%]">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </div>
        </div>

        {/* Left bubble 2 */}
        <div className="flex justify-start">
          <div className="bg-gray-200 text-black px-4 py-2 rounded-2xl rounded-bl-none max-w-[75%]">
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </div>
        </div>

      </div>

{/* Bottom input area */}
<div className="p-4 bg-white">
  <div className="w-full flex items-center bg-white border rounded-full px-4 py-2 shadow-sm">

    {/* Placeholder text */}
    <input type="text" placeholder="Message..." className="flex-1 outline-none text-gray-600"/>

    {/* Icons */}
    <div className="flex items-center gap-3 text-gray-500 text-xl">
      <button className="hover:text-gray-700">🎤</button>
      <button className="hover:text-gray-700">😊</button>
      <button className="hover:text-gray-700">🖼️</button>
    </div>

  </div>
</div>


    </div>
  );
}
