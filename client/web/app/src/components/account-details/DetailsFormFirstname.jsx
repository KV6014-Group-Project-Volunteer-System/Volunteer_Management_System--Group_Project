import RenderError from "../../errors/RenderError"

export default function DetailsFormFirstname({ firstname, set_firstname }) {
    return (
        <div className="sm:col-span-3">
            <label htmlFor="firstname" className="block text-sm/6 font-medium text-gray-900">
                First name
            </label>
            <div className="mt-2">
                <input
                    id="firstname"
                    name="firstname"
                    type="text"
                    autoComplete="given-name"
                    value={firstname}
                    onChange={e => set_firstname(e.target.value)}
                    required
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
                {RenderError(error, "firstname")}
            </div>
        </div>)
}