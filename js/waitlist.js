function joinWaitlist(list, email) {
    const normalizedEmail = email.trim().toLowerCase();
    const atIndex = normalizedEmail.indexOf('@');

    if (
        atIndex === -1 ||
        !normalizedEmail.slice(atIndex + 1).includes('.')
    ) {
        return [...list];
    }

    if (list.includes(normalizedEmail)) {
        return [...list];
    }

    return [...list, normalizedEmail];
}

module.exports = { joinWaitlist };