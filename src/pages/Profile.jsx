const Profile = ({ role }) => {

    const user = {
        name: "User",
        email: "user@example.com",
        joined: "Jan 2025"
    }

    return (
        <div className="min-h-screen grid-bg p-5">
            <div className="max-w-5xl mx-auto space-y-6">
                <div className="bg-card border border-border rounded-xl p-6 flex flex-col sm:flex-row items-center gap-5">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">{user.name.charAt(0)}</div>
                    <div className="flex-1 text-center sm:text-left">
                        <h1 className="text-xl font-semibold">{user.name}</h1>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <span className="inline-block mt-2 text-xs px-2 py-1 rounded bg-muted">{role === "admin" ? "Admin " : "Viewer "}</span>
                    </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                    <h2 className="text-lg font-semibold">Account Information</h2>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-muted-foreground">Full Name</p>
                            <p className="font-medium">{user.name}</p>
                        </div>
                        <div>
                            <p className="text-muted-foreground">Email</p>
                            <p className="font-medium">{user.email}</p>
                        </div>
                        <div>
                            <p className="text-muted-foreground">Role</p>
                            <p className="font-medium capitalize">{role}</p>
                        </div>
                        <div>
                            <p className="text-muted-foreground">Joined</p>
                            <p className="font-medium">{user.joined}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                    <h2 className="text-lg font-semibold">Account Summary</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                        <div className="p-4 bg-muted rounded-lg">
                            <p className="text-xs text-muted-foreground">Status</p>
                            <p className="font-semibold text-green-500">Active</p>
                        </div>
                        <div className="p-4 bg-muted rounded-lg">
                            <p className="text-xs text-muted-foreground">Plan</p>
                            <p className="font-semibold">Standard</p>
                        </div>
                        <div className="p-4 bg-muted rounded-lg">
                            <p className="text-xs text-muted-foreground">Currency</p>
                            <p className="font-semibold">INR ₹</p>
                        </div>
                        <div className="p-4 bg-muted rounded-lg">
                            <p className="text-xs text-muted-foreground">Security</p>
                            <p className="font-semibold">Enabled</p>
                        </div>
                    </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 flex flex-wrap gap-3">
                    <button className="btn-primary text-sm">Edit Profile</button>
                    <button className="px-4 py-2 text-sm border border-border rounded-md hover:bg-muted">Change Password</button>
                    <button className="px-4 py-2 text-sm border border-border rounded-md text-red-500 hover:bg-muted">Logout</button>
                </div>
            </div>
        </div>
    )
}

export default Profile