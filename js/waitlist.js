function joinWaitlist(list, email) {
    email = email.trim().toLowerCase();

    let i = email.indexOf("@");
    if (i === -1 || email.indexOf(".", i) === -1) {
        return list;
    }

    if (list.includes(email)) {
        return list;
    }

    return [...list, email];
}

module.exports = { joinWaitlist };
