function joinWaitlist(list, email) {
    const result = [...list];

    if (typeof email !== 'string') {
        return result;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const atIndex = normalizedEmail.indexOf('@');
    const dotIndex = normalizedEmail.indexOf('.', atIndex + 1);

    if (atIndex < 1 || dotIndex <= atIndex + 1) {
        return result;
    }

    const alreadyExists = list.some(
        item => typeof item === 'string' &&
        item.trim().toLowerCase() === normalizedEmail
    );

    if (alreadyExists) {
        return result;
    }

    result.push(normalizedEmail);
    return result;
}

module.exports = { joinWaitlist };
