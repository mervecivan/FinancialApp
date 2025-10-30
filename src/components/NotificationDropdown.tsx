import { useState } from 'react'
import { Bell, CircleAlert, CreditCard, Send, SquareCheckBig, BellRing, MessageSquareWarning, CheckCheck } from 'lucide-react'

const notifications = [
    {
        id: 1,
        icon: <CheckCheck size={18} />,
        darkBgcolor: "bg-green-500",
        bgColor: "bg-green-300",
        title: "Payment Received",
        description: "$250.00 from Jane Doe on 2025-05-30",
    },
    {
        id: 2,
        icon: <CreditCard size={18} />,
        darkBgcolor: "bg-blue-500",
        bgColor: "bg-blue-300",
        title: "Card Transaction Alert",
        description: "$55.75 at Starbucks - Your Card x4567"
    },
    {
        id: 3,
        icon: <Send size={18} />,
        darkBgcolor: "bg-purple-500",
        bgColor: "bg-purple-300",
        title: "Online Transfer Sent",
        description: "$1,200.00 to utility Company - Ref #12345"
    },
    {
        id: 4,
        icon: <SquareCheckBig size={18} />,
        darkBgcolor: "bg-yellow-500",
        bgColor: "bg-yellow-300",
        title: "Interest Credited",
        description: "$5.23 added to your Savings Account"
    },
    {
        id: 5,
        icon: <CircleAlert size={18} />,
        darkBgcolor: "bg-red-500",
        bgColor: "bg-red-300",
        title: "Security Alert",
        description: "Unusual login attempt detected from new device"
    },
    {
        id: 6,
        icon: <BellRing size={18} />,
        darkBgColor: "bg-teal-500",
        bgColor: "bg-teal-300",
        title: "Bill Payment Reminder",
        description: "Your Electricity Bill of $65.00 is due on 2025-06-15"
    },
    {
        id: 7,
        icon: <MessageSquareWarning size={18} />,
        darkBgColor: "bg-orange-500",
        bgColor: "bg-orange-300",
        title: "Low Balance Alert",
        description: "Your checking account balance is below $100.00"
    },
]


const NotificationDropdown = () => {
    const [isOpen, setIsOpen] = useState(false)
    const handleClose = () => {
        if (isOpen) {
            setIsOpen(false)
        } else {
            setIsOpen(true)
        }
    }
    return (
    <div className="relative">
      <div
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className="relative p-2 rounded-full hover:bg-green-50 dark:hover:bg-gray-800 transition cursor-pointer w-full"
      >
        <Bell
          onClick={handleClose}
          size={22}
          strokeWidth={2}
          className="text-black dark:text-gray-300"
        />

        {notifications.length > 0 && (
          <span className="absolute top-1 right-1 bg-green-300 text-white text-xs p-1 w-fit rounded-full"></span>
        )}

        {isOpen && (
          <div
            className="absolute top-full md:right-0 sm:right-5 -right-10 z-50 w-70 md:w-80 h-100 bg-white dark:bg-gray-900 shadow-lg rounded-lg overflow-auto scrollbar border border-gray-200 dark:border-gray-700"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <div className="flex justify-between items-center px-5 py-3 font-semibold text-gray-800 dark:text-white border-b border-gray-200 dark:border-gray-700">
              <h1>Notifications</h1>
              {notifications.length > 0 && (
                <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                  {notifications.length} new
                </span>
              )}
            </div>
            {notifications.length > 0 ? (
              notifications.map((note) => (
                <div
                  key={note.id}
                  className="flex items-center gap-3 px-5 py-3 text-gray-700 dark:text-gray-300 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition border-b border-gray-200 dark:border-gray-700 last:bord-none"
                >
                  <div
                    className={`flex items-center justify-center w-fit h-full p-2 rounded-full text-3xl text-white ${note.bgColor} dark:${note.darkBgColor}`}
                  >
                    {note.icon}
                  </div>
                  <div>
                    <h1 className="font-semibold text-gray-800 dark:text-white">
                      {note.title.length > 30
                        ? note.title.slice(0, 30) + "... "
                        : note.title}
                    </h1>
                    <h1 className="font-medium text-gray-600 dark:text-gray-400 text-sm">
                      {note.description.length > 30
                        ? note.description.slice(0, 30) + "... "
                        : note.description}
                    </h1>{" "}
                  </div>
                </div>
              ))
            ) : (
              <div className="px-5 py-4 text-gray-500 dark:text-gray-400 text-center text-sm select-none">
                No new notifications
              </div>
            )}

            <div className="p-3">
              <button className="w-full py-2 px-4 bg-blue-500 rounded-md hover:bg-blue-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ">
                See All Notifications
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default NotificationDropdown
