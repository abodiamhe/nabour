// 🔹 Creatinng a new user
const create = async (user) => {
  try {
    let response = await fetch('/api/users/', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(user),
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// 🔹 Listing all users in database
//The signal parameter is an AbortSignal, which is used to cancel (abort) the fetch request if needed
const list = async (signal) => {
  try {
    let response = await fetch('/api/users/', {
      method: 'GET',
      signal: signal,
      headers: {
        Accept: 'application/json',
      },
      credentials: 'include',
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// 🔹 A get call to retrieve a single user by ID
const read = async (params, credentials, signal) => {
  try {
    let response = await fetch(`/api/users/${params.userId}`, {
      method: 'GET',
      signal: signal,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
    })

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// 🔹 Update the current user
const update = async (params, credentials, user) => {
  try {
    let response = await fetch(`/api/users/${params.userId}`, {
      method: 'PUT',
      headers: {
        Accept: 'application/json', //what format you expect in the response
        Authorization: 'Bearer ' + credentials.t,
      },
      body: user,
    })

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// 🔹 Deleting a user from database
const remove = async (params, credentials) => {
  try {
    let response = await fetch(`/api/users/${params.userId}`, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
    })

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// 🔹🔹 following a user by current account
const follow = async (params, credentials, followId) => {
  try {
    let response = await fetch('/api/users/follow/', {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
      body: JSON.stringify({ userId: params.userId, followId: followId }),
    })

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// 🔹🔹 Unfollowing a user by current account
const unfollow = async (params, credentials, unfollowId) => {
  try {
    let response = await fetch('/api/users/unfollow/', {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
      body: JSON.stringify({ userId: params.userId, unfollowId: unfollowId }),
    })

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// 🔹🔹 API call to find users not followed
const findPeople = async (params, credentials, signal) => {
  try {
    const response = await fetch(`/api/users/findpeople/${params.userId}`, {
      method: 'GET',
      signal: signal,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
    })

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

export { create, list, read, update, remove, follow, unfollow, findPeople }
