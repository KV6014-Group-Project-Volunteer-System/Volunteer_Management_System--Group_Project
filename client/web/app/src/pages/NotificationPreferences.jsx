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

    return (
        <div className="p-4 space-y-4">
            <h1 className="text-xl font-bold">Notifications</h1>
            <p className="text-gray-600">
                You currently have no notifications.
            </p>
        </div>
    );
}
