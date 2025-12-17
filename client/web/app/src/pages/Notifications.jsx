import { useEffect } from "react";
import { useNavigation } from "../contexts/NavigationContext";

export default function Notifications() {

    const { setNav } = useNavigation();

    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: "Notifications",
            leftButton: "back",
            rightButton: "messages",
        });
    }, [setNav]);

    return (
        <div className="p-4 space-y-4">
            <h1 className="text-xl font-bold">Notifications</h1>

{/* Example notifications to showcase UI */}
            <div className="space-y-3">

                <div className="p-3 rounded-lg bg-gray-100 hover:bg-green-100 cursor-pointer">
                    <p className="font-medium text-gray-800">New comment on your post</p>
                    <p className="text-sm text-gray-600">Alex replied: “Looks great!”</p>
                    <p className="text-xs text-gray-400 mt-1">2h ago</p>
                </div>

                <div className="p-3 rounded-lg bg-gray-100 hover:bg-green-100 cursor-pointer">
                    <p className="font-medium text-gray-800">Event Reminder</p>
                    <p className="text-sm text-gray-600">You have an event starting tomorrow.</p>
                    <p className="text-xs text-gray-400 mt-1">5h ago</p>
                </div>

                <div className="p-3 rounded-lg bg-gray-100 hover:bg-green-100 cursor-pointer">
                    <p className="font-medium text-gray-800">New follower</p>
                    <p className="text-sm text-gray-600">Sophie started following you.</p>
                    <p className="text-xs text-gray-400 mt-1">1d ago</p>
                </div>

            </div>

        </div>
    );
}
