import React from 'react'
import PropTypes from 'prop-types'
import Post from './Post'

export default function PostList({ posts, removeUpdate }) {
  return (
    <div style={{ marginTop: '24px' }}>
      {posts.map((item, i) => {
        return <Post post={item} key={i} onRemove={removeUpdate} />
      })}
    </div>
  )
}

PostList.prototype = {
  posts: PropTypes.array.isRequired,
  removeUpdate: PropTypes.func.isRequired,
}
