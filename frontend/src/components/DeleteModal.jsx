export default function DeleteModal({ open, title, message, onConfirm, onCancel }) {
    if (!open) return null;

    return (
        <div
            className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
            onClick={onCancel}
        >
            <div
                className="bg-white p-6 rounded-2xl w-80 shadow-xl animate-fadeIn"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Icon */}
                <div className="flex justify-center mb-3">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center shadow-[0_0_15px_#fca5a5]">
                        <span className="text-red-600 text-2xl">!</span>
                    </div>
                </div>

                {/* Title */}
                <h2 className="text-lg font-semibold text-center text-gray-900">
                    {title}
                </h2>

                {/* Message */}
                <p className="text-center text-gray-500 mt-1 mb-5">
                    {message}
                </p>

                {/* Buttons */}
                <div className="flex justify-center gap-3">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 w-24 bg-gray-100 cursor-pointer text-gray-700 rounded-lg hover:bg-gray-200 transition"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 w-24 bg-red-500 cursor-pointer text-white rounded-lg hover:bg-red-600 transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
