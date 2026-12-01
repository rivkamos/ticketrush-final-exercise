
function joinWaitlist(list, email) {
    const normalizedEmail = email.trim().toLowerCase();

    const atIndex = normalizedEmail.indexOf('@');

    if (
        atIndex === -1 ||
        normalizedEmail.indexOf('.', atIndex + 1) === -1
    ) {
        return [...list];
    }

    if (list.includes(normalizedEmail)) {
        return [...list];
    }

    return [...list, normalizedEmail];
}

module.exports = { joinWaitlist };
