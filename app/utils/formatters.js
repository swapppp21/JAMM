export const formatTime = (date) => {
    // Placeholder for time formatting
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const formatDate = (date) => {
    // Placeholder for date formatting
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
};

export const formatDateTime = (date) => {
    // Placeholder for date and time formatting
    return `${formatDate(date)}, ${formatTime(date)}`;
};

export const truncateText = (text, length) => {
    if (text.length <= length) return text;
    return `${text.substring(0, length)}...`;
};
