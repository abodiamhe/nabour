// Fetching the create post API
const create = async (params, credentials, post) => {
  console.log('posts', post)
  try {
    const response = await fetch(`/api/posts/new/${params.userId}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
      body: post,
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

//--------------------
// 🔹 API for populating the list-news-feed
//--------------------
const listNewsFeed = async (params, credentials, signal) => {
  try {
    let response = await fetch(`/api/posts/feed/${params.userId}`, {
      method: 'GET',
      signal: signal,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

//Fetch posts belonging to the user profile we want to view
const listByUser = async (params, credentials) => {
  try {
    let posts = await fetch(`/api/posts/${params.userId}`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
    })

    if (!posts.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await posts.json()
  } catch (err) {
    console.log(err)
  }
}

// Fetch method to like a post
const like = async (params, credentials, postId) => {
  try {
    const response = await fetch('/api/posts/like', {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
      body: JSON.stringify({ userId: params.userId, postId: postId }),
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// Fetch method to unlike a post
const unlike = async (params, credentials, postId) => {
  try {
    const response = await fetch('/api/posts/unlike', {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
      body: JSON.stringify({ userId: params.userId, postId: postId }),
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// Fetch method to retrieve comment from the backend
const comment = async (params, credentials, postId, comment) => {
  try {
    const response = await fetch('/api/posts/comment', {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
      body: JSON.stringify({ userId: params.userId, postId: postId, comment: comment }),
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// Fetch method to remove comment from the backend
const uncomment = async (params, credentials, postId, comment) => {
  try {
    const response = await fetch('/api/posts/uncomment', {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
      body: JSON.stringify({ userId: params.userId, postId: postId, comment: comment }),
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

// Fetch method to delete a user post
const remove = async (params, credentials) => {
  try {
    const response = fetch(`/api/posts/${params.postId}`, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
    })

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }

    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

export { create, listNewsFeed, listByUser, like, unlike, comment, uncomment, remove }
