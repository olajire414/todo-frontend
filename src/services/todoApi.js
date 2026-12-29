const API_URL = 'http://localhost:8080/api/todos'

function getAuthHeaders() {
    const token = localStorage.getItem('token')

    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
    }
}

export async function getTodos() {
    const response = await fetch(API_URL, {
        headers: getAuthHeaders(),
    })

    if (!response.ok) {
        throw new Error('Failed to fetch todos')
    }

    return response.json()
}

export async function createTodo(todo) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(todo),
    })

    if (!response.ok) {
        throw new Error('Failed to create task')
    }

    return response.json()
}

export async function updateTodo(id, todo) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(todo),
    })

    if (!response.ok) {
        throw new Error('Failed to update task')
    }

    return response.json()
}

export async function deleteTodo(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
    })

    if (!response.ok) {
        throw new Error('Failed to delete task')
    }
}

export async function uploadProfilePicture(file) {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(
        'http://localhost:8080/api/users/profile-picture',
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
            body: formData,
        }
    )

    if (!response.ok) {
        throw new Error('Failed to upload profile picture')
    }

    return response.text()
}

export async function changePassword(passwordData) {
    const response = await fetch(
        'http://localhost:8080/api/auth/change-password',
        {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(passwordData),
        }
    )

    const message = await response.text()

    if (!response.ok) {
        throw new Error(message || 'Failed to change password')
    }

    return message
}

export async function updateProfile(profileData) {
    const response = await fetch(
        'http://localhost:8080/api/users/profile',
        {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(profileData),
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || 'Failed to update profile')
    }

    return data
}

export async function getUsers() {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: getAuthHeaders(),
    })

    if (!response.ok) {
        throw new Error('Failed to fetch users')
    }

    return response.json()
}

export async function getAdminStats() {
    const response = await fetch(
        'http://localhost:8080/api/admin/stats',
        {
            headers: getAuthHeaders(),
        }
    )

    if (!response.ok) {
        throw new Error('Failed to fetch admin statistics')
    }

    return response.json()
}
export async function getAdminUserDetails(userId) {
    const response = await fetch(
        `http://localhost:8080/api/admin/users/${userId}`,
        {
            headers: getAuthHeaders(),
        }
    )

    if (!response.ok) {
        throw new Error('Failed to fetch user details')
    }

    return response.json()
}