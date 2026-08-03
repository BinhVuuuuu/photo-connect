export function register(user) {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exist = users.find(u => u.email === user.email);

    if (exist) {
        return {
            success: false,
            message: "Email đã tồn tại"
        };
    }

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    return {
        success: true
    };
}

export function login(email, password) {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
        u =>
            u.email === email &&
            u.password === password
    );

    if (!user) {
        return null;
    }

    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );

    return user;
}

export function logout() {
    localStorage.removeItem("currentUser");
}

export function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}