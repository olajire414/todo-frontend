import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
    uploadProfilePicture,
    changePassword,
    updateProfile
} from '../services/todoApi'

function Settings() {
    const navigate = useNavigate()

    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem('user') || '{}')
    )

    // Profile picture states
    const [selectedFile, setSelectedFile] = useState(null)
    const [preview, setPreview] = useState(null)
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    // Edit profile states
    const [editedName, setEditedName] = useState(user.name || '')
    const [profileLoading, setProfileLoading] = useState(false)
    const [profileMessage, setProfileMessage] = useState('')
    const [profileError, setProfileError] = useState('')

    // Password states
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    })

    const [passwordLoading, setPasswordLoading] = useState(false)
    const [passwordMessage, setPasswordMessage] = useState('')
    const [passwordError, setPasswordError] = useState('')
    const [showPasswords, setShowPasswords] = useState(false)

    // Handle profile picture selection
    function handleFileChange(event) {
        const file = event.target.files[0]

        if (!file) return

        if (!file.type.startsWith('image/')) {
            setError('Please select a valid image.')
            return
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('Image must be smaller than 5MB.')
            return
        }

        setSelectedFile(file)
        setPreview(URL.createObjectURL(file))
        setMessage('')
        setError('')
    }

    // Upload profile picture
    async function handleUpload() {
        if (!selectedFile) return

        try {
            setLoading(true)
            setError('')
            setMessage('')

            const imageUrl = await uploadProfilePicture(selectedFile)

            const updatedUser = {
                ...user,
                profilePicture: imageUrl
            }

            localStorage.setItem('user', JSON.stringify(updatedUser))

            setUser(updatedUser)
            setSelectedFile(null)
            setPreview(null)

            setMessage('Profile picture updated successfully!')
        } catch (err) {
            setError(err.message || 'Failed to upload profile picture.')
        } finally {
            setLoading(false)
        }
    }

    // Update profile name
    async function handleProfileSubmit(event) {
        event.preventDefault()

        setProfileMessage('')
        setProfileError('')

        if (editedName.trim().length < 2) {
            setProfileError('Name must contain at least 2 characters.')
            return
        }

        try {
            setProfileLoading(true)

            const updatedProfile = await updateProfile({
                name: editedName.trim()
            })

            const updatedUser = {
                ...user,
                ...updatedProfile
            }

            localStorage.setItem('user', JSON.stringify(updatedUser))

            setUser(updatedUser)
            setEditedName(updatedUser.name)

            setProfileMessage('Profile updated successfully!')
        } catch (err) {
            setProfileError(err.message || 'Failed to update profile.')
        } finally {
            setProfileLoading(false)
        }
    }

    // Handle password inputs
    function handlePasswordChange(event) {
        const { name, value } = event.target

        setPasswordData(previous => ({
            ...previous,
            [name]: value
        }))
    }

    // Change password
    async function handlePasswordSubmit(event) {
        event.preventDefault()

        setPasswordMessage('')
        setPasswordError('')

        if (passwordData.newPassword.length < 8) {
            setPasswordError('New password must be at least 8 characters.')
            return
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setPasswordError('New passwords do not match.')
            return
        }

        try {
            setPasswordLoading(true)

            await changePassword({
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword,
            })

            setPasswordMessage('Password changed successfully!')

            setPasswordData({
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            })
        } catch (err) {
            setPasswordError(err.message || 'Failed to change password.')
        } finally {
            setPasswordLoading(false)
        }
    }

    // Logout
    function handleLogout() {
        localStorage.removeItem('token')
        localStorage.removeItem('user')

        navigate('/login', { replace: true })
    }

    return (
        <div className="p-6 md:p-10 min-h-screen bg-slate-50">

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">
                    Settings
                </h1>

                <p className="text-slate-500 mt-2">
                    Manage your account and security.
                </p>
            </div>

            {/* Profile Information */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-6">

                <h2 className="text-xl font-semibold text-slate-900 mb-6">
                    Profile Information
                </h2>

                <div className="flex items-center gap-5 mb-6">

                    <div className="w-20 h-20 rounded-full overflow-hidden bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold shrink-0">

                        {preview || user.profilePicture ? (
                            <img
                                src={preview || user.profilePicture}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            user.name
                                ? user.name.charAt(0).toUpperCase()
                                : '?'
                        )}

                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">
                            {user.name || 'User'}
                        </h3>

                        <p className="text-slate-500 text-sm mb-3">
                            TaskFlow Account
                        </p>

                        <label className="inline-block cursor-pointer px-4 py-2 rounded-lg bg-blue-50 text-blue-700 font-medium hover:bg-blue-100 transition">
                            Choose Picture

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </label>
                    </div>

                </div>

                {selectedFile && (
                    <button
                        onClick={handleUpload}
                        disabled={loading}
                        className="px-5 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition mb-4"
                    >
                        {loading ? 'Uploading...' : 'Upload Picture'}
                    </button>
                )}

                {message && (
                    <p className="text-green-600 text-sm mb-4">
                        {message}
                    </p>
                )}

                {error && (
                    <p className="text-red-600 text-sm mb-4">
                        {error}
                    </p>
                )}

                {/* Edit Profile Form */}
                <form onSubmit={handleProfileSubmit} className="space-y-5">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={editedName}
                                onChange={(event) => setEditedName(event.target.value)}
                                required
                                minLength={2}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-600 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={user.email || ''}
                                readOnly
                                className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-500"
                            />
                        </div>

                    </div>

                    {profileMessage && (
                        <p className="text-green-600 text-sm">
                            {profileMessage}
                        </p>
                    )}

                    {profileError && (
                        <p className="text-red-600 text-sm">
                            {profileError}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={profileLoading}
                        className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                    >
                        {profileLoading ? 'Saving...' : 'Save Profile'}
                    </button>

                </form>

            </div>

            {/* Change Password */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-6">

                <h2 className="text-xl font-semibold text-slate-900 mb-2">
                    Change Password
                </h2>

                <p className="text-slate-500 text-sm mb-6">
                    Update your password to keep your account secure.
                </p>

                <form onSubmit={handlePasswordSubmit} className="space-y-5">

                    {[
                        { name: 'currentPassword', label: 'Current Password' },
                        { name: 'newPassword', label: 'New Password' },
                        { name: 'confirmPassword', label: 'Confirm New Password' },
                    ].map(field => (
                        <div key={field.name}>

                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                {field.label}
                            </label>

                            <input
                                type={showPasswords ? 'text' : 'password'}
                                name={field.name}
                                value={passwordData[field.name]}
                                onChange={handlePasswordChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>
                    ))}

                    <label className="flex items-center gap-2 text-sm text-slate-700">
                        <input
                            type="checkbox"
                            checked={showPasswords}
                            onChange={(event) => setShowPasswords(event.target.checked)}
                        />

                        Show passwords
                    </label>

                    {passwordMessage && (
                        <p className="text-green-600 text-sm">
                            {passwordMessage}
                        </p>
                    )}

                    {passwordError && (
                        <p className="text-red-600 text-sm">
                            {passwordError}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={passwordLoading}
                        className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                    >
                        {passwordLoading ? 'Updating...' : 'Update Password'}
                    </button>

                </form>

            </div>

            {/* Account Security */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">

                <h2 className="text-xl font-semibold text-slate-900 mb-2">
                    Account Security
                </h2>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-5">

                    <h3 className="font-medium text-slate-800">
                        Sign out of TaskFlow
                    </h3>

                    <button
                        onClick={handleLogout}
                        className="px-5 py-3 rounded-lg bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition"
                    >
                        Logout
                    </button>

                </div>

            </div>

            <p className="text-center text-sm text-slate-400 mt-10">
                TaskFlow © 2026
            </p>

        </div>
    )
}

export default Settings